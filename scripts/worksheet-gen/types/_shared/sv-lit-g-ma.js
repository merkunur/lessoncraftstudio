/** sv-lit-g-ma.js — the problem-solving pages of Batch sv-lit-g (årskurs 2-3; problems: data/literacy/sv-lit-g-ma.js; page parts: sv-lit-g-kit.js; clothes and scoops: math-de-c4-art.js, imported). */
'use strict';
const P = require('./sv-lit-g-kit.js');
const B = require('../../data/literacy/sv-lit-g-ma.js');
const G = require('./math-de-c4-art.js');
const { W, IW, T, C, esc, one, win, vNo, orders, txt, small, rule, zone, grow, block, head, row, col, num, lines, ticks, chips, table, write, keyBox, checks, ans, facit, sagor, K, X } = P;

const rec = (inner, extra = '') => `<div data-t2-record="1" style="${extra}">${inner}</div>`;
const field = (lab, h = 42, lw = null, w = IW) => rec(K.fieldRow(lab, w, h, lw));
const writeKey = (id, key, w, h = 42, n = 1) => X.writeItem(id, key, w, h, n);
const LET = 'ABCDEFG';
const GR = { grow: true, even: true };
const pile = (list) => `<div style="display:flex;flex-direction:column;gap:9px;flex:1 1 auto">${list.join('')}</div>`;
const M = (s, size = 22) => `<span class="t2-title" data-dk-box data-sg-calc="${esc(s)}" style="font-size:${size}px;line-height:${size + 6}px;white-space:nowrap">${esc(s)}</span>`;
/** a calculation in print («24 − 8 + 5», «3 · 4», «12 / 3») worked out from left to right with · and / first */
function calc(s) {
  const t = s.split(' ').map((x) => (/^\d+$/.test(x) ? Number(x) : x));
  for (let i = 1; i < t.length;) { if (t[i] === '·' || t[i] === '/') { t.splice(i - 1, 3, t[i] === '·' ? t[i - 1] * t[i + 1] : t[i - 1] / t[i + 1]); } else i += 2; }
  let r = t[0]; for (let i = 1; i < t.length; i += 2) { if (t[i] === '+') r += t[i + 1]; else if (t[i] === '−') r -= t[i + 1]; else throw new Error('sv-lit-g-ma: ' + s); }
  if (!Number.isInteger(r) || r < 0) throw new Error('sv-lit-g-ma: «' + s + '» = ' + r); return r;
}
const EN = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv', 'tretton', 'fjorton', 'femton', 'sexton', 'sjutton', 'arton', 'nitton'];
const TI = ['', '', 'tjugo', 'trettio', 'fyrtio', 'femtio', 'sextio', 'sjuttio', 'åttio', 'nittio'];
const ord = (n) => (n < 20 ? EN[n] : TI[Math.floor(n / 10)] + (n % 10 ? EN[n % 10] : ''));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** a small box with a heading over it */
const work = (h, lab, w = IW) => rec(`<div data-dk-box style="line-height:0">${K.drawBox(w, h)}</div>`);

/* ================================================================ G2-943 Hitta alla sätt */
const FARG = [['blå', 'blau', 'B'], ['röd', 'rot', 'R'], ['gul', 'gelb', 'G'], ['lila', 'lila', 'L'], ['orange', 'orange', 'O']];
const SMAK = [['vanilj', 'Vanille', 'V'], ['choklad', 'Schoko', 'C'], ['jordgubb', 'Erdbeere', 'J'], ['pistage', 'Pistazie', 'P']];
function kombi(lv, rng, ctx) {
  const v = vNo(ctx) - 1;
  const [nb, nt] = [[[2, 3], [3, 2], [2, 2], [2, 4], [3, 3]], [[3, 3], [3, 4], [2, 5], [4, 3], [2, 4]], [[3, 4], [4, 5], [3, 5], [4, 4], [5, 4]]][lv - 1][v % 5];
  const pick = (n, off) => Array.from({ length: n }, (_, i) => FARG[(v + off + i) % 5]);
  const by = pick(nb, 0), tr = pick(nt, 2);
  const lab = (s) => `<span class="t2-word" data-dk-box style="font-size:16px;line-height:19px;display:block;text-align:center">${esc(s)}</span>`;
  const pic = (f, x, s = 50) => `<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:1px;width:${s === 40 ? 60 : 70}px">${f(x[1], s)}${lab(x[0])}</div>`;
  const cw = Math.min(150, Math.floor((IW - 80) / nt) - 6), ch = nb > 3 ? 48 : 60;
  const cell = (b, t, first) => `<div class="sg-cell" data-dk-box style="width:${cw}px;height:${ch}px;display:flex;align-items:center;justify-content:center">${first ? `<span class="t2-word" data-dk-box data-sg-given="1" style="font-size:22px;line-height:28px">${b[2]} ${t[2]}</span>` : `<div data-sg-short="1" data-c3-item="k${b[2]}${t[2]}" data-c3-key="${b[2]} ${t[2]}" style="line-height:0">${K.writeRow(cw - 16, 40)}</div>`}</div>`;
  const tab = `<div data-sg-kombi="${nb}x${nt}" style="display:flex;flex-direction:column;gap:${nb < 4 ? 14 : 6}px;align-self:center"><div style="display:flex;gap:6px"><div style="width:74px"></div>${tr.map((t) => `<div style="width:${cw}px;display:flex;justify-content:center">${pic(G.shirt, t)}</div>`).join('')}</div>${by.map((b, i) => `<div style="display:flex;gap:6px;align-items:center"><div style="width:74px">${pic(G.trousers, b, ch > 50 ? 42 : 32)}</div>${tr.map((t, j) => cell(b, t, !i && !j)).join('')}</div>`).join('')}</div>`;
  const nG = lv === 1 ? 3 : 4, sm = SMAK.map((_, i) => SMAK[(i + v) % 4]).slice(0, nG);
  const two = lv === 3; // two scoops of the same kind are allowed on level 3
  const cones = []; sm.forEach((a, i) => sm.forEach((b, j) => { if (j > i || (two && j === i)) cones.push(`${a[2]} ${b[2]}`); }));
  const smRow = row(sm.map((x) => row(G.scoop(x[1], 30) + lab(x[0]), 5)).join(''), 14);
  const iceRule = two ? 'Du tar två kulor. De får vara av samma sort. Ordningen spelar ingen roll: V C är samma glass som C V.' : 'Du tar två kulor av olika sort. Ordningen spelar ingen roll: V C är samma glass som C V.'.replace(/V C/, `${sm[0][2]} ${sm[1][2]}`).replace(/C V/, `${sm[1][2]} ${sm[0][2]}`);
  const iceTxt = two ? iceRule.replace(/V C/, `${sm[0][2]} ${sm[1][2]}`).replace(/C V/, `${sm[1][2]} ${sm[0][2]}`) : iceRule;
  const slots = cones.length + 2;
  const ice = block(`${head('Vilka glassar kan du göra?')}${smRow}${small(iceTxt)}<div data-sg-short="1" data-c3-item="glass" data-c3-key="${cones.join(', ')}" style="display:grid;grid-template-columns:repeat(${slots > 8 ? 6 : slots > 6 ? 8 : slots},1fr);gap:4px 10px">${Array.from({ length: slots }, () => K.writeRow(slots > 8 ? 92 : slots > 6 ? 70 : slots > 5 ? 95 : 118, 38)).join('')}</div>${row(txt('Så många olika glassar:', 200, 17) + keyBox('nglass', String(cones.length), 42) + small('Raderna kan vara fler än glassarna.', 250), 10)}`, { gap: 5 });
  let html, key;
  if (lv < 3) {
    html = zone('regel', rule(`Varje par byxor kan bäras till varje tröja. Skriv färgernas första bokstav, byxorna först: ${by[0][0]} + ${tr[0][0]} = **${by[0][2]} ${tr[0][2]}**.`)) + grow('klader', block(`${tab}${row(txt('Så många olika sätt:', 160, 17) + keyBox('nklader', String(nb * nt), 42), 10)}`, GR)) + zone('glass', ice);
    key = [`Kläderna: ${nb} · ${nt} = ${nb * nt} sätt.`, `Glassarna: ${cones.join(', ')}. Det blir ${cones.length}.`];
  } else {
    const m = 2;
    html = zone('klader', block(`${head(`${cap(ord(nb))} par byxor och ${ord(nt)} tröjor`)}<div style="display:flex;gap:6px">${by.map((b) => pic(G.trousers, b, 40)).join('')}<span style="width:14px"></span>${tr.map((t) => pic(G.shirt, t, 40)).join('')}</div>${row(txt('Hur många sätt finns det att klä sig? Räkna utan att skriva alla.', IW - 60, 17) + keyBox('nklader', String(nb * nt), 44), 10)}${row(txt('Så räknar jag:', 110, 16.5) + writeKey('u', `${nb} · ${nt} = ${nb * nt}`, IW - 120, 42), 8)}${row(txt(`Nu tar du också på dig en av ${ord(m)} mössor. Hur många sätt blir det?`, IW - 60, 17) + keyBox('nmossa', String(nb * nt * m), 44), 10)}`, { gap: 5 })) +
      zone('glass', ice) + grow('hur', block(`${head('Hur vet du att du har hittat alla glassar? Förklara.')}${rec(lines(2, IW, 42))}`, GR));
    key = [`Kläderna: ${nb} · ${nt} = ${nb * nt}. Med två mössor: ${nb * nt} · 2 = ${nb * nt * m}.`, `Glassarna: ${cones.join(', ')}. Det blir ${cones.length}.`, 'Förklaringen ska visa en ordning: först alla glassar med den första sorten, sedan alla nya med nästa sort.'];
  }
  return { title: 'Hitta alla sätt', html, meta: { klader: `${nb}x${nt}`, farger: by.map((x) => x[0]), glass: sm.map((x) => x[0]) }, teacher: [
    sagor('Börja med riktiga kläder eller kort av papper. Låt eleverna först leta fritt och sedan fråga: Hur kan vi veta att vi har hittat alla? En ordning hjälper: ett par byxor i taget.'),
    { label: 'Tänk på', text: `Byxor och tröjor är olika slags saker, och därför räknas varje ruta i tabellen. Med glassen är det annorlunda: ${sm[0][0]} och ${sm[1][0]} är samma glass som ${sm[1][0]} och ${sm[0][0]}. ${two ? 'På den här nivån får båda kulorna vara av samma sort.' : 'Två kulor av samma sort räknas inte här. Det står på sidan.'}` }, facit(key)] };
}

/* ================================================================ G2-961 Vilka frågor kan du räkna ut? */
function fragor(lv, rng, ctx) {
  const x = one(B.FRAGOR, ctx), v = vNo(ctx) - 1;
  const text = zone('text', K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:22px;line-height:27px">${esc(x.t)}</span><div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${IW}px;font-size:18px;line-height:25px">${esc(x.s)}</div></div>`, W, 'auto', 'data-t2-text="1"', 'padding:9px 14px;'));
  const q = x.q.map((_, i) => x.q[(i + v) % 3]), no = x.no.map((_, i) => x.no[(i + v) % 3]);
  const cols = ['går att räkna ut', 'går inte'];
  const svar = (y) => `${calc(y[1])} ${y[2]}`;
  const any = q.slice(0, lv === 1 ? 2 : 3).map((y) => `${y[1]} = ${calc(y[1])}, ${svar(y)}`).join(' / ');
  /** the child names the question by its number: the page never says which ones can be worked out */
  const sol = (i) => row(txt('Fråga', 46, 16.5) + rec(keyBox('n' + i, null, 40)) + writeKey('u' + i, any, 300, 42) + txt('Svar:', 44, 16.5) + writeKey('s' + i, any, IW - 462, 42), 8);
  let html, key;
  if (lv < 3) {
    const k = lv === 1 ? 2 : 3;
    const list = X.copyOrder(rng, ctx, q.slice(0, k).map((y) => ({ text: y[0], key: 0 })).concat(no.slice(0, k).map((s) => ({ text: s, key: 1 }))), (r) => r.key === 0, lv);
    html = text + grow('sort', table(cols, list, { colW: 88, size: 17.5, rowH: 40 })) + zone('rakna', block(`${head('Räkna ut frågorna som går. Skriv numret, uträkningen och svaret.')}${(lv === 1 ? [0, 1] : [0, 1, 2]).map(sol).join('')}`, { gap: 5 })) + (lv === 1 ? '' : zone('egen', write('Hitta på en egen fråga som går att räkna ut.', 1, { h: 42 })));
    key = list.map((r, i) => ans(i, r.text, cols[r.key])).concat(q.slice(0, lv === 1 ? 2 : 3).map((y) => `${y[0]} ${y[1]} = ${calc(y[1])}. Svar: ${svar(y)}.`));
  } else {
    html = text + grow('egna', block(`${head('Hitta på två egna frågor som går att räkna ut. Räkna och svara.')}${[1, 2].map((n) => `<div style="display:flex;flex-direction:column;gap:1px">${row(num(n) + rec(K.fieldRow('Fråga:', IW - 36, 42, 56)), 8)}<div style="margin-left:36px;display:flex;gap:10px">${rec(K.fieldRow('Uträkning:', 330, 42, 84))}${rec(K.fieldRow('Svar:', IW - 376, 42, 46))}</div></div>`).join('')}`, GR)) +
      zone('no', write('Skriv en fråga som inte går att räkna ut.', 1, { h: 42 })) + zone('saknas', write('Vad behöver man veta för att kunna svara på den?', 1, { h: 42 }));
    key = [`Frågor som passar, till exempel: ${x.q.map((y) => `${y[0]} (${y[1]} = ${calc(y[1])})`).join(' ')}`, `En fråga som inte går att räkna ut, till exempel: ${x.no[0]}`, 'Elevens egna frågor räknas om talen i texten räcker för att svara på dem.'];
  }
  return { title: 'Vilka frågor kan du räkna ut?', html, meta: { text: x.t }, teacher: [
    sagor('Läs texten och skriv talen på tavlan. Fråga: Vad vet vi? Vad vet vi inte? Låt eleverna ställa alla frågor de kommer på och sortera dem tillsammans.'),
    { label: 'Tänk på', text: 'Ofta letar elever efter två tal och räknesättet utan att fundera på frågan. Här måste de först se om texten räcker till. Alla tal i texten behövs inte till varje fråga.' }, facit(key)] };
}

/* ================================================================ G3-290 Skriv egna problem */
function egna(lv, rng, ctx) {
  const n = lv === 1 ? 4 : lv === 2 ? 3 : 2;
  let list = win(B.EGNA, n, ctx);
  if (lv === 3) list = [B.EGNA[(vNo(ctx) * 2 - 2) % 8 + 0], B.EGNA[(vNo(ctx) * 2 + 1 + 2 * Math.floor((vNo(ctx) - 1) / 4)) % 8]];
  const sv = (x) => x.s.replace('___', String(calc(x.u)));
  let html, key;
  if (lv === 1) {
    const os = orders(rng, list.map((x) => ({ right: `${x.b} ${x.f}`, wrong: [x.fel] })));
    html = grow('val', pile(list.map((x, i) => block(`${row(num(i + 1) + M(x.u), 10)}<div style="margin-left:36px">${ticks('u' + i, os[i], IW - 40, 16.5)}</div>${row(`<span style="width:26px"></span>` + txt('Svar:', 44, 16.5) + writeKey('s' + i, String(calc(x.u)), 120, 38), 10)}`, { ...GR, gap: 3 }))));
    key = list.map((x, i) => `${i + 1}. ${x.u} = ${calc(x.u)}: ${x.b} ${x.f}`);
  } else if (lv === 2) {
    html = grow('fraga', pile(list.map((x, i) => block(`${row(num(i + 1) + M(x.u), 10)}<div style="margin-left:36px">${txt(x.b, IW - 40, 18)}${row(txt('Fråga:', 54, 16.5) + writeKey('f' + i, x.f, IW - 100, 42), 8)}${row(txt('Svar:', 54, 16.5) + writeKey('s' + i, sv(x), IW - 100, 42), 8)}</div>`, { ...GR, gap: 4 }))));
    key = list.map((x, i) => `${i + 1}. ${x.f} ${x.u} = ${calc(x.u)}. ${sv(x)}`).concat(['Frågan kan ställas på andra sätt, bara den passar till uträkningen.']);
  } else {
    html = grow('skriv', pile(list.map((x, i) => block(`${row(num(i + 1) + M(x.u), 10)}<div style="margin-left:36px;display:flex;flex-direction:column;gap:2px">${txt('Händelsen och frågan:', IW - 40, 16)}${rec(lines(3, IW - 36, 42))}${row(txt('Svar i en mening:', 140, 16) + writeKey('s' + i, sv(x), IW - 186, 42), 8)}</div>`, { ...GR, gap: 4 })))) + zone('byt', block(checks(['Jag har bytt problem med en kompis.', 'Kompisen kom fram till samma uträkning.', 'Svaret är rimligt.'])));
    key = list.map((x, i) => `${i + 1}. ${x.u} = ${calc(x.u)}. Till exempel: ${x.b} ${x.f} ${sv(x)}`).concat(['Händelsen är fri. Den ska passa till räknesättet och sluta med en fråga.']);
  }
  return { title: 'Skriv egna problem till en uträkning', html, meta: { u: list.map((x) => x.u) }, teacher: [
    sagor('Skriv en uträkning på tavlan och berätta två händelser: en som passar och en som inte gör det. Låt eleverna rösta och förklara. Spara elevernas egna problem i en låda; de räcker till många lektioner.'),
    { label: 'Tänk på', text: 'Multiplikation: lika många i varje grupp. Division: dela lika. Subtraktion kan vara både att ta bort och att jämföra. Orden ”till” och ”kvar” säger inte alltid vilket räknesätt som passar; det gör händelsen.' }, facit(key)] };
}

/* ================================================================ G2-002 Gissa, pröva och ändra */
const bOf = (x, a) => (x.rel[0] === 'mer' ? a + x.rel[1] : x.rel[0] === 'antal' ? x.rel[1] - a : 2 * a);
const ckOf = (x, a) => (x.ck[0] === 'summa' ? a + bOf(x, a) : x.ck[1] * a + x.ck[2] * bOf(x, a));
/** the one a that fits (none or two: an error) */
function losning(x) { const r = []; for (let a = 0; a <= (x.rel[0] === 'antal' ? x.rel[1] : 200); a++) if (ckOf(x, a) === x.mal) r.push(a); if (r.length !== 1 || r[0] < 1 || bOf(x, r[0]) < 1) throw new Error('sv-lit-g-ma gissa: ' + x.s + ' ' + r); return r[0]; }
function gissa(lv, rng, ctx) {
  const list = win(B.GISSA[lv], lv === 3 ? 2 : 3, ctx);
  const cw = [128, 128, 118, 200];
  const cel = (w, inner) => `<div class="sg-cell" data-dk-box style="width:${w}px;height:${lv === 1 ? 33 : 36}px;display:flex;align-items:center;justify-content:center;border-radius:4px">${inner}</div>`;
  const hd = (w, s) => `<div class="s1-colhead" data-dk-box style="width:${w}px;font-size:15px;line-height:18px">${esc(s)}</div>`;
  const given = (s) => `<span class="t2-word" data-dk-box data-sg-given="1" style="font-size:18px;line-height:22px">${esc(s)}</span>`;
  const prob = (x, i) => { const a = losning(x), first = lv === 1; const heads = [x.a, x.b, `${x.col} (${x.mal})`, 'för mycket, för lite, rätt'];
    const r0 = first ? `<div style="display:flex;gap:6px">${[x.g, bOf(x, x.g), ckOf(x, x.g), ckOf(x, x.g) > x.mal ? 'för mycket' : 'för lite'].map((s, j) => cel(cw[j], given(String(s)))).join('')}</div>` : '';
    const empty = Array.from({ length: first ? 2 : 3 }, () => rec(`<div style="display:flex;gap:6px">${cw.map((w) => cel(w, '')).join('')}</div>`)).join('');
    return block(`${row(num(i + 1) + txt(x.s, IW - 40, 17), 8)}<div style="margin-left:36px;display:flex;flex-direction:column;gap:3px" data-sg-short="1"><div style="display:flex;gap:6px">${heads.map((h, j) => hd(cw[j], h)).join('')}</div>${r0}${empty}${row(txt('Svar:', 44, 17) + txt(x.a, x.a.length * 9 + 8, 17) + writeKey('a' + i, String(a), 70, 38) + txt(x.b, x.b.length * 9 + 8, 17) + writeKey('b' + i, String(bOf(x, a)), 70, 38), 8)}</div>`, { ...GR, gap: lv === 1 ? 2 : 4 }); };
  const html = (lv === 1 ? zone('regel', rule('Blev det **för lite**? Gissa högre. Blev det **för mycket**? Gissa lägre.')) : '') + grow('prob', pile(list.map(prob))) + (lv === 3 ? zone('egen', block(`${head('Hitta på ett eget problem med två tal. Låt en kompis gissa och pröva.')}${rec(lines(2, IW, 42))}`)) : '');
  const key = list.map((x, i) => { const a = losning(x), b = bOf(x, a); return `${i + 1}. ${x.a} ${a}, ${x.b} ${b}. ${x.ck[0] === 'summa' ? `${a} + ${b} = ${x.mal}` : `${a} · ${x.ck[1]} + ${b} · ${x.ck[2]} = ${x.mal}`}.`; });
  return { title: 'Gissa, pröva och ändra', html, meta: { problem: list.map((x) => x.s) }, teacher: [
    sagor(`Gör ett problem tillsammans på tavlan. ${lv === 1 ? 'Den första gissningen står redan i tabellen.' : 'Bestäm en första gissning tillsammans. Den får gärna vara fel.'} Fråga efter varje rad: Blev det för mycket eller för lite? Vad ändrar vi då?`),
    { label: 'Tänk på', text: 'En gissning är inte ett fel utan ett försök som ger ny kunskap. Varje rad följer den ena regeln i problemet, till exempel två fler eller fem djur. Den tredje rutan visar om den andra regeln också stämmer. Alla rader behövs inte om eleven hittar svaret direkt.' }, facit(key.concat(lv === 3 ? ['Det egna problemet är fritt. Pröva att det har ett svar.'] : []))] };
}

/* ================================================================ G3-006 Välj strategi */
function strategi(lv, rng, ctx) {
  const list = win(B.STRAT[lv], 3, ctx), o = one(B.ORIM, ctx);
  const opt = (l) => `<div data-t2-record="1" style="display:flex;gap:16px;flex-wrap:wrap;margin-left:36px">${l.map((k) => `<span class="c3-opt" data-dk-box>${K.L2A.tickBox(24)}<span class="t2-word" data-dk-box style="font-size:16px">${esc(B.SNAMN[k])}</span></span>`).join('')}</div>`;
  const ord2 = (t) => (rng.next && rng.int(0, 1) ? t.slice().reverse() : t);
  const svar = (x, i) => row(`<span style="width:26px"></span>` + txt('Svar i en mening:', 146, 16.5) + writeKey('s' + i, x.a, IW - 192, 42), 8);
  const prob = (x, i, l, h) => block(`${row(num(i + 1) + txt(x.s, IW - 40, 17), 8)}${l ? opt(l) : ''}<div style="margin-left:36px">${work(h, '', IW - 36)}</div>${svar(x, i)}`, { ...GR, gap: 5 });
  let html, key = list.map((x, i) => `${i + 1}. Svar: ${x.a}. Så här: ${x.v}`);
  if (lv === 1) { html = grow('prob', pile(list.map((x, i) => prob(x, i, ord2(x.t), 74)))); } else if (lv === 2) {
    html = grow('prob', pile(list.slice(0, 2).map((x, i) => prob(x, i, [0, 1, 2, 3], 100)))) + zone('orim', block(`${head('Kan det här stämma?')}${txt(o.s, IW, 17)}${txt(`Tim svarar: **${o.f}**.`, IW, 17.5)}${row(txt('Det är inte rimligt, för', 176, 16.5) + writeKey('o', o.r, IW - 186, 42), 8)}${rec(lines(1, IW, 42))}`, { gap: 4 }));
    key = key.slice(0, 2).concat([`Tims svar: ${o.r}`]);
  } else {
    const h = 66;
    html = grow('prob', pile(list.slice(0, 2).map((x, i) => prob(x, i, null, h)))) + zone('tva', block(`${row(num(3) + txt(`Lös på två olika sätt: ${list[2].s}`, IW - 40, 17), 8)}<div style="display:flex;gap:12px">${[1, 2].map((n) => col(txt(`**Sätt ${n}**`, 80, 16) + work(92, '', (IW - 12) / 2), 1)).join('')}</div>${row(txt('Svar i en mening:', 146, 16.5) + writeKey('s2', list[2].a, IW - 156, 40), 8)}${row(txt('Bäst passade sätt', 150, 16.5) + `<div data-sg-short="1">${rec(K.writeRow(60, 40), 'flex-shrink:0')}</div>` + txt('för', 28, 16.5) + rec(K.writeRow(IW - 262, 40)), 8)}`, { gap: 4 }));
    key = key.concat(['På den tredje uppgiften räknas två sätt som verkligen är olika, till exempel en bild och en uträkning.']);
  }
  return { title: 'Välj strategi', html, meta: { problem: list.slice(0, lv === 2 ? 2 : 3).map((x) => x.s), ...(lv === 2 ? { orimligt: o.s } : {}) }, teacher: [
    sagor('Låt eleverna läsa problemet två gånger och säga med egna ord vad de ska ta reda på. Först då väljer de strategi. Jämför två olika lösningar på tavlan: Var i bilden ser vi samma tal som i tabellen?'),
    { label: 'Fyra strategier', text: 'Rita: när något står i en rad eller ska delas. Pröva: gissa, räkna efter och ändra. Göra en tabell: när något ökar lika mycket varje gång. Börja bakifrån: när man vet slutet men inte början. Varje strategi som leder till rätt svar är bra, också en som inte finns här.' }, facit(key)] };
}

/* ================================================================ G3-007 Alltid, ibland eller aldrig? */
const AIA = ['alltid', 'ibland', 'aldrig'];
function alltid(lv, rng, ctx) {
  const v = vNo(ctx) - 1; let list;
  const of = (l, k) => B.PAST[l].filter((x) => x[1] === k), at = (l, k, i) => of(l, k)[(v + i) % of(l, k).length];
  if (lv === 1) list = [at(1, 0, 0), at(1, 1, 0), at(1, 2, 0), v % 2 ? at(1, 1, 1) : at(1, 0, 1)];
  else if (lv === 2) list = [at(2, 0, 0), at(2, 1, 0), at(2, 2, 0), at(2, v % 2, 1), at(1, v % 2 ? 0 : 1, 2)];
  else list = [at(3, 1, 0), v % 2 ? at(3, 1, 1) : at(3, 2, 0), at(3, 0, 0)];
  list = rng.shuffle(list);
  const item = (x, i) => block(`${row(num(i + 1) + txt(x[0], IW - 40, 18), 8)}<div style="margin-left:36px">${chips('p' + i, { opts: AIA, at: x[1] }, 'gap:14px')}</div>${row(`<span style="width:26px"></span>` + txt(lv === 1 ? 'Jag prövar:' : 'Så vet jag:', 88, 16.5) + rec(K.writeRow(IW - 134, lv === 2 ? 38 : 42)), 8)}`, { ...GR, gap: lv === 2 ? 3 : 5 });
  const html = zone('regel', rule('Pröva med egna exempel. Hittar du **ett** exempel som stämmer och **ett** som inte gör det? Då är svaret ibland.')) + grow('pasta', pile(list.map(item))) + (lv === 3 ? zone('egna', block(`${head('Skriv två egna påståenden till en kompis.')}${[1, 2].map((n) => row(num(n) + rec(K.writeRow(IW - 36, 42)), 8)).join('')}`, { gap: 3 })) : '');
  const key = list.map((x, i) => ans(i, x[0], `${AIA[x[1]]}: ${x[2]}`));
  return { title: 'Alltid, ibland eller aldrig?', html, meta: { pastaenden: list.map((x) => x[0]) }, teacher: [
    sagor('Sätt upp tre lappar i klassrummet: ALLTID, IBLAND, ALDRIG. Läs ett påstående, låt eleverna ställa sig vid en lapp och övertyga varandra. Man får byta plats. Därefter arbetar de med sidan i par: den ena förklarar, den andra ställer en fråga.'),
    { label: 'Tänk på', text: 'Ett exempel räcker för att visa att något inte alltid stämmer. Men många exempel räcker inte för att visa att det alltid stämmer; då behövs ett skäl, till exempel en bild av jämna tal som par.' }, facit(key)] };
}

/* ================================================================ G3-008 Visa på fyra sätt */
const svg = (w, h, inner, a) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="sk-art" ${a} data-dk-box style="flex-shrink:0;display:block">${inner}</svg>`;
const dot = (x, y, r = 6, f = C.codeRed) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#FFFFFF" stroke-width="1"/>`;
/** a + b with ten-rods and ones, the second number in another colour */
function rods(a, b) { let x = 4, s = ''; const put = (n, f) => { for (let i = 0; i < Math.floor(n / 10); i++) { s += `<rect x="${x}" y="4" width="11" height="80" rx="2" fill="${f}" stroke="${T.ink}" stroke-width="1"/>${Array.from({ length: 9 }, (_, k) => `<line x1="${x}" y1="${12 + k * 8}" x2="${x + 11}" y2="${12 + k * 8}" stroke="${T.ink}" stroke-width="0.7"/>`).join('')}`; x += 14; } for (let i = 0; i < n % 10; i++) s += `<rect x="${x + Math.floor(i / 5) * 13}" y="${4 + (i % 5) * 13}" width="10" height="10" rx="2" fill="${f}" stroke="${T.ink}" stroke-width="1"/>`; x += Math.ceil((n % 10) / 5) * 13 + 16; }; put(a, '#F2CF5B'); put(b, '#7FA7D9'); return svg(270, 90, s, `data-sg-pic="${a} + ${b}"`); }
/** n dots in tens, the last b crossed out */
function minus(n, b) { let s = ''; for (let i = 0; i < n; i++) { const x = 14 + (i % 10) * 24, y = 14 + Math.floor(i / 10) * 26; s += dot(x, y, 8, '#5DB264'); if (i >= n - b) s += `<line x1="${x - 10}" y1="${y + 10}" x2="${x + 10}" y2="${y - 10}" stroke="${T.ink}" stroke-width="3"/>`; } return svg(270, 90, s, `data-sg-pic="${n} − ${b}"`); }
/** a + b in two ten-frames */
function frames(a, b) { let s = ''; for (let k = 0; k < 20; k++) { const x = 4 + (k % 5) * 24 + (k >= 10 ? 134 : 0), y = 18 + Math.floor((k % 10) / 5) * 26; s += `<rect x="${x}" y="${y}" width="24" height="26" fill="#FFFFFF" stroke="${T.inkSoft}" stroke-width="1.2"/>`; if (k < a + b) s += dot(x + 12, y + 13, 8, k < a ? C.codeRed : '#4C86D6'); } return svg(270, 90, s, `data-sg-pic="${a} + ${b}"`); }
/** a groups of b in rings (bags or plates) */
function grupper(a, b, tag, plate) { const w = 270, h = 96, cols = a === 4 ? 2 : Math.min(a, 3), rows = Math.ceil(a / cols), cw = w / cols, rh = h / rows, R = Math.min(rh / 2 - 3, 42); let s = ''; for (let g = 0; g < a; g++) { const cx = cw * (g % cols) + cw / 2, cy = rh * Math.floor(g / cols) + rh / 2; s += plate ? `<ellipse cx="${cx}" cy="${cy}" rx="${Math.min(cw / 2 - 3, 44)}" ry="${R}" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.4"/>` : `<rect x="${cx - Math.min(cw / 2 - 3, 42)}" y="${cy - R}" width="${2 * Math.min(cw / 2 - 3, 42)}" height="${2 * R}" rx="10" fill="${T.cream}" stroke="${T.inkSoft}" stroke-width="2"/>`; const per = b > 4 ? 3 : b > 1 ? 2 : 1, rr = Math.ceil(b / per), dx = 17, dy = Math.min(17, (2 * R - 8) / rr); for (let i = 0; i < b; i++) { const q = Math.floor(i / per), n = Math.min(per, b - q * per); s += dot(cx + ((i % per) - (n - 1) / 2) * dx, cy + (q - (rr - 1) / 2) * dy, Math.min(6.5, dy / 2 - 0.6), plate ? '#B9793A' : C.codeRed); } } return svg(w, h, s, `data-sg-pic="${tag}" data-sg-groups="${a}x${b}"`); }
function rutnat(a, b) { const u = Math.min(22, 90 / a); let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += `<rect x="${4 + j * u}" y="${3 + i * u}" width="${u}" height="${u}" fill="#BFE0D6" stroke="${T.teal}" stroke-width="1.6"/>`; return svg(270, 96, s, `data-sg-pic="${a} · ${b}" data-sg-groups="${a}x${b}"`); }
function fyra(lv, rng, ctx) {
  const v = vNo(ctx) - 1, letter = (i) => `<span class="c3-letter" data-dk-box style="width:28px;height:28px;flex-shrink:0">${LET[i]}</span>`;
  const mix = (n) => { for (let t = 0; t < 60; t++) { const s = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (s.filter((x, i) => x === i).length <= 1) return s; } return Array.from({ length: n }, (_, i) => n - 1 - i); };
  let html, key, meta;
  if (lv === 1) {
    const [p, m, t] = B.FYRA1[v % 5]; const sets = [[`${p[0]} + ${p[1]}`, rods(...p), 'plus'], [`${m[0]} − ${m[1]}`, minus(...m), 'minus'], [`${t[0]} + ${t[1]}`, frames(...t), 'plus']];
    const a = rng.shuffle([0, 1, 2]), o = mix(3); // o[k] = which calculation (its place in a) stands as picture k
    const words = (s) => { const [x, op, y] = s.split(' '); return `${cap(ord(Number(x)))} ${op === '+' ? 'plus' : 'minus'} ${ord(Number(y))} är lika med ${ord(calc(s))}.`; };
    html = zone('bilder', block(`${head('Bilder')}<div style="display:flex;flex-direction:column;gap:6px">${o.map((k, i) => row(letter(i) + sets[a[k]][1], 14)).join('')}</div>`)) +
      grow('skriv', block(`${head('Vilken bild visar uträkningen? Räkna och skriv den med ord.')}${a.map((s, i) => `<div>${row(num(i + 1) + M(sets[s][0] + ' ='), 10, 'display:inline-flex')}<span style="display:inline-flex;align-items:center;gap:12px;margin-left:10px;vertical-align:middle">${writeKey('r' + i, String(calc(sets[s][0])), 104, 42)}${txt('bild', 34, 17)}${keyBox('b' + i, LET[o.indexOf(i)], 42)}</span><div style="margin-left:36px">${writeKey('w' + i, words(sets[s][0]), IW - 36, 42)}</div></div>`).join('')}`, GR));
    key = a.map((s, i) => `${i + 1}. ${sets[s][0]} = ${calc(sets[s][0])}, bild ${LET[o.indexOf(i)]}. ${words(sets[s][0])}`); meta = { u: a.map((s) => sets[s][0]) };
  } else if (lv === 2) {
    const [g, r, d, e] = B.FYRA2[v % 5], sak = B.SAK[v % 5];
    const sets = [[`${g[0]} · ${g[1]}`, grupper(g[0], g[1], `${g[0]} · ${g[1]}`, false), `${cap(ord(g[0]))} ${sak[0]} med ${ord(g[1])} ${sak[1]} i varje ${sak[2]}.`],
      [`${r[0]} · ${r[1]}`, rutnat(r[0], r[1]), `${cap(ord(r[0]))} rader med ${ord(r[1])} rutor i varje rad.`],
      [`${d[0]} / ${d[1]}`, grupper(d[1], d[0] / d[1], `${d[0]} / ${d[1]}`, true), `${cap(ord(d[0]))} kakor delas lika på ${ord(d[1])} tallrikar.`],
      [`${e[0]} / ${e[1]}`, grupper(e[1], e[0] / e[1], `${e[0]} / ${e[1]}`, true), `${cap(ord(e[0]))} kakor delas lika på ${ord(e[1])} tallrikar.`]];
    const tot = [g[0] * g[1], r[0] * r[1], d[0], e[0]]; if (new Set(tot).size < 4) throw new Error('sv-lit-g-ma fyra: a total twice ' + tot);
    const a = rng.shuffle([0, 1, 2, 3]), o = mix(4), q = mix(4);
    html = zone('bilder', block(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px">${o.map((k, i) => row(letter(i) + sets[a[k]][1], 8)).join('')}</div>`)) +
      zone('ord', block(`${q.map((k, i) => row(`<span class="c3-letter" data-dk-box style="width:28px;height:28px;flex-shrink:0;border-radius:50%">${'KLMN'[i]}</span>` + txt(sets[a[k]][2], IW - 40, 17.5), 8)).join('')}`, { gap: 4 })) +
      grow('par', block(`${head('Räkna. Vilken bild och vilken mening visar samma sak?')}${a.map((s, i) => row(num(i + 1) + `<span style="width:100px;display:inline-block">${M(sets[s][0] + ' =')}</span>` + writeKey('r' + i, String(calc(sets[s][0])), 104, 42) + txt('bild', 34, 17) + keyBox('b' + i, LET[o.indexOf(i)], 42) + txt('mening', 58, 17) + keyBox('m' + i, 'KLMN'[q.indexOf(i)], 42), 12)).join('')}`, GR));
    key = a.map((s, i) => `${i + 1}. ${sets[s][0]} = ${calc(sets[s][0])}: bild ${LET[o.indexOf(i)]}, mening ${'KLMN'[q.indexOf(i)]}`); meta = { u: a.map((s) => sets[s][0]) };
  } else {
    const two = B.FYRA3[v % 5], hw = (W - 10) / 2, iw = hw - 32;
    html = grow('egna', `<div style="display:flex;gap:10px;flex:1 1 auto">${two.map((u, i) => block(`${row(num(i + 1) + M(u + ' =') + writeKey('r' + i, String(calc(u)), 110, 42), 10)}${rec(`<span class="c3-opt" data-dk-box>${K.L2A.tickBox(24)}<span class="t2-word" data-dk-box style="font-size:16px">Jag har byggt med material.</span></span>`)}${head('Rita', 16)}${work(150, '', iw)}${head('Berätta med ord', 16)}${rec(lines(3, iw, 42))}`, { w: hw, grow: true, even: true, gap: 3 })).join('')}</div>`) +
      zone('tank', block(`${head(`Så här tänkte jag när jag räknade ${two[1]}.`)}${['Först', 'Sedan', 'Därför'].map((s) => field(s, 42, 58)).join('')}`, { gap: 2 }));
    key = two.map((u, i) => { const [x, op, y] = u.split(' '); return `${i + 1}. ${u} = ${calc(u)}. ${op === '·' ? `Bilden visar ${ord(Number(x))} grupper med ${ord(Number(y))} i varje.` : `Bilden visar ${ord(Number(x))} saker som delas lika på ${ord(Number(y))}, eller ${ord(Number(y))} i taget.`}`; }).concat(['Materialet, bilden, orden och uträkningen ska visa samma tal och samma tanke.']); meta = { u: two };
  }
  return { title: 'Visa på fyra sätt', html, meta, teacher: [
    sagor(`Ta fram klossar eller knappar. Bygg en uträkning tillsammans, rita den, säg den med ord och skriv den med siffror. ${lv === 3 ? 'Eleverna bygger först varje uträkning och kryssar i rutan.' : 'Låt eleverna peka på samma tal i bilden, i orden och i uträkningen.'}`),
    { label: 'Tänk på', text: '3 · 4 läses ”tre gånger fyra” och visas här som tre grupper med fyra i varje. Division kan man tänka på två sätt: 12 delat på 3 kan vara 12 saker till 3 personer eller 12 saker med 3 i varje påse. På den här sidan delas det lika.' }, facit(key)] };
}

module.exports = { kombi, fragor, egna, gissa, strategi, alltid, fyra, calc, losning };
