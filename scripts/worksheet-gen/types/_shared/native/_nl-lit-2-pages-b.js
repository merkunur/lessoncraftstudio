/**
 * _nl-lit-2-pages-b.js: Dutch groep 4 pages of Batch nl-lit-2 (Daily Teaching System, 2026-12-22): reading, poems, facts, words,
 * library and books, fairy tales, opinions, stories and writing. Material: data/literacy/nl-lit-2-teksten.js and -praten.js.
 */
'use strict';
const K = require('../nl-lit-2-kit.js');
const AA = require('./_nl-lit-2-pages-a.js');
const Q = require('../../../data/literacy/nl-lit-2-praten.js');
const B = require('../../../data/literacy/nl-lit-2-teksten.js');
const { X, P, W, T, esc, H2, pc, LN, line1, regel, cards, spread, numDot, verhaal, lap, kies, vraag, vink, nummer, woorden, veld, rowCard, wpick, again, mix } = K;
const { kaarten } = AA;
/** the text of copy v on level l: the three levels of one copy use three different texts */
const tekst = (list, v, level) => list[(v - 1 + (level - 1) * 2) % list.length];
const hok = (w = 28, h = w) => `<span data-dk-box data-lc-open="1" style="display:block;width:${w}px;height:${h}px;border:2px solid ${T.ink};border-radius:6px;box-sizing:border-box;background:#FFFFFF;flex-shrink:0"></span>`;
const ster = (n, sz = 34) => Array.from({ length: n }, () => `<svg data-dk-box data-lc-open="1" width="${sz}" height="${sz}" viewBox="0 0 20 20" style="display:block;flex-shrink:0"><path d="M10 1.5 L12.5 7.3 L18.8 7.8 L14 11.9 L15.5 18.1 L10 14.8 L4.5 18.1 L6 11.9 L1.2 7.8 L7.5 7.3 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.1"/></svg>`).join('');
const key = (i, s, sec) => X.pushKey(`${sec || X.page().sec}${'abcdefghijkl'[i]}`, s);
/** a chip of a fixed right answer beside a text */
const rij = (rng, i, q, right, wrongs, pos, o = {}) => kies(rng, i, q, right, wrongs, pos, { h: 48, ...o });
/** true if no neighbour repeats, tried on shuffles */
function meng(rng, l0, f, n = 1) { let l = l0; for (let k = 0; k < 80; k++) { l = rng.shuffle(l0.slice()); if (!l.some((x, i) => i >= n && Array.from({ length: n }, (_, j) => f(l[i - 1 - j])).every((y) => y === f(x)))) break; } return l; }

/* ================================================================ G2-922 */
const SOORT = { verhaal: 'verhaal', weetjes: 'weetjes', stappenplan: 'stappenplan' };
function vooraf({ level, v }, rng) {
  let h = ''; const by = (s, k) => X.deal(Q.VOORAF.filter((t) => t.s === s), k, v, 'va' + level + s, 1);
  h += X.cream(X.row([['verhaal', 'iemand beleeft iets'], ['weetjes', 'dat is echt zo'], ['stappenplan', 'zo doe je iets']].map(([a, b]) => X.row(X.t(a + ':', 16, { style: `color:${T.teal}` }) + X.t(b, 15.5), 5)).join(''), 16), W, 42, 'justify-content:center;');
  const kop = (t, i, n, extra, hh) => X.card(X.col(X.row(X.rowNum(i) + pc(t.p, 60) + X.col(X.t(t.t, 19, { style: `color:${T.teal}` }) + (n ? t.z.slice(0, n).map((s) => X.t(s, 16.5)).join('') : ''), 1), 12) + extra, 7), W, hh, 'padding:6px 14px;');
  if (level === 1) {
    const l = meng(rng, by('verhaal', 1).concat(by('weetjes', 1), by('stappenplan', 1)), (t) => t.s), pos = X.positions(rng, 3, 3);
    h += X.sec('Kijk naar de titel, het plaatje en de eerste zinnen. Wat is het? Omcirkel.', () => l.map((t, i) => kop(t, i, 2, `<div style="padding-left:98px">${wpick(rng, t.s, Object.keys(SOORT).filter((s) => s !== t.s), pos[i], { fs: 17, h: 34, minW: 90, gap: 10, calc: 'soort:' + t.t })}</div>`, 122)).join(''));
    h += X.sec('Welke tekst wil jij lezen? Schrijf de titel over.', () => LN(1, 52)); h += X.sec('Hoe gaat die tekst verder, denk je? Teken het.', () => X.draw('', 80), { grow: true });
  } else if (level === 2) {
    const l = meng(rng, by('verhaal', 1).concat(by('weetjes', 1), by('stappenplan', 1)), (t) => t.s), pos = X.positions(rng, 3, 3), p2 = X.rot(pos, 1);
    h += X.sec('Wat voor tekst is het? Omcirkel. Waar gaat hij over? Zet een vinkje.', () => l.map((t, i) => kop(t, i, 1, wpick(rng, t.s, Object.keys(SOORT).filter((s) => s !== t.s), pos[i], { fs: 16, h: 32, minW: 80, gap: 8, calc: 'soort:' + t.t }) + X.pick(...(() => { const q = X.place(rng, t.over[0], t.over.slice(1), p2[i]); return [q.opts, q.right]; })(), { kind: 'tick', vertical: true, fs: 16, gap: 1, calc: 'over:' + t.t }), 206)).join(''));
  } else {
    const t = X.nth(by('verhaal', 1).concat(by('weetjes', 1), by('stappenplan', 1)), v), leg = [['verhaal', ['Het verhaal is verzonnen.', 'Je kunt het namaken met karton.']], ['weetjes', ['Je leert iets over de natuur.', 'De hoofdpersoon is een kok.']], ['stappenplan', ['Je leest wat je nodig hebt.', 'De tekst gaat over een droom.']]].find((x) => x[0] === t.s)[1];
    h += X.sec('Kijk alleen naar de titel en het plaatje. Waar gaat de tekst over, denk je?', () => X.cream(X.row(pc(t.p, 60) + X.t(t.t, 21, { style: `color:${T.teal}` }), 16), W, 76, 'padding:0 18px;') + LN(1, 50));
    h += X.sec('Lees nu de tekst.', () => verhaal('', t.z, { numbers: false, fs: 18, lh: 27 }));
    h += X.sec('Wat voor tekst is het? Omcirkel.', () => X.cream(wpick(rng, t.s, Object.keys(SOORT).filter((s) => s !== t.s), X.positions(rng, 1, 3)[0], { fs: 17, h: 34, minW: 90, gap: 14, calc: 'soort:' + t.t }), W, 48, 'justify-content:center;'));
    h += X.sec('Wat klopt? Zet een vinkje.', () => vink(rng, 0, '', leg[0], [leg[1]], X.positions(rng, 1, 2)[0], { calc: 'klopt:' + t.t }));
    h += X.sec('Had je het goed geraden? Schrijf op waar de tekst echt over gaat.', () => LN(1, 50));
  }
  X.note(level === 3 ? 'Laat het kind de tekst afdekken met een blaadje tot het zijn idee heeft opgeschreven. Een ander idee dan de tekst is niet fout: het gaat om het vergelijken.' : 'Vraag bij elk antwoord: waar zie je dat aan? Bijvoorbeeld: er staan cijfers voor de stappen.'); return h;
}

/* ================================================================ G2-713 */
function film({ level, v }) {
  const t = tekst(B.FILM, v, level); let h = ''; const n = level === 1 ? 4 : 6, z = t.z.slice(0, n), has = (l) => l.filter((w, i, a) => z.some((s) => new RegExp(`(^| )${w}( |[.])`).test(s)) && a.indexOf(w) === i);
  h += X.cream(X.row([['rood', 'kleur', '#C0392B'], ['blauw', 'grootte', '#2E6DA4'], ['groen', 'plek', '#4E8A3C']].map(([a, b, c]) => X.row(`<span data-dk-box style="display:block;width:44px;height:0;border-bottom:4px solid ${c}"></span>` + X.t(`${a}: ${b}`, 17), 8)).join(''), 46), W, 42, 'justify-content:center;');
  h += X.sec('Lees de zinnen. Zet strepen onder de woorden voor kleur, grootte en plek.', () => { key(0, 'rood: ' + has(t.kleur).join(', ')); key(1, 'blauw: ' + has(t.maat).join(', ')); key(2, 'groen: ' + z.map((s, i) => { const m = s.split(' '), e = m.findIndex((w) => /^(ligt|zit|staat|zwemt|groeit|hangt|vliegt|zie|slaapt|loopt|liggen|schijnt)$/.test(w)); return m.slice(0, e).join(' '); }).join(' · ')); return verhaal(t.t, z, { numbers: false, fs: 20, lh: 33 }); });
  h += X.sec('Doe je ogen dicht. Wat zie je? Teken precies wat er staat.', () => X.draw('', level === 1 ? 300 : level === 2 ? 210 : 170), { grow: true });
  if (level === 3) h += X.sec('Schrijf er twee zinnen bij met een kleur, een grootte en een plek.', () => LN(2, 50)); else h += X.sec('Vergelijk je tekening met die van je maatje. Wat is anders?', () => X.cream(X.t('Kijk samen: klopt de kleur? Klopt de grootte? Klopt de plek?', 17.5), W, 42, 'justify-content:center;'));
  X.note('Voor een plek mag het kind alleen “op”, “naast” of “onder” onderstrepen, of het hele stukje, zoals “naast de deur”.'); return h;
}

/* ================================================================ G2-674, G2-675 poems */
const gedicht = (g, from, to, o = {}) => X.cream(X.col(`<span class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:21px;line-height:32px;color:${T.teal}">${esc(g.t)}</span>` + [0, 1].filter((s) => s * 4 >= from && s * 4 < to).map((s) => X.col(g.z.slice(s * 4, s * 4 + 4).map((z, i) => X.row((o.nr ? o.nr(s * 4 + i) : '') + X.t(o.f ? '' : z, 19, o.f ? { html: o.f(z, s * 4 + i) } : {}), 10)).join(''), o.g || 1)).join(''), 10), o.w || W, 40, 'height:auto;padding:8px 18px 10px;', ' data-nl-text="1"');
function rijm({ level, v }, rng) {
  const g = B.GEDICHT[(v - 1 + (level - 1) * 2) % 6], n = level === 1 ? 4 : 8; let h = '';
  h += X.cream(X.row([['regel', 'één rij woorden'], ['strofe', 'regels die bij elkaar staan'], ['rijm', 'het eind klinkt hetzelfde']].map(([a, b]) => X.row(X.t(a + ':', 16, { style: `color:${T.teal}` }) + X.t(b, 15.5), 5)).join(''), 18), W, 42, 'justify-content:center;');
  h += X.sec('Lees het gedicht hardop. Schrijf voor elke regel het cijfer: 1, 2, 3 …', () => { for (let i = 0; i < n; i++) key(i, String(i + 1)); return gedicht(g, 0, n, { nr: () => hok(32, 28), g: level === 1 ? 3 : 1 }); });
  h += X.sec('Kleur de woorden die rijmen: elk paar een eigen kleur. Schrijf de paren op.', () => { const r = g.rijm.slice(0, n / 2); r.forEach((q, i) => key(i, q.join(' – '))); return X.grid(r.map((q) => X.row(line1(150, q[0], 46) + X.t('–', 18) + line1(150, q[1], 46), 8)), 2, 4); });
  const qs = [['Hoeveel regels heeft een strofe hier?', '4', '2', '8'], g.vraag[0], ...(level > 1 ? [g.vraag[1]] : [])].slice(level === 3 ? 1 : 0), pos = X.positions(rng, qs.length, 3);
  if (level < 3) h += X.sec('Beantwoord de vragen. Omcirkel.', () => qs.map((q, i) => rij(rng, i, q[0], q[1], q.slice(2), pos[i], { qw: q.slice(1).join('').length < 24 ? 350 : 262, fs: 16, calc: 'gedicht:' + q[0] })).join(''));
  if (level === 1) h += X.sec('Teken wat je ziet als je het gedicht leest.', () => X.draw('', 130), { grow: true });
  if (level === 3) h += X.sec('Schrijf zelf een nieuwe strofe van twee regels. De rijmwoorden staan er al.', () => g.nieuw.map((w) => X.row(LN(1, 46, W - 80) + X.t(w, 19), 8)).join(''));
  X.note('In deze gedichten rijmt regel 1 op regel 3 en regel 2 op regel 4. Lees het gedicht eerst zelf voor, met rust aan het eind van elke strofe.'); return h;
}
const TREDE = ['Ik lees het gedicht hardop.', 'Ik zeg het met gebaren.', 'Ik kijk alleen nog naar het begin.', 'Ik zeg het uit mijn hoofd.'];
function uithoofd({ level, v }) {
  const g = B.GEDICHT[(v + 2 + (level - 1) * 2) % 6], n = level === 1 ? 4 : 8; let h = '';
  if (level === 3) h += X.sec('Lees het gedicht. Zeg de onderstreepte woorden iets sterker.', () => gedicht(g, 0, n, { f: (z, i) => esc(z).replace(new RegExp(`(^|[^a-zA-Z])(${g.klem[i]})(?![a-z])`, 'i'), '$1<u style="text-underline-offset:4px;text-decoration-thickness:2.5px">$2</u>') }));
  else h += X.sec(level === 1 ? 'Lees de strofe drie keer. Maak er gebaren bij.' : 'Lees het gedicht drie keer. Maak er gebaren bij.', () => gedicht(g, 0, n));
  const last = (z) => { const m = /^(.*?)([^\s]+)$/.exec(z); return [m[1].trim(), m[2].replace(/[.,!?”:]+$/, ''), m[2].replace(/^.*?([.,!?”:]*)$/, '$1')]; };
  if (level < 3) h += X.sec('Vouw het bovenste deel naar achteren. Schrijf de rijmwoorden op.', () => { const from = level === 1 ? 0 : X.page().v % 2 ? 4 : 0; return g.z.slice(from, from + 4).map((z, i) => { const [a, w] = last(z); key(i, w); return X.row(X.t(a, 18.5, { read: false }) + line1(150, w, level === 2 ? 52 : 44), 10); }).join(''); }, { gap: 4 });
  else h += X.sec('Vouw het bovenste deel naar achteren. Zeg elke regel uit je hoofd.', () => X.cream(X.grid(g.z.map((z) => X.t(z.split(' ').slice(0, 2).join(' ').replace(/[,.]$/, '') + ' …', 18)).flatMap((s, i, a) => (i < 4 ? [a[i], a[i + 4]] : [])), 2, 3).replace(`width:${W}px`, `width:${W - 160}px`), W, 122, 'justify-content:center;'));
  h += X.sec('Kleur het vak als het lukt.', () => X.row(TREDE.map((s, i) => X.card(X.col(numDot(i + 1) + X.p(s, 134, 15.5, { lh: 19 }), 3), 161, 86, 'padding:6px 12px;', ' data-lc-open="1"')).join(''), 10, 'align-items:flex-end'));
  if (level === 3) h += X.sec('Draag het gedicht voor. Je maatje kruist aan wat goed ging.', () => X.grid(['Ik kon je goed verstaan.', 'Je zei het rustig.', 'Je keek ons aan.', 'Ik hoorde de rijmwoorden.'].map((s) => X.row(hok(26) + X.t(s, 17), 9)), 2, 7));
  else if (level === 1) h += X.sec('Teken een plaatje dat je helpt om het gedicht te onthouden.', () => X.draw('', 110), { grow: true });
  X.note('Verdeel het leren over de week: elke dag een paar minuten. Wie het spannend vindt, mag het gedicht samen met een ander kind zeggen.'); return h;
}

/* ================================================================ G2-653 */
function boog({ level, v }, rng) {
  const t = tekst(B.BOOG, v, level); let h = ''; const ln = t.z, plain = ln.map((s) => s.replace(/ ?\| ?/g, ' ').replace(/\s+/g, ' ').trim()), door = plain.map((s, i) => i < plain.length - 1 && !/[.!?”:]$/.test(s)), all = plain.join(' '), zinnen = (all.match(/[.!?]/g) || []).length, punt = (all.match(/\./g) || []).length;
  h += X.cream(X.row([['↩', 'de zin gaat door: lees verder'], ['.', 'een punt: rust']].map(([a, b]) => X.row(X.t(a, 22, { style: `color:${T.teal}` }) + X.t(b, 17), 8)).join(''), 50), W, 42, 'justify-content:center;');
  h += X.sec(level === 3 ? 'Zet een boogje als de zin doorgaat op de volgende regel. Zet zelf strepen tussen de woordgroepjes.' : 'Gaat de zin door op de volgende regel? Zet een boogje achter de regel. Omcirkel elke punt.', () => { key(0, 'boogje achter regel ' + door.map((d, i) => (d ? i + 1 : 0)).filter(Boolean).join(', ')); if (level < 3) key(1, `punten: ${punt}`); else key(1, 'strepen, bijvoorbeeld: ' + ln.join(' ').replace(/\s*\|\s*/g, ' | ')); return X.cream(X.row(X.col(`<span class="nl-t" data-dk-box data-nl-title="1" style="font-size:21px;line-height:32px;color:${T.teal}">${esc(t.t)}</span>` + (level === 2 ? ln : plain).map((s, i) => X.row(`<span class="nl-t" data-dk-box style="font-size:15px;line-height:${level === 1 ? 30 : 34}px;color:${T.teal};width:20px">${i + 1}</span>` + X.t(s, 20.5, { html: esc(s).replace(/\|/g, `<span style="color:${T.coral};font-weight:700">|</span>`), style: `line-height:${level === 1 ? 30 : 34}px;font-weight:700` }), 8)).join(''), 0, level === 1 ? 'width:480px' : `width:${W - 40}px`) + (level === 1 ? X.p('Zo ziet een boogje eruit: ↩', 130, 16) : ''), 14), W, 40, 'height:auto;padding:8px 18px 12px;', ' data-nl-text="1"'); });
  const n = plain.length - 1, idx = plain.map((s, i) => i).filter((i) => i < n), ops = X.deal(idx.filter((i) => door[i]), 2, v, 'bg' + level, 1).concat(X.deal(idx.filter((i) => !door[i]), level === 1 ? 2 : 1 + (v % 2), v, 'bh' + level, 1)).sort((a, b) => a - b), yes = ops.map((i) => door[i]);
  h += X.sec('Gaat de zin door na deze regel? Omcirkel.', () => X.row(ops.map((i, j) => X.card(X.row(X.t(`regel ${i + 1}`, 17) + X.pick(['ja', 'nee'], yes[j] ? 0 : 1, { fs: 16, h: 32, minW: 38, pad: 5, gap: 5, calc: `boog:${t.t}:${i}` }), 8), Math.floor((W - (ops.length - 1) * 8) / ops.length), 48, 'justify-content:center;')).join(''), 8));
  h += X.sec(level === 1 ? 'Lees de tekst drie keer. Rust alleen bij een punt. Kleur elke keer een rondje.' : 'Lees de tekst voor aan je maatje. Kleur elke keer een rondje.', () => X.cream(again(3, 'Gelezen:'), W, 44, 'justify-content:center;'));
  if (level === 1) h += X.sec('Schrijf een zin over die doorgaat op de volgende regel.', () => LN(2, 44)); else h += X.sec('Schrijf op wat er in de tekst gebeurt. Eén zin is genoeg.', () => LN(1, 50));
  void zinnen; void rng; X.note('Een kind dat bij elk regeleinde stopt, verliest de draad van de zin. Lees de tekst eerst twee keer voor: één keer met een stop achter elke regel, één keer goed. Wat klinkt beter?' + (level === 3 ? ' De strepen mogen op meer plaatsen staan. Belangrijk is dat bij elkaar blijft wat bij elkaar hoort: ' + t.groep.map((s) => `“${s}”`).join(', ') + '.' : '')); return h;
}

/* ================================================================ G2-654 */
const HELP = [['Je maatje leest een woord fout.', 'Wijs het woord aan en wacht even.', 'Roep meteen heel hard: dat is fout!'], ['Je maatje zit vast bij een lang woord.', 'Lees het woord samen in stukjes.', 'Lees zelf alvast de hele bladzij verder.'], ['Je maatje slaat een regel over.', 'Leg je vinger bij de goede regel.', 'Pak het boek af en lees zelf.'], ['Je maatje heeft mooi gelezen.', 'Zeg wat er goed ging.', 'Zeg dat jij het beter kunt.'], ['Je maatje leest heel zacht.', 'Vraag vriendelijk: mag het iets harder?', 'Luister niet meer en praat met een ander kind.']];
function samen({ level, v }, rng) {
  const t = tekst(B.SAMEN, v, level); let h = '';
  h += X.sec('Lees deze woorden eerst samen.', () => woorden(t.hard, '', { gap: 60, fs: 20 }));
  h += X.sec(['De een leest, de ander wijst mee. Daarna ruil je.', 'Lees om de beurt een zin. Lees daarna de hele tekst nog een keer.', 'Lees om de beurt. Maak je stem spannend, blij of verbaasd als dat past.'][level - 1], () => verhaal(t.t, t.z, { p: t.p, fs: 18, lh: 26 }));
  const n = 2, l = X.deal(HELP, n, v, 'hp' + level, 2), pos = X.positions(rng, n, 2);
  h += X.sec('Hoe help je je maatje? Zet een vinkje.', () => l.map((r, i) => vink(rng, i, r[0], r[1], [r[2]], pos[i], { fs: 16.5, h: 84, gap: 1, calc: 'help:' + r[0] })).join(''));
  if (level < 3) h += X.sec('Lees de tekst drie keer. Kleur elke keer een rondje.', () => X.cream(X.row(again(3, 'ik:') + again(3, 'mijn maatje:'), 60), W, 50, 'justify-content:center;'));
  if (level === 3) h += X.sec('Schrijf op wat je maatje goed deed.', () => LN(1, 50));
  X.note('Zet een kind dat al vlot leest naast een kind dat nog zoekt, of twee kinderen die even ver zijn. Lezen met een klok erbij is niet nodig: het wordt vanzelf vlotter door de tekst drie keer te lezen.'); return h;
}

/* ================================================================ G2-930 */
function tekens({ level, v }, rng) {
  const t = tekst(B.KLANK, v, level); let h = ''; const WD = { hard: 'hard', zacht: 'zacht', vraag: 'vragend' };
  h += X.sec('Lees de zinnen. Kleur de geluidswoorden.', () => { const k = t.z.filter((s) => s[2]).map((s) => s[2]); key(0, k.join(', ')); return verhaal(t.t, t.z.map((s) => s[0]), level === 1 ? { fs: 19, lh: 29 } : { fs: 18.5, lh: 26 }); });
  const opts = level === 1 ? ['hard', 'zacht'] : ['hard', 'zacht', 'vraag'], l = t.z.map((s, i) => [s, i]).filter(([s]) => opts.includes(s[1]) && s[1]).slice(0, level === 2 ? 5 : 4), pos = X.positions(rng, l.length, opts.length);
  h += X.sec('Hoe lees je de zin voor? Omcirkel.', () => l.map(([s, i], j) => { const q = X.place(rng, WD[s[1]], opts.filter((o) => o !== s[1]).map((o) => WD[o]), pos[j]); return rowCard(j, spread(X.t(`zin ${i + 1}`, 18) + X.pick(q.opts, q.right, { fs: 17, h: 32, minW: 82, gap: 12, calc: `toon:${s[0]}` })), level === 1 ? 46 : 42); }).join(''));
  if (level === 1) h += X.sec('Bedenk zelf een geluidswoord. Teken erbij wat dat geluid maakt.', () => X.row(LN(1, 56, 260) + `<div data-lc-open="1">${X.K.drawBox(W - 274, 112, '')}</div>`, 14)); else { h += X.sec('Zet in de tekst een streep (|) waar je even rust. Lees de tekst drie keer voor.', () => X.cream(again(3, 'Voorgelezen:'), W, 42, 'justify-content:center;')); h += X.sec(level === 2 ? 'Schrijf zelf een zin met een geluidswoord.' : 'Schrijf zelf twee zinnen om voor te lezen: een harde en een zachte.', () => LN(level === 2 ? 1 : 2, 48)); }
  X.note((level === 1 ? '' : 'Een pauze past altijd na een punt, een vraagteken of een uitroepteken, en vaak ook na een komma. ') + 'Zoek in de tekst naar woorden die zeggen hoe je leest: fluistert, schreeuwt, stil, heel zacht.' + (t.z.some((s) => /^Sst/.test(s[0])) ? ' Bij de geluidswoorden mag “sst” ook.' : '')); return h;
}

/* ================================================================ G2-660 */
function kopjes({ level, v }, rng) {
  const t = tekst(B.WEET, v, level); let h = ''; const kk = level === 1 ? t.k.slice(0, 3) : t.k, leeg = level === 3;
  h += X.sec(level === 1 ? 'Lees eerst alleen de kopjes. Lees dan de tekst.' : 'Lees de titel en de kopjes. Lees dan de tekst.', () => X.cream(X.col(X.row(`<span class="nl-t" data-dk-box data-nl-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(t.t)}</span>` + pc(t.p, 60), 16) + kk.map(([a, b], i) => X.row(`<span class="nl-chip" data-dk-box style="width:30px;height:30px;padding:0;font-size:16px;align-self:flex-start">${i + 1}</span>` + X.col((leeg && i === 3 ? `<span data-dk-box data-lc-open="1" style="display:block;width:220px;height:26px;border-bottom:2px solid ${T.ink}"></span>` : X.t(a, 18, { style: `color:${T.teal}` })) + X.p(b, W - 80, 16.5, { lh: 23 }), 1), 10)).join(''), 7), W, 40, 'height:auto;padding:8px 16px 12px;', ' data-nl-text="1"'));
  const qs0 = t.vraag.filter((q) => q[1] <= kk.length), qs = level === 1 ? X.deal(qs0, 4, v, 'kv', 1) : X.deal(qs0, 5, v, 'kv2', 1);
  if (level === 1) { const pos = X.positions(rng, qs.length, 3); h += X.sec('Zoek het antwoord in de tekst. Omcirkel.', () => qs.map((q, i) => rij(rng, i, q[0], q[2], q.slice(3), pos[i], { qw: ((n) => (n < 22 ? 340 : n > 34 ? 225 : 262))(q.slice(2).join('').length), fs: 15.5, calc: 'weet:' + q[0] })).join('')); h += X.sec('Wat vond jij het gekste? Schrijf het op.', () => LN(1, 50)); } else {
    const mg = meng(rng, qs, (q) => q[1]).slice(0, level === 2 ? 5 : 4);
    h += X.sec('Onder welk kopje staat het? Schrijf het cijfer. Onderstreep het antwoord.', () => mg.map((q, i) => nummer(i, q[0], q[1], { calc: 'deel:' + q[0], keyText: `${q[1]} (${q[2]})`, h: leeg ? 38 : 44 })).join(''), { gap: 5 });
    if (leeg) h += X.sec('Het laatste stuk heeft geen kopje. Welk past? Omcirkel en schrijf het erboven.', () => { const q = X.place(rng, t.leeg[0], t.leeg.slice(1), X.positions(rng, 1, 3)[0]); return X.cream(X.pick(q.opts, q.right, { fs: 17, h: 34, pad: 14, gap: 14, calc: 'kopje:' + t.t }), W, 48, 'justify-content:center;'); });
  }
  X.note('Vraag eerst: onder welk kopje zoek je? Laat het kind alleen dat stuk lezen.'); return h;
}

/* ================================================================ G2-923 */
const HULP = { zin: 'de volgende zin', stukjes: 'het woord in stukjes', plaatje: 'het plaatje' };
function moeilijk({ level, v }, rng) {
  let h = ''; const M = Q.MOEILIJK, cnt = level === 1 ? { zin: 2, stukjes: 2, plaatje: 1 } : level === 2 ? { zin: 1, stukjes: 2, plaatje: 1 } : { zin: 1, stukjes: 1, plaatje: 1 };
  h += X.cream(X.col([['Lees de volgende zin.', 'Vaak staat daar de uitleg.'], ['Kijk naar het plaatje.', 'Zie je het daar?'], ['Knip het woord in stukjes.', 'nacht + dier'], ['Vraag het.', 'Aan een maatje of aan de juf of meester.']].map(([a, b], i) => X.row(numDot(i + 1) + X.t(a, 16.5, { style: 'width:230px' }) + X.t(b, 16.5), 6)).join(''), 1), W, 104, 'padding:0 18px;');
  const l = meng(rng, Object.keys(cnt).flatMap((k) => X.deal(level > 1 ? M[k].filter((r) => r[0] !== 'broedtijd') : M[k], cnt[k], v, 'mw' + level + k, 2).map((r) => [r, k])), (x) => x[1]), pos = X.positions(rng, l.length, 3), p2 = X.positions(rng, l.length, 3);
  const mark = (r) => esc(r[1]).replace(r[0], `<span style="color:#C0392B;text-decoration:underline;text-underline-offset:4px">${r[0]}</span>`);
  h += X.sec(level === 1 ? 'Wat betekent het rode woord? Omcirkel.' : 'Wat helpt je bij het rode woord? En wat betekent het? Omcirkel allebei.', () => l.map(([r, k], i) => { const all = r.slice(2).join('').length, z = X.row(X.num(i) + (k === 'plaatje' ? pc(r[0], 52) : '') + X.t(r[1], 17.5, { html: mark(r) }), 10); return X.card(X.col(z + (level === 1 ? '' : `<div style="padding-left:24px">${wpick(rng, HULP[k], Object.keys(HULP).filter((x) => x !== k).map((x) => HULP[x]), p2[i], { fs: 15.5, h: 31, minW: 50, pad: 9, gap: 7, calc: 'hulp:' + r[0] })}</div>`) + `<div style="padding-left:24px">${wpick(rng, r[2], r.slice(3), pos[i], { fs: all > 58 ? 15 : 16, h: 32, minW: 50, pad: all > 63 ? 6 : 9, gap: all > 63 ? 5 : 7, calc: 'betekenis:' + r[0] })}</div>`, 5), W, (k === 'plaatje' ? 104 : 76) + (level === 1 ? 0 : 36), 'padding:5px 12px;'); }).join(''));
  if (level === 1) h += X.sec('Kies een van de rode woorden. Schrijf er zelf een zin mee.', () => LN(1, 52)); else if (level === 2) h += X.sec('Welk woord ken je nu? Vertel aan je maatje wat het betekent.', () => X.cream(again(4, 'Verteld:'), W, 48, 'justify-content:center;')); else h += X.sec('Zoek in je leesboek een woord dat je niet kent. Zoek uit wat het betekent.', () => veld('Het woord:', W, { lw: 130, h: 48 }) + veld('Dit hielp mij:', W, { lw: 130, h: 48 }) + veld('Het betekent:', W, { lw: 130, h: 48 }));
  X.note('Doe het één keer hardop voor: “Dat woord ken ik niet. Ik lees even verder.” Een woord dat het kind al kent, mag het gewoon meteen kiezen.'); return h;
}

/* ================================================================ G2-925 */
function bron({ level, v }, rng) {
  const t = tekst(Q.BRON, v, level); let h = '';
  h += X.sec('Bekijk de vier plekken waar je iets kunt opzoeken.', () => X.grid(t.b.map(([s, a, b], i) => X.cream(X.row(`<span class="nl-chip" data-dk-box style="width:32px;height:32px;padding:0;font-size:17px">${i + 1}</span>` + X.col(X.t(s, 15.5, { style: `color:${T.teal}` }) + X.t(a, 17) + X.t(b, 15), 0), 11), H2, 76, 'padding:0 12px;')), 2, 8));
  const n = level === 1 ? 6 : 3, l = meng(rng, X.deal(t.q, n, v, 'br' + level, 1), (q) => q[1]);
  h += X.sec('Waar vind je het antwoord? Schrijf het cijfer.', () => l.map((q, i) => nummer(i, q[0], q[1] + 1, { calc: 'bron:' + q[0], keyText: `${q[1] + 1}`, h: 46 })).join(''), { gap: 5 });
  if (level === 1) h += X.sec('Wat wil jij graag weten? Schrijf je vraag op. Schrijf ook waar je gaat zoeken.', () => LN(1, 50) + veld('Ik zoek in:', W, { lw: 90, h: 48 })); else {
    const [tx, q1, a1, q2, a2, bi] = t.zoek; h += X.sec(`Zoek het antwoord op. Dit staat ${['in de encyclopedie', 'in het boek', 'op de website', 'op de poster'][bi]}:`, () => X.cream(X.p(tx, W - 40, 18, { lh: 26 }), W, 40, 'height:auto;padding:10px 18px;') + (level === 2 ? [[q1, a1], [q2, a2]] : [v % 2 ? [q2, a2] : [q1, a1]]).map(([q, a], i) => { key(i, a); return rowCard(i, spread(X.t(q, 17.5) + X.lines(1, { w: 230, h: 46, write: a })), 56); }).join(''));
    h += level === 2 ? X.sec('Klopt wat er staat? Praat erover met je maatje.', () => X.cream(X.t('Kijk altijd: wie schreef dit, en wanneer? Zoek het ook op een tweede plek op.', 17), W, 44, 'justify-content:center;')) : X.sec('Bedenk zelf een vraag. Waar ga je zoeken?', () => LN(1, 50) + veld('Ik zoek in:', W, { lw: 100, h: 46 })); 
  }
  X.note('De boeken, de posters en de websites zijn voor dit blad bedacht. Een korte vraag over een woord zoek je in de encyclopedie, iets over vandaag op de website. Op een echte website zoekt het kind alleen samen met een volwassene.'); return h;
}

/* ================================================================ G2-741 */
function plan({ level, v }, rng) {
  const t = tekst(Q.MAKEN, v, level); let h = ''; const n = [4, 3, 2][level - 1], l = X.deal(Q.GEBIED, n, v, 'gb' + level, 2), pos = X.positions(rng, n, 2);
  h += X.sec('Welke zin is een stap uit een stappenplan? Omcirkel.', () => l.map((r, i) => rowCard(i, wpick(rng, r[0], [r[1]], pos[i], { fs: 16.5, h: 34, minW: 200, pad: 12, gap: 12, calc: 'stapzin:' + r[0] }), 48)).join(''), { gap: 5 });
  h += X.sec(`Schrijf een stappenplan voor ${t[0]}, of kies zelf iets.`, () => woorden(t[2], 'Woorden:', { gap: 20, fs: 17 }) + veld('Titel:', W, { lw: 100, h: 46 }) + veld('Ik heb nodig:', W, { lw: 100, h: 46 }) + (level === 2 ? LN(1, 40) : ''));
  const m = level === 1 ? 3 : 5; h += X.sec(level === 1 ? 'Schrijf drie stappen. Teken er een plaatje bij.' : 'Schrijf vijf stappen. Begin met wat de lezer moet doen: knip, plak, leg …', () => Array.from({ length: m }, (_, i) => (level === 1 ? X.row(numDot(i + 1) + LN(1, 60, W - 160) + `<div data-lc-open="1">${X.K.drawBox(124, 72, '')}</div>`, 8) : X.row(numDot(i + 1) + LN(1, 44, W - 26), 8))).join(''), { gap: 4 });
  if (level === 3) h += X.sec('Geef de lezer een tip: waar moet je op letten?', () => LN(1, 46));
  X.note('Alles mag, als een ander kind het kan namaken. Bakken, koken en snijden met een scherp mes doet het kind samen met een volwassene: dat hoort ook in het plan.' + (/vogel/.test(t[0]) ? ' Voor vogelvoer: ongezouten vet en zaad, en geen plastic netje.' : '')); return h;
}

/* ================================================================ G2-662 */
const KAARTJE = ['Zo ziet hij eruit', 'Dit eet hij', 'Hier woont hij'];
function spiek({ level, v }, rng) {
  const t = tekst(Q.SPIEK, v, level); let h = '';
  if (level === 1) {
    X.names([t.d]);
    h += X.sec('Welke woorden horen op het kaartje? Omcirkel ze.', () => KAARTJE.map((k, i) => { const ot = t.c[(i + 1) % 3].slice(0, 1).concat(t.c[(i + 2) % 3].slice(0, 1)), c = X.unpat(rng, t.c[i].map((w) => [w, 1]).concat(ot.map((w) => [w, 0])), (x) => !!x[1]); return X.card(X.col(X.row(X.num(i) + X.t(k, 18, { style: `color:${T.teal}` }) + (i === 0 ? pc(t.d, 44) + X.t('de ' + t.d, 17) : ''), 12) + X.multi(c.map(([w, r]) => ({ text: w, right: !!r })), { h: 36, fs: 16.5, minW: 70, pad: 10, gap: 7, justify: 'flex-start', wrap: false, calc: `spiek:${t.d}:${i}` }), 6), W, i === 0 ? 104 : 86, 'padding:4px 12px;'); }).join(''));
    h += X.sec('Vertel aan je maatje over het dier. Kijk alleen naar de woorden.', () => X.cream(again(3, 'Verteld:'), W, 48, 'justify-content:center;'));
    h += X.sec('Kies nu je eigen dier. Schrijf steekwoorden op.', () => veld('Mijn dier:', W, { lw: 130, h: 48 }) + KAARTJE.map((k) => veld(k + ':', W, { lw: 130, h: 48 })).join(''));
  } else {
    const n = level === 2 ? 4 : 3, l = X.deal(Q.STEEK, n, v, 'sk' + level, 2), pos = X.positions(rng, n, 2);
    h += X.sec('Welk stukje past het best op een spiekkaartje? Omcirkel.', () => l.map((r, i) => X.card(X.col(X.row(X.num(i) + X.t(r[0], 17.5), 10) + `<div style="padding-left:24px">${wpick(rng, r[1], [r[2]], pos[i], { fs: 16.5, h: 32, minW: 100, pad: 11, gap: 10, calc: 'steek:' + r[0] })}</div>`, 4), W, 74, 'padding:4px 12px;')).join(''));
    const ks = level === 2 ? KAARTJE : [...KAARTJE, 'Een vraag voor de klas'];
    h += X.sec('Schrijf op elk kaartje drie steekwoorden over jouw dier. Geen hele zinnen!', () => veld('Mijn dier:', W, { lw: 100, h: 46 }) + X.grid(ks.map((k) => X.card(X.col(X.t(k, 17, { style: `color:${T.teal}` }) + X.lines(level === 2 ? 3 : 2, { w: (level === 2 ? 214 : H2) - 26, h: 44, gap: 1 }), 2), level === 2 ? 219 : H2, level === 2 ? 166 : 122, 'padding:5px 12px;')), level === 2 ? 3 : 2, 8));
    h += X.sec('Vertel met je kaartjes. Je maatje kruist aan wat goed ging.', () => X.grid(['Je keek ons aan.', 'Je las niet voor.', 'Ik kon je goed verstaan.', 'Ik heb iets nieuws geleerd.'].map((s) => X.row(hok(26) + X.t(s, 16.5), 8)), 2, 6));
  }
  X.note('Een steekwoord is kort: alleen wat je nodig hebt om verder te kunnen vertellen. Laat het kind de kaartjes op gekleurd karton overschrijven als het voor de klas gaat vertellen.'); return h;
}

/* ================================================================ G2-651 */
const EXTRA = ['taart', 'sok', 'appel', 'fiets', 'boom', 'lepel', 'schoen', 'kaas', 'muts', 'brood', 'bord', 'hamer', 'hond', 'vis', 'mug', 'ui', 'kat', 'emmer', 'boek', 'oven', 'regen', 'glas', 'strand', 'jas', 'juf', 'buurman', 'spin']; void EXTRA;
function groep({ level, v }, rng) {
  let h = ''; const n = [5, 6, 5][level - 1], l = X.deal(Q.GROEP, n, v, 'gr' + level, 3).map(([g, w, x], i) => [g, X.deal(w, 3, v, 'gw' + g, 1), x[(v + i) % x.length]]), px = X.positions(rng, n, 4), pos = X.positions(rng, n, 2);
  h += X.sec(level === 1 ? 'Welk woord hoort er niet bij? Streep het door. Omcirkel het verzamelwoord.' : 'Welk woord hoort er niet bij? Streep het door. Schrijf het verzamelwoord op.', () => (level === 1 ? '' : woorden(mix(rng, l.map((r) => r[0])), 'Kies uit:', { gap: 18, fs: 16.5 })) + l.map(([g, ws, x], i) => { const c = ws.slice(); c.splice(px[i], 0, x); return rowCard(i, spread(X.multi(c.map((w) => ({ text: w, right: w === x })), { h: 36, fs: 16, minW: 66, pad: 8, gap: 5, wrap: false, calc: 'erbij:' + g, keyText: `${x} hoort er niet bij` }) + (level === 1 ? wpick(rng, g, [l[(i + 1) % n][0]], pos[i], { fs: 15, h: 34, minW: 60, pad: 7, gap: 5, calc: 'groepnaam:' + ws.join(',') }) : X.ans(g, { w: 170, h: 40, write: g, calc: 'groepnaam:' + ws.join(',') }))), 58); }).join(''));
  const m = X.deal(Q.GROEP.filter((r) => !l.some((y) => y[0] === r[0])), 2, v, 'gv' + level, 1).map((r) => r[0]);
  if (level < 3) h += X.sec('Schrijf bij elk verzamelwoord vier woorden.', () => X.grid(m.map((g) => X.card(X.col(X.t(g, 18, { style: `color:${T.teal}` }) + X.lines(level === 1 ? 4 : 3, { w: H2 - 28, h: 42, gap: 1 }), 3), H2, level === 1 ? 206 : 164, 'padding:6px 14px;')), 2, 8)); else { h += X.sec('Schrijf vier woorden bij dit verzamelwoord.', () => X.row(X.t(m[0] + ':', 18, { style: `color:${T.teal}` }) + LN(1, 50, W - 140), 10) + LN(1, 48)); h += X.sec('Maak zelf een rij. Eén woord hoort er niet bij. Je maatje zoekt het.', () => X.row(Array.from({ length: 4 }, () => LN(1, 50, 160)).join(''), 11) + veld('Verzamelwoord:', W, { lw: 130, h: 48 })); }
  X.note('Vraag bij elke rij: waarom hoort het er niet bij? Kiest een kind een ander woord met een goede uitleg, dan is dat het bespreken waard.' + (/spin/.test(h.replace(/<[^>]*>/g, ' ')) ? ' Een spin is geen insect: hij heeft acht poten.' : '')); return h;
}

/* ================================================================ G2-652 */
/** a sentence ends with a mark */
const af = (s) => (/[.!?]”?$/.test(s) ? s : s + '.');
const tw = (r) => r[0], PLA = (r) => r[1];
function twee({ level, v }, rng) {
  let h = ''; const pool = Q.TWEE;
  if (level === 1) {
    const l = X.deal(pool, 5, v, 'tw1', 3), pos = X.positions(rng, 5, 2); X.names(l.map(tw));
    h += X.sec('Welke uitleg hoort bij het plaatje? Omcirkel.', () => l.map((r, i) => { const u = Q.TWEEUITLEG[r[0]]; return rowCard(i, spread(X.row(pc(PLA(r), 56) + X.t(r[0], 20), 14) + wpick(rng, u[0], [u[1]], pos[i], { fs: 16, h: 36, minW: 100, pad: 10, gap: 8, calc: 'uitleg:' + r[0] })), 72); }).join(''));
    const z = X.deal(l.filter((r) => r[0] !== 'arm'), 2, v, 'tz', 1); h += X.sec('Teken wat het woord ook kan betekenen.', () => X.row(z.map((r) => `<div data-lc-open="1">${X.K.drawBox(H2, 128, r[0])}</div>`).join(''), 10)); h += X.sec('Schrijf een zin met een van de woorden.', () => LN(1, 50));
  } else {
    const n = level === 2 ? 6 : 4, l = X.deal(pool, n, v, 'tw' + level, 3), st = level === 2 ? l : l.concat(X.deal(pool.filter((r) => !l.includes(r)), 2, v, 'tx', 1));
    h += X.sec('Welk woord past in allebei de zinnen? Schrijf het op.', () => woorden(mix(rng, st.map(tw)), 'Kies uit:', { gap: 24, fs: 18 }) + l.map((r, i) => rowCard(i, spread(X.col([r[2], r[3]].map((s) => X.t(af(s.replace(/…/g, '_____')), 17)).join(''), 3) + X.ans(r[0], { w: 150, h: 42, write: r[0], calc: 'twee:' + r[0] })), 72)).join(''));
    if (level === 2) h += X.sec('Kies een woord. Teken de twee betekenissen.', () => X.drawRow(['', ''], 110)); else h += X.sec('Kies een woord. Laat in twee zinnen zien wat het allebei kan betekenen.', () => LN(3, 50)) + X.sec('Ken je zelf nog een woord met twee betekenissen?', () => LN(1, 50));
  }
  X.note('De zin laat zien welke betekenis bedoeld is. Laat de kinderen zelf op zoek gaan: ook “toets”, “veer” en “schaal” hebben twee betekenissen.'); return h;
}

/* ================================================================ G2-663 */
function bieb({ level, v }, rng) {
  let h = ''; const ord = X.rot(mix(rng, Q.KAST), v), nr = (k) => ord.indexOf(Q.KAST[k]) + 1;
  h += X.sec('Dit zijn de kasten van de jeugdbieb. Lees de bordjes.', () => X.row(ord.map((k, i) => X.cream(X.col(`<span class="nl-chip" data-dk-box style="width:30px;height:30px;padding:0;font-size:17px">${i + 1}</span>` + X.t(k, k.length > 13 ? 15 : 15.5, { style: `color:${T.teal}` }) + X.p(Q.KASTUITLEG[k], 124, 15, { lh: 19, style: 'text-align:center' }) + `<svg data-dk-box width="104" height="34" viewBox="0 0 104 34" style="display:block">${Array.from({ length: 8 }, (_, j) => `<rect x="${4 + j * 12}" y="${4 + ((i + j) % 3) * 3}" width="10" height="${26 - ((i + j) % 3) * 3}" rx="1.5" fill="${[T.teal, T.coral, '#E0A800', '#4E8A3C'][(i + j) % 4]}"/>`).join('')}<path d="M0 32 H104" stroke="${T.ink}" stroke-width="3"/></svg>`, 5, 'align-items:center'), 131, 196, 'align-items:flex-start;padding:10px 2px;', ` data-nl-kast="${esc(k)}"`)).join(''), 5));
  const n = level === 1 ? 6 : level === 2 ? 5 : 3, l0 = [0, 1, 2, 3, 4].flatMap((k) => X.deal(Q.KASTVRAAG.filter((r) => r[1] === k), 2, v, 'kq' + level + k, 1).slice(0, k < n - 5 ? 2 : 1)), l = meng(rng, l0, (r) => r[1]).slice(0, n);
  h += X.sec('Bij welke kast moet je zijn? Schrijf het cijfer.', () => l.map((r, i) => nummer(i, r[0], nr(r[1]), { calc: `kast:${ord.join(',')}:${r[0]}`, keyText: `${nr(r[1])} (${Q.KAST[r[1]]})`, h: 46 })).join(''), { gap: 5 });
  if (level > 1) { const m = level === 2 ? 2 : 1, q = X.deal(Q.BIEBREGEL, m, v, 'bb' + level, 2), pos = X.positions(rng, m, 2); h += X.sec('Wat doe je? Omcirkel.', () => q.map((r, i) => vraag(rng, i, r[0], r[1], [r[2]], pos[i], { calc: 'bieb:' + r[0], h: 72 })).join('')); }
  if (level === 1) h += X.sec('Welke kast kies jij? Schrijf op waarom.', () => LN(2, 50)); if (level === 3) h += X.sec('Dit ga ik in de bieb zoeken:', () => veld('Ik zoek:', W, { lw: 100, h: 48 }) + veld('Bij de kast:', W, { lw: 100, h: 48 }));
  X.note('Niet elke bieb heeft dezelfde bordjes. Ga na wat er in uw bieb of schoolbieb staat. Vraag vooraf naar een rondleiding en naar pasjes voor de kinderen.'); return h;
}

/* ================================================================ G2-664, G2-665 */
const kaft = (k, i, nrs) => { const [t, s, te] = k, d = (n) => (nrs ? `<span class="nl-chip" data-dk-box style="width:30px;height:30px;padding:0;font-size:16px">${n}</span>` : ''); return `<div data-dk-box style="box-sizing:border-box;width:250px;height:236px;border-radius:6px 12px 12px 6px;border:2px solid ${T.ink};border-left:14px solid ${[T.teal, T.coral, '#2E6DA4', '#4E8A3C', '#7A4E9C'][i % 5]};background:${T.cream || '#FFF8EA'};display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:12px 8px">${X.row(d(1) + X.t(t, t.length > 20 ? 17 : 20), 6)}${pc(['zaklamp', 'olifant', 'schelp', 'maan', 'zeilboot'][i % 5], 92)}${X.col(X.row(d(2) + X.t(s, 16.5), 6) + X.row(d(3) + X.t('tekeningen: ' + te, 15), 6), 3, 'align-items:center')}</div>`; };
function boek({ level, v }, rng) {
  const i = (v - 1 + (level - 1) * 2) % 5, k = Q.KAFT[i]; let h = ''; const w = W - 268;
  if (level === 1) { const it = mix(rng, [['de titel', 1], ['de schrijver', 2], ['de tekenaar', 3]]); h += X.sec('Kijk naar het boek. Wat hoort bij welk cijfer? Schrijf het cijfer op.', () => X.row(kaft(k, i, true) + X.col(it.map(([s, n], j) => X.card(X.row(X.num(j) + X.t(s, 18, { style: 'width:150px' }) + X.ans(n, { w: 46, h: 38, calc: 'kaft:' + s, keyText: String(n) }), 12), w, 58, 'padding:0 14px;')).join('') + X.p('Over wie gaat het boek? Dat is de hoofdpersoon. Hier is dat ' + k[3] + '.', w - 8, 17, { lh: 23 }), 8), 18)); } else {
    const wr = X.deal(['Kim', 'Bo', 'Teun', 'Nina'], 2, v, 'nm', 1), qs = [['Wie heeft het boek geschreven?', k[1], k[2], k[3]], ['Wie maakte de tekeningen?', k[2], k[1], k[3]], ['Wie is de hoofdpersoon?', k[3], k[1], k[2]]].slice(0, 3), pos = X.positions(rng, 3, 3); void wr;
    h += X.sec('Bekijk het boek. Lees de zin van de achterkant. Omcirkel het antwoord.', () => X.row(kaft(k, i, false) + X.col(X.cream(X.p('Achterop staat: ' + k[4], w - 30, 17, { lh: 23 }), w, 62, 'padding:0 14px;') + qs.map((q, j) => X.card(X.col(X.row(X.num(j) + X.t(q[0], 16.5), 8) + wpick(rng, q[1], q.slice(2), pos[j], { fs: 15, h: 30, minW: 50, pad: 7, gap: 5, calc: `boek:${k[0]}:${j}` }), 3), w, 68, 'padding:0 12px;')).join(''), 6), 18));
  }
  h += X.sec('Pak nu jouw eigen boek. Vul de kaart in.', () => ['Titel:', 'Schrijver:', 'Tekenaar:', 'Hoofdpersoon:', ...(level > 1 ? ['Het speelt in:'] : [])].map((s) => veld(s, W, { lw: 120, h: level === 1 ? 50 : 46 })).join(''), { gap: 3 });
  if (level === 1) h += X.sec('Teken de hoofdpersoon.', () => X.draw('', 110), { grow: true }); else if (level === 2) h += X.sec('Teken wat jij het mooist vond in je boek.', () => X.draw('', 70), { grow: true }); else h += X.sec('Schrijf in twee zinnen waar je boek over gaat.', () => LN(2, 44));
  X.note('Het voorbeeldboek is verzonnen. Staat er geen tekenaar op het boek van het kind? Dan een streepje zetten: soms maakt de schrijver zelf de tekeningen.'); return h;
}
const duim = (r) => `<svg data-dk-box data-lc-open="1" width="38" height="38" viewBox="0 0 38 38" style="display:block;flex-shrink:0"><g transform="rotate(${r} 19 19)"><path d="M8 17 H14 V32 H8 Z M14 18 L20 6 C24 6 24 10 23 15 H31 C34 15 33 19 32 20 C34 21 33 25 31 25 C32 27 31 29 29 29 C29 32 27 32 25 32 H14 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/></g></svg>`;
function logboek({ level, v }, rng) {
  const l = Q.LOG[(v - 1 + (level - 1) * 2) % 5], [d, t, a, b, z] = l, n = b - a + 1; let h = '';
  const rijtje = (x, y) => X.row(X.t(x, 16, { style: `color:${T.teal};width:104px` }) + X.t(y, 18), 8);
  h += X.sec('Lees het logboek van Lina.', () => X.cream(X.row(X.col(rijtje('datum:', d) + rijtje('titel:', t) + rijtje('bladzijden:', `${a} tot en met ${b}`) + rijtje('dit gebeurde:', z), 3, `width:${W - 110}px`) + duim(0), 10), W, 128, 'padding:0 18px;'));
  const dg = d.split(' ')[0], qs = [['Op welke dag las Lina?', dg, ...X.deal(['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'].filter((x) => x !== dg), 2, v, 'dg', 1)], ['Op welke bladzijde begon zij?', String(a), String(b), String(b + 1)], ['Op welke bladzijde gaat zij verder?', String(b + 1), String(b), String(a)], ...(level === 3 ? [['Hoeveel bladzijden las zij?', String(n), String(n - 1), String(n + 2)]] : [])].slice(level === 3 ? 2 : 0, level === 1 ? 2 : 4), pos = X.positions(rng, qs.length, 3);
  h += X.sec('Zoek het op in het logboek. Omcirkel.', () => qs.map((q, i) => rij(rng, i, q[0], q[1], q.slice(2), pos[i], { qw: 300, fs: 17, h: 46, calc: `log:${t}:${q[0]}` })).join(''), { gap: 5 });
  const mij = (nr) => veld('Datum:', W, { lw: 100, h: 46 }) + veld('Titel:', W, { lw: 100, h: 46 }) + veld('Bladzijden:', W, { lw: 100, h: 46 }) + X.cream(X.row(X.small('Kleur de duim die past:') + duim(0) + duim(90) + duim(180), 24), W, 50, 'justify-content:center;') + (nr ? '' : '');
  h += X.sec(level === 3 ? 'Vul je eigen logboek in. Morgen doe je het nog een keer in je schrift.' : 'Vul je eigen logboek in.', () => mij(level), { gap: 3 });
  if (level === 1) h += X.sec('Teken wat je hebt gelezen.', () => X.draw('', 150), { grow: true }); else if (level === 2) h += X.sec('Schrijf op wat er gebeurde.', () => LN(2, 48)); else h += X.sec('Maak de zinnen af.', () => ['Ik vond het grappig of spannend dat', 'Morgen wil ik weten of'].map((s) => X.col(X.t(s + ' …', 17) + LN(1, 44), 0)).join(''));
  X.note('Het logboek is geen wedstrijd: twee bladzijden met aandacht zijn net zo goed als twintig. Laat het kind soms iets uit het logboek vertellen.' + (level === 3 ? ` Van bladzijde ${a} tot en met ${b} zijn het ${n} bladzijden: tel de eerste en de laatste mee.` : '')); return h;
}

/* ================================================================ G2-666, G2-889 fairy tales */
function sprookje({ level, v }, rng) {
  const a = B.SPROOKJE[(v - 1 + (level - 1) * 2) % 5], b = B.SPROOKJE[(v + 1 + (level - 1) * 2) % 5], two = level > 1; let h = '';
  h += X.sec(two ? 'Lees de twee sprookjes.' : 'Lees het sprookje.', () => (two ? [a, b] : [a]).map((s) => lap(s.t, s.z, two ? { p: s.p, fs: 16.8, lh: 22.5, sz: 42, top: true } : { p: s.p, fs: 18.5, lh: 28, sz: 80 })).join(''));
  const jn = (ok, s, i) => X.pick(['ja', 'nee'], ok ? 0 : 1, { fs: 16, h: 30, minW: 42, pad: 6, gap: 6, calc: `sprookje:${s.t}:${i}`, keyText: ok ? 'ja' : 'nee' });
  h += X.sec('Wat klopt? Omcirkel ja of nee.', () => (two ? X.row([a, b].map((s, j) => X.t(`sprookje ${j + 1}`, 15.5, { style: `color:${T.teal};width:118px;text-align:center` })).join(''), 16, `width:${W}px;justify-content:flex-end;`) : '') + B.KENMERK.map((k, i) => [k, i]).filter(([, i]) => !two || i !== (v + level) % 4).map(([k, i], j) => rowCard(j, spread(X.t(k, 17) + X.row((two ? [a, b] : [a]).map((s) => jn(s.ken[i], s, i)).join(''), 44)), two ? 36 : 46)).join(''), { gap: 5 });
  if (level === 1) { h += X.sec('Hoe begint en eindigt het sprookje? Schrijf het over.', () => X.row(X.small('begin:', null, 'width:54px;') + LN(1, 50, W - 66), 8) + X.row(X.small('einde:', null, 'width:54px;') + LN(1, 50, W - 66), 8)); X.pushKey('3a', 'Er was eens … / Er waren eens …'); X.pushKey('3b', 'En zij leefden nog lang en gelukkig.'); } else if (level === 2) h += X.sec('Welk sprookje vind jij het leukst? Schrijf op waarom.', () => LN(1, 46)); else h += X.sec('Welk sprookje ken jij nog meer? Schrijf de titel op en vertel wat er klopt.', () => veld('Titel:', W, { lw: 70, h: 44 }));
  X.note('Sprookjes werden vroeger verteld en overal net een beetje anders. Kent een kind een sprookje uit een ander land of een andere taal? Laat het vertellen!'); return h;
}
function roodkapje({ level, v }, rng) {
  const st = [1, 2, 3][level - 1], a = B.ROOD[v - 1 < 5 ? v - 1 : (v - 1) % 5], b = B.ROOD[(v - 1 + st) % 5]; let h = '';
  h += X.sec('Lees de twee verhalen.', () => [a, b].map((s, j) => lap(`${j + 1}. ${s.t}`, s.z, { fs: level === 1 ? 18 : 17.2, lh: level === 1 ? 25.2 : 23, ts: 19 })).join(''));
  const n = 2, L = ['verhaal 1', 'verhaal 2', 'allebei'], l0 = X.deal(a.pt, n, v, 'ra' + level, 1).map((s) => [s, 0]).concat(X.deal(b.pt, n, v, 'rb' + level, 1).map((s) => [s, 1]), level === 1 ? [] : X.deal(B.ROODSAMEN, 1, v, 'rs', 1).map((s) => [s, 2])), pat = K.patroon(level === 1 ? [n, n] : [n, n, 1], v), l = pat.map((g, i) => l0.filter((x) => x[1] === g)[pat.slice(0, i).filter((y) => y === g).length]), m = level === 1 ? 2 : 3;
  h += X.sec(level === 1 ? 'Bij welk verhaal hoort de zin? Omcirkel.' : 'Bij welk verhaal hoort de zin, of bij allebei? Omcirkel.', () => l.map(([s, k], i) => rowCard(i, spread(X.t(s, 16.5) + X.pick(L.slice(0, m), k, { fs: 15.5, h: 31, minW: 76, pad: 7, gap: 6, calc: `rood:${a.t}:${b.t}:${s}` })), 35)).join(''), { gap: 4 });
  if (level === 1) h += X.sec('Welk verhaal vind jij het leukst? Schrijf op waarom.', () => LN(1, 48)); else if (level === 2) h += X.sec('Wat is er nog meer anders? Schrijf één ding op.', () => LN(1, 46)); else h += X.sec('Welk einde vind jij het best? Schrijf op waarom.', () => LN(1, 46));
  X.note('De verhalen zijn nieuw verteld naar het oude sprookje. In het bekende sprookje loopt het voor oma en Roodkapje eerst minder goed af; dat verhaal hoort hier niet bij.' + (level === 3 ? ' Nog meer verschillen: de plek, het eten in het mandje en wat de wolf bedenkt.' : '')); return h;
}

/* ================================================================ G2-668, G2-412, G2-714, G2-715 stories */
const omdat = (n) => ({ goed: [`Ik vind het verhaal spannend, omdat …`, `Ik vind ${n} aardig, omdat …`] });
function mening({ level, v }, rng) {
  const t = B.A[(v + (level - 1) * 2) % 5]; let h = '';
  h += X.sec('Lees het verhaal.', () => verhaal(t.t, t.z, { p: t.p, numbers: false, fs: 17.5, lh: 24 }));
  if (level === 1) h += X.sec('Hoeveel sterren geef jij? Kleur ze. Eén ster is niet leuk, vijf sterren is heel leuk.', () => X.cream(X.row(ster(5), 14), W, 50, 'justify-content:center;'));
  const mr = X.deal(t.omdat, 2, v, 'mn' + level, 1); // reasons that are true of this story
  if (level === 1) { h += X.sec('Welke woorden passen bij wat jij vindt? Omcirkel er een of twee.', () => X.cream(B.VIND.goed.slice(0, 4).concat(B.VIND.minder.slice(0, 2)).map((w) => X.t(w, 18)).join(''), W, 46, 'justify-content:space-around;')); const pos = X.positions(rng, 2, 2); h += X.sec('In welke zin staat ook waarom? Zet een vinkje.', () => mr.map((r, i) => vink(rng, i, '', r[0], [r[1]], pos[i], { fs: 17, h: 70, calc: 'omdat:' + r[0] })).join('')); } else {
    if (level === 2) h += X.sec('In welke zin staat ook waarom? Zet een vinkje.', () => { const pos = X.positions(rng, 2, 2); return mr.map((r, i) => vink(rng, i, '', r[0], [r[1]], pos[i], { fs: 17, h: 68, calc: 'omdat:' + r[0] })).join(''); });
    if (level === 2) h += X.sec('Wat vind jij van het verhaal? Schrijf op waarom. Gebruik omdat.', () => LN(2, 50));  else h += X.sec('Schrijf op wat je leuk vond en wat minder leuk. Gebruik omdat.', () => ['Leuk vond ik', 'Minder leuk vond ik'].map((s) => X.col(X.t(s + ' …', 17) + LN(1, 46), 0)).join('')) + X.sec('Voor wie is dit een goed verhaal? Schrijf op waarom.', () => LN(1, 46)) + X.sec(`Wat zou jij doen als je ${t.n} was?`, () => LN(1, 46));
  }
  X.note('Elke mening is goed, ook “saai”: het gaat om de reden erachter. Na omdat staat het werkwoord achteraan: omdat het grappig is.'); return h;
}
function karakter({ level, v }, rng) {
  const t = B.A[(v - 1 + (level - 1) * 2) % 5]; let h = '';
  h += X.sec('Lees het verhaal.', () => verhaal(t.t, t.z, { p: t.p, fs: 17, lh: level === 1 ? 25 : 23 }));
  h += X.cream(X.row([['uiterlijk', 'dat kun je zien'], ['karakter', 'dat merk je aan wat iemand doet of zegt']].map(([a, b]) => X.row(X.t(a + ':', 17, { style: `color:${T.teal}` }) + X.t(b, 16.5), 6)).join(''), 34), W, 40, 'justify-content:center;');
  const nu = level === 1 ? 2 + (v % 2) : level === 2 ? 2 : 1, nk = level === 1 ? 5 - nu : nu, pool = level === 1 ? t.who : t.who.filter((r) => r[2]), u = X.deal(pool.filter((r) => r[1] === 'u'), nu, v, 'ku', 1), k = X.deal(pool.filter((r) => r[1] === 'k'), nk, v, 'kk', 1), l = X.unpat(rng, u.concat(k), (r) => r[1] === 'u');
  h += X.sec(level === 1 ? 'Uiterlijk of karakter? Omcirkel.' : 'Uiterlijk of karakter? Omcirkel. In welke zin lees je dat? Schrijf het cijfer.', () => l.map((r, i) => { const o = X.place(rng, r[1] === 'u' ? 'uiterlijk' : 'karakter', [r[1] === 'u' ? 'karakter' : 'uiterlijk'], (i + v) % 2 === 0 ? 0 : 1); void o; return rowCard(i, spread(X.t(r[0], r[0].length > 38 && level > 1 ? 15.5 : 16.5) + X.row(X.pick(['uiterlijk', 'karakter'], r[1] === 'u' ? 0 : 1, { fs: 15.5, h: 31, minW: 74, pad: 7, gap: 6, calc: 'wie:' + r[0] }) + (level === 1 ? '' : X.ans(r[2], { w: 40, h: 34, calc: 'bewijs:' + r[0], keyText: `zin ${r[2]}` })), 9)), 45); }).join(''), { gap: 5 });
  if (level === 2) h += X.sec(`Hoe is ${t.n} nog meer? Schrijf een zin.`, () => LN(1, 50)); else if (level === 3) h += X.sec('Kies iemand uit jouw eigen boek. Beschrijf hem of haar.', () => X.cream(X.row([X.small('Karakter:'), ...B.EIGEN.k.slice(0, 6).map((w) => X.t(w, 15.5))].join(''), 13), W, 36, 'justify-content:center;') + veld('Zo ziet hij of zij eruit:', W, { lw: 160, h: 44 }) + veld('Zo is hij of zij:', W, { lw: 160, h: 44 }), { gap: 3 });
  X.note('Uiterlijk zegt niets over karakter: iemand met een bril is niet slimmer of saaier. Laat het kind bij karakter steeds vertellen wat de hoofdpersoon doet of zegt.'); return h;
}
const zoek = 'in de tekst', denk = 'zelf nadenken';
function regels2({ level, v }, rng) {
  const t = tekst(B.B, v, level); let h = '';
  h += X.sec('Lees het verhaal.', () => verhaal(t.t, t.z, { p: t.p, fs: 17, lh: level === 1 ? 22 : 23 }));
  const na = level === 3 ? 1 : 2, a = X.deal(t.op, na, v, 'op' + level, 1), b = X.deal(t.tussen, na, v, 'ts' + level, 1);
  if (level === 1) {
    const q = b.map((r) => [r[0], r[1], r[3], r[4]]), pos = X.positions(rng, 2, 3);
    h += X.sec('Het antwoord staat in de tekst. Schrijf op in welke zin.', () => a.map((r, i) => nummer(i, r[0], r[2], { calc: 'regel:' + r[0], keyText: `zin ${r[2]} (${r[1]})`, h: 44 })).join(''), { gap: 5 });
    h += X.sec('Hier moet je zelf nadenken. De tekst helpt je. Zet een vinkje.', () => q.map((r, i) => vink(rng, i, r[0], r[1], r.slice(2), pos[i], { fs: 16.5, h: 104, gap: 1, calc: 'tussen:' + r[0] })).join(''));
  } else {
    const l = X.unpat(rng, a.map((r) => [r[0], r[1], 0, r[2]]).concat(b.map((r) => [r[0], r[1], 1, r[2]])), (r) => r[2] === 0), n = 0; void n;
    h += X.sec('In de tekst of zelf nadenken? Omcirkel. Schrijf het antwoord op.', () => l.map((r, i) => { const p = X.pick([zoek, denk], r[2], { fs: 15, h: 30, minW: 84, pad: 7, gap: 6, calc: 'soortvraag:' + r[0], keyText: `${r[2] ? denk : zoek} – ${r[1]} (zin ${r[3]})` }); return X.card(X.col(spread(X.row(X.rowNum(i) + X.t(r[0], 16), 8) + p) + X.lines(1, { w: W - 28, h: 42, write: r[1] }), 1), W, 82, 'padding:3px 12px;'); }).join(''), { gap: 5 });
    if (level === 3) h += X.sec('Bedenk zelf twee vragen voor je maatje: een zoekvraag en een denkvraag.', () => LN(2, 44));
  }
  X.note('Laat het kind bij elke denkvraag de zin aanwijzen die helpt. Een ander antwoord dat bij de tekst past, is ook goed.' + (level === 1 ? ` De zinnen die helpen: ${b.map((r) => r[2]).join(' en ')}.` : '')); return h;
}
const KERN = { wie: 'Wie?', waar: 'Waar?', wat: 'Wat gebeurt er?', einde: 'Hoe loopt het af?' };
function kern({ level, v }, rng) {
  const t = B.B[(v + 1 + (level - 1) * 2) % 5]; let h = '';
  h += X.sec('Lees het verhaal.', () => verhaal(t.t, t.z, { p: t.p, numbers: false, fs: 17, lh: 23 }));
  if (level === 1) { const pos = X.positions(rng, 4, 3); h += X.sec('Wat klopt bij het verhaal? Zet een vinkje.', () => X.grid(Object.keys(KERN).map((k, i) => { const q = X.place(rng, t.kern[k][0], t.kern[k].slice(1), pos[i]); return X.card(X.col(X.row(X.num(i) + X.t(KERN[k], 17.5, { style: `color:${T.teal}` }), 8) + X.pick(q.opts, q.right, { kind: 'tick', vertical: true, fs: Math.max(...q.opts.map((s) => s.length)) > 30 ? 15 : 16, gap: 2, calc: `kern:${t.t}:${k}` }), 3), H2, 122, 'padding:4px 12px;'); }), 2, 8)); h += X.sec('Vertel het verhaal aan je maatje. Gebruik wie, waar, wat en het slot.', () => X.cream(again(2, 'Verteld:'), W, 46, 'justify-content:center;')); } else {
    if (level === 3) h += X.cream(X.t('Denk aan: wie, waar, wat er gebeurt en het slot. Laat de rest weg.', 17.5), W, 44, 'justify-content:center;');
    else h += X.sec('Schrijf steekwoorden op. Geen hele zinnen!', () => [['Wie en waar?', ['wie', 'waar']], [KERN.wat, ['wat']], [KERN.einde, ['einde']]].map(([q, ks], i) => { key(i, `bijvoorbeeld: ${ks.map((k) => t.kern[k][0]).join(', ')}`); return veld(q, W, { lw: 150, h: 46 }); }).join(''), { gap: 3 });
    if (level === 2) h += X.sec('Vertel het verhaal in drie zinnen. Alleen het belangrijkste.', () => LN(3, 48)); else h += X.sec('Vertel het verhaal in hooguit dertig woorden. Tel je woorden.', () => LN(4, 46) + X.cream(X.row(X.small('Zo veel woorden zijn het:') + hok(48, 34), 12), W, 46, 'justify-content:center;'));
  }
  X.note('Vraag steeds: als ik dit weglaat, snap je het verhaal dan nog? Wat iemand eet of welke kleur iets heeft, kan meestal weg.'); return h;
}

/* ================================================================ G2-669, G2-888, G2-670 */
function planverhaal({ level, v }, rng) {
  const t = tekst(Q.PLAN, v, level), D = ['begin', 'midden', 'slot']; let h = '';
  if (level === 1) { h += X.sec(`Bekijk het plan van een kind: ${t[0]}.`, () => X.row(D.map((d, i) => X.cream(X.col(X.t(d, 18, { style: `color:${T.teal}` }) + X.t(Q.PLANVRAAG[d], 15) + t[i + 1].map((s) => X.p('• ' + s, 186, 15.5, { lh: 20 })).join(''), 2), 219, 122, 'padding:5px 14px;')).join(''), 9)); const q = X.deal(t.slice(1).flatMap((l, i) => l.map((s) => [s, i])), 3, v, 'pl', 1), pos = q.map((x) => x[1]); h += X.sec('Waar staat het in het plan? Omcirkel.', () => q.map((r, i) => rowCard(i, spread(X.t(r[0], 17) + X.pick(D, pos[i], { fs: 16, h: 31, minW: 66, pad: 8, gap: 7, calc: `plan:${t[0]}:${r[0]}` })), 42)).join(''), { gap: 5 }); } else {
    const q = meng(rng, t.slice(1).flatMap((l, i) => l.map((s) => [s, i])), (x) => x[1]).slice(0, 4); h += X.sec(`“${t[0]}”: waar hoort het steekwoord? Omcirkel.`, () => X.grid(q.map((r, i) => X.card(X.col(X.row(X.num(i) + X.t(r[0], 16), 8) + X.pick(D, r[1], { fs: 15, h: 30, minW: 62, pad: 7, gap: 6, calc: `plan:${t[0]}:${r[0]}` }), 4), H2, 70, 'padding:4px 12px;')), 2, 7));
  }
  h += X.sec('Wat heb jij meegemaakt? Schrijf steekwoorden op.', () => D.map((d) => veld(`${d}: ${{ begin: 'wie, waar?', midden: 'wat?', slot: 'hoe afgelopen?' }[d]}`, W, { lw: 160, h: 44 })).join('') + (level === 3 ? veld('zo voelde ik me:', W, { lw: 160, h: 44 }) : ''), { gap: 3 });
  h += X.sec(['Schrijf nu je verhaal. Bedenk ook een titel.', 'Schrijf nu je verhaal. Bedenk ook een titel.', 'Schrijf nu je verhaal, met een titel. Gebruik het woord opeens.'][level - 1], () => (level === 1 ? ['Het was', 'Toen', 'Aan het eind'].map((s) => X.row(X.t(s, 18, { style: 'width:112px' }) + LN(1, 44, W - 122), 8)).join('') + LN(1, 43) : LN(level === 2 ? 7 : 6, 43, W)), { gap: 1 });
  X.note('Laat het kind het verhaal eerst vertellen aan een maatje. Iets kleins is genoeg: een lekke band, een tand kwijt, een middag bij oma. Een kind dat niets wil vertellen over thuis, kiest iets van school.'); return h;
}
function beginslot({ level, v }, rng) {
  const t = tekst(Q.BEGINSLOT, v, level); let h = ''; const n = level === 1 ? 2 : 4, ops = (l) => (level === 1 ? [l[0], l[1 + (v % 3)]] : l);
  const blok = (l, i, title, c) => X.sec(title, () => { const o = ops(l), q = X.place(rng, o[0], o.slice(1), (v + i * 2 + level) % n); return X.card(X.pick(q.opts, q.right, { kind: 'tick', vertical: true, fs: 17, gap: 4, calc: `${c}:${t.m[0]}` }), W, n * 31 + 16, 'padding:0 16px;'); });
  h += X.sec('Lees het midden van het verhaal.', () => X.cream(X.col(t.m.map((s) => X.t(s, 19)).join(''), 4), W, level === 1 ? 142 : 134, 'padding:0 18px;', ' data-nl-text="1"'));
  h += blok(t.begin, 0, 'Welk begin past? Zet een vinkje.', 'begin');
  if (level < 3) { h += blok(t.slot, 1, 'Welk slot past? Zet een vinkje.', 'slot'); h += X.sec('Schrijf het begin dat past over.', () => LN(level === 1 ? 2 : 1, 52)); h += level === 1 ? X.sec('Teken hoe het verhaal afloopt.', () => X.draw('', 110), { grow: true }) : X.sec('Bedenk een titel voor het verhaal.', () => LN(1, 52)); } else { h += X.sec('Wie, waar en wat? Schrijf het op.', () => veld('Wie?', W, { lw: 60, h: 46 }) + veld('Waar?', W, { lw: 60, h: 46 }) + veld('Wat?', W, { lw: 60, h: 46 }), { gap: 3 }); h += X.sec('Schrijf zelf een slot van twee zinnen. Hoe loopt het af?', () => LN(3, 48)); }
  X.note('Een goed begin zegt wie er meedoet en waar het is. Een goed slot laat zien hoe het probleem is opgelost. Lees begin, midden en slot achter elkaar voor: klopt het?' + (level === 3 ? ` Een voorbeeld van een slot: ${t.slot[0]}` : '')); return h;
}
function klad({ level, v }, rng) {
  const t = tekst(Q.KLAD, v, level), HF = ['Eerst', 'Daarna', 'Even later', 'Opeens']; let h = '';
  h += X.sec(`Lees de tekst van ${t.n} hardop. Wat hoor je steeds?`, () => { key(0, 'steeds: “En toen”'); return verhaal(t.t, t.z.map((s, i) => (level !== 2 && i === t.mis[0] - 1 ? t.mis[2] : s)), { fs: 18.5, lh: level === 2 ? 27 : 29 }).replace(/ data-nl-read="1"/g, ''); });
  if (level === 2) h += X.sec('In één zin ontbreekt een woord. Welke zin is dat? Welk woord ontbreekt?', () => X.cream(X.row([X.t('zin', 18), X.ans(t.mis[0], { w: 44, h: 38, calc: 'miszin:' + t.t, keyText: `zin ${t.mis[0]}` }), X.t('woord', 18), X.ans(t.mis[1], { w: 170, h: 42, write: t.mis[1], calc: 'miswoord:' + t.t, keyText: `${t.mis[1]}: ${t.mis[2]}` })].join(''), 14), W, 58, 'justify-content:center;'));
  h += X.sec('Begin elke zin anders. Schrijf een nieuw begin. Kies uit de woorden.', () => woorden(Q.BEGINWOORD, '', { gap: 26, fs: 18 }) + t.z.slice(1).map((s, i) => { const z = (i + 2 === t.mis[0] ? t.mis[2] : s).replace(/^En toen /, ''); return rowCard(i, X.row(LN(1, 46, 150) + X.t(z, 17.5), 10), level === 2 ? 52 : 56); }).join(''));
  if (level === 1) h += X.sec('Welke zin past het best als slot? Zet een vinkje.', () => vink(rng, 0, '', t.slot[0], [t.slot[1]], X.positions(rng, 1, 2)[0], { calc: 'kladslot:' + t.t, h: 70 }));
  if (level === 2) h += X.sec('Schrijf de zin met het vergeten woord helemaal goed op.', () => LN(1, 48)); else if (level === 3) h += X.sec('Pak nu je eigen tekst. Lees hem hardop. Zet een vinkje als het klopt.', () => X.grid(['Er ontbreekt geen woord.', 'Mijn zinnen beginnen verschillend.', 'De volgorde klopt.', 'Mijn tekst heeft een goed slot.'].map((s) => X.row(hok(26) + X.t(s, 16.5), 8)), 2, 6));
  void HF; X.note('Let op de woorden na het nieuwe begin: “Daarna zagen wij een aap.” Er zijn meer goede keuzes: “opeens” past bij iets wat je niet verwacht, “gelukkig” bij iets wat goed afloopt.'); return h;
}

/* ================================================================ G2-672, G2-673 */
const VIJF = ['Wat?', 'Wanneer?', 'Hoe laat?', 'Waar?', 'Van wie?'];
function uitnodiging({ level, v }, rng) {
  const t = tekst(Q.FEEST, v, level), [wat, wie, dag, tijd, waar, van, ex] = t, ANT = [wat, dag, tijd, waar, van]; let h = '';
  const mis = level === 3 ? 1 + ((v + 1) % 3) : -1; // the fact that is left out at level 3: wanneer, hoe laat or waar
  const zin = [`${wie === 'opa' ? 'Lieve' : 'Beste'} ${wie},`, `Kom je ook naar ${wat}?`, [mis === 1 ? '' : `Het is op ${dag}`, mis === 2 ? '' : mis === 1 ? `Het begint om ${tijd}` : `om ${tijd}`].filter(Boolean).join(' ') + '.', ...(mis === 3 ? [] : [`Plaats: ${waar}.`]), ex, 'Groetjes,', van];
  h += X.sec(level === 3 ? 'Lees de uitnodiging. Er ontbreekt iets!' : 'Lees de uitnodiging.', () => X.cream(X.col(zin.map((s) => X.t(s, 18)).join(''), level === 3 ? 2 : 3), W, 40, `height:auto;padding:${level === 1 ? 10 : 7}px 24px;border:2px dashed ` + T.teal + ';', ' data-nl-text="1"'));
  if (level === 3) { const q = X.place(rng, VIJF[mis], VIJF.filter((x, i) => i !== mis && [1, 2, 3, 0].includes(i)).slice(0, 3), X.positions(rng, 1, 4)[0]); h += X.sec('Welke vraag kun je niet beantwoorden? Omcirkel.', () => X.cream(X.pick(q.opts, q.right, { fs: 17, h: 34, minW: 90, gap: 14, calc: `feestmis:${zin.join('|')}` }), W, 48, 'justify-content:center;')); } else {
    const it = X.deal(VIJF.map((x, i) => [x, ANT[i], i]), 3, v, 'fv' + level, 1), pos = X.positions(rng, it.length, 2); h += X.sec('Zoek het op in de uitnodiging. Omcirkel.', () => it.map((r, i) => rij(rng, i, r[0], r[1], [Q.FEEST[(Q.FEEST.indexOf(t) + 1 + (i % 3)) % 5][[0, 2, 3, 4, 5][r[2]]]], pos[i], { qw: 110, fs: 16.5, h: 45, calc: `feest:${wat}:${r[0]}` })).join(''), { gap: 5 });
  }
  if (level === 1) h += X.sec('Schrijf nu zelf een uitnodiging voor een feest dat jij bedenkt.', () => X.row(X.t('Beste', 18) + LN(1, 48, 300), 10) + X.row(X.t('Kom je ook naar', 18) + LN(1, 48, W - 160), 10) + X.row(X.t('Het is op', 18) + LN(1, 48, 300) + X.t('om', 18) + LN(1, 48, 200), 10) + X.row(X.t('Waar? In of bij', 18) + LN(1, 48, W - 150), 10) + X.row(X.t('Groetjes,', 18) + LN(1, 48, 300), 10), { gap: 4 });
  else { if (level === 3) h += X.sec('Maak eerst een plan voor jouw uitnodiging.', () => X.grid([...VIJF, 'Neem mee:'].map((s) => veld(s, H2, { lw: 88, h: 37 })), 2, 2)); h += X.sec(level === 2 ? 'Schrijf je eigen uitnodiging: wat, wanneer, hoe laat, waar en van wie?' : 'Schrijf nu je uitnodiging. Denk aan het begin en aan de groet.', () => LN(level === 2 ? 6 : 5, level === 2 ? 43 : 40), { gap: 1 }); }
  X.note('Datum en tijd schrijf je zo: zaterdag 14 maart, 14.00 uur. Dat is twee uur in de middag.' + (level === 1 ? '' : ' Laat een maatje de vijf vragen stellen: staat op elke vraag een antwoord in de uitnodiging?')); return h;
}
const envelop = (adres, vul) => `<div data-dk-box style="position:relative;box-sizing:border-box;width:${vul ? 360 : 262}px;height:${vul ? 180 : adres && adres.length > 3 ? 184 : 158}px;border:2px solid ${T.ink};border-radius:8px;background:#FFFFFF;flex-shrink:0"><div style="position:absolute;right:12px;top:12px;width:46px;height:54px;border:2px dashed ${T.coral};border-radius:4px;display:flex;align-items:center;justify-content:center"${vul ? ' data-lc-open="1"' : ''}>${vul ? '' : pc('zeilboot', 40)}</div><div style="position:absolute;left:${vul ? 60 : 26}px;top:${vul ? 70 : 74}px">${adres ? X.col(adres.map((s) => X.t(s.replace(/(\d{4}) ([A-Z]{2}) /, '$1\u00a0$2 '), 16)).join(''), 3) : X.lines(3, { w: 270, h: 33, gap: 1 })}</div></div>`;
function brief({ level, v }, rng) {
  const t = tekst(Q.BRIEF, v, level); let h = ''; const delen = [[t.d], [t.a], t.i, [t.g], [t.n]];
  const vel = (n) => X.cream(X.col(delen.map((d, i) => X.row((n ? `<span class="nl-chip" data-dk-box style="width:30px;height:30px;padding:0;font-size:16px;align-self:flex-start">${i + 1}</span>` : '') + X.col(d.map((s) => X.t(s, level === 1 ? 18 : 17)).join(''), 2), 12)).join(''), 5), level === 1 ? W : 400, 40, `height:auto;padding:10px ${level === 1 ? 20 : 14}px;`, ' data-nl-text="1"');
  if (level === 1) {
    h += X.sec('Lees de brief.', () => vel(true)); const l = meng(rng, Q.BRIEFDEEL.map((d, i) => [d, i + 1]), (x) => x[1]);
    h += X.sec('Hoe heten de delen? Schrijf het cijfer.', () => X.grid(l.map(([d, n]) => X.card(X.row(X.ans(n, { w: 42, h: 34, calc: 'briefdeel:' + d, keyText: `${d} ${n}` }) + X.t(d, 16.5), 9), 219, 50, 'padding:0 12px;')), 3, 7));
    h += X.sec('Schrijf zelf een korte brief. Vul alle delen in.', () => X.row(X.small('plaats en datum:', null, 'width:120px;') + LN(1, 46, 340), 8) + X.row(X.small('aanhef:', null, 'width:120px;') + LN(1, 46, 340), 8) + LN(2, 46) + X.row(X.small('groet en naam:', null, 'width:120px;') + LN(1, 46, W - 130), 8), { gap: 3 });
  } else {
    h += X.sec('Lees de brief. Kijk ook naar de envelop.', () => X.row(vel(false) + X.col(envelop(t.adres, false), 0), 13, 'align-items:flex-start'));
    const wg = [['Waar plak je de postzegel?', 'rechtsboven', 'rechtsonder', 'linksonder'], ['Wat staat er na de straat?', 'het huisnummer', 'de postcode', 'de naam'], ['Wat staat er voor de plaats?', 'de postcode', 'het huisnummer', 'de datum']], q = X.deal(wg, level === 2 ? 2 : 1, v, 'bw', 1), pos = X.positions(rng, q.length, 3);
    if (level === 2) h += X.sec('Kijk naar de envelop. Omcirkel.', () => q.map((r, i) => rij(rng, i, r[0], r[1], r.slice(2), pos[i], { qw: 250, fs: 16, h: 45, calc: 'envelop:' + r[0] })).join(''), { gap: 5 });
    h += X.sec(level === 2 ? 'Schrijf zelf een brief. Denk aan de datum, de aanhef en de groet.' : 'Schrijf zelf een brief met alle delen. Stel ook een vraag.', () => LN(5, 42), { gap: 1 });
    if (level === 3) h += X.sec('Vul de envelop in.', () => X.row(envelop(null, true) + X.p('Schrijf de naam, dan de straat met het huisnummer, dan de postcode met de plaats. De plaats komt in hoofdletters. Jouw eigen adres schrijf je op de achterkant.', W - 384, 16, { lh: 22 }), 16));
  }
  X.note('Tegen iemand die je goed kent: Lieve oma, of Hoi Sem, met Groetjes. Tegen iemand die je niet kent: Beste meneer of Beste mevrouw, met Met vriendelijke groet. Gebruik op de envelop geen echt adres van een kind als de brief in de klas blijft. In België staat er een postcode van vier cijfers zonder letters. Gaat de brief naar een ander land? Schrijf dan het land onderaan.'); return h;
}

/* ================================================================ the pages */
const PAGES = {
  'G2-922': { fn: vooraf, short: 'voor het lezen', aim: 'Het kind ziet aan titel, plaatje en begin wat voor tekst het is en voorspelt waar hij over gaat.', hint: ['Leg drie echte teksten neer: een prentenboek, een weetjesboek en een recept.', 'Vraag bij een fout: waar zie je dat aan?', 'Laat het kind ook bij een eigen boek eerst raden en dan lezen.'] },
  'G2-713': { fn: film, short: 'een film in je hoofd', aim: 'Het kind maakt zich bij een tekst een voorstelling en tekent precies wat er staat.', hint: ['Lees de tekst voor terwijl het kind de ogen dicht heeft.', 'Lees na het tekenen elke zin nog een keer en laat het kind aanwijzen.', 'Laat een ander kind tekenen bij de nieuwe zinnen: klopt het?'] },
  'G2-674': { fn: rijm, short: 'strofe, regel en rijm', aim: 'Het kind kent de woorden strofe, regel en rijm en vindt ze in een gedicht.', hint: ['Laat bij elk rijmwoord klappen.', 'Laat het kind de tweede strofe zacht en de eerste hard lezen, of andersom.', 'Verzamel eerst samen rijmwoorden bij de twee woorden.'] },
  'G2-675': { fn: uithoofd, short: 'een gedicht leren', aim: 'Het kind leert een gedicht in stappen uit het hoofd en draagt het voor.', hint: ['Bedenk bij elke regel samen een gebaar.', 'Lukt een regel niet? Zeg alleen het eerste woord.', 'Oefen het kijken naar de klas apart.'] },
  'G2-653': { fn: boog, short: 'lezen over de regel heen', aim: 'Het kind leest door tot de punt en stopt niet aan het eind van een regel.', hint: ['Doe de boogjes van de eerste twee regels samen.', 'Laat het kind met de vinger het boogje volgen naar de volgende regel.', 'Lees een woordgroepje voor; het kind zoekt het volgende.'] },
  'G2-654': { fn: samen, short: 'samen lezen', aim: 'Het kind leest een korte tekst met een maatje, helpt en laat zich helpen.', hint: ['Doe samen met een kind voor hoe je helpt.', 'Laat de kinderen naast elkaar zitten, met één blad.', 'Vraag de luisteraar: welke zin klonk het mooist?'] },
  'G2-930': { fn: tekens, short: 'voorlezen met tekens', aim: 'Het kind bereidt een tekst voor en leest hem voor met pauzes, hard en zacht.', hint: ['Maak de geluiden eerst samen, met handen en voeten.', 'Lees een zin twee keer: één keer vlak, één keer mooi. Wat hoor je?', 'Neem het voorlezen op en luister samen.'] },
  'G2-660': { fn: kopjes, short: 'kopjes helpen', aim: 'Het kind gebruikt kopjes en plaatjes om iets in een tekst terug te vinden.', hint: ['Lees eerst alleen de kopjes voor.', 'Laat het kind eerst het kopje aanwijzen, dan pas lezen.', 'Laat het kind bij een ander stuk uit een boek een kopje bedenken.'] },
  'G2-923': { fn: moeilijk, short: 'een moeilijk woord', aim: 'Het kind ontdekt de betekenis van een woord met de zin, het plaatje of de stukjes van het woord.', hint: ['Lees altijd eerst de hele zin.', 'Vraag: welk stukje van het woord ken je al?', 'Hang een lijst op met nieuwe woorden van de week.'] },
  'G2-925': { fn: bron, short: 'waar zoek je iets op', aim: 'Het kind kiest waar het een antwoord kan vinden en zoekt het daar op.', hint: ['Leg een echt weetjesboek en een poster ernaast.', 'Vraag: is dit iets van vandaag of iets wat altijd klopt?', 'Laat twee kinderen dezelfde vraag op twee plekken opzoeken.'] },
  'G2-741': { fn: plan, short: 'een stappenplan schrijven', aim: 'Het kind schrijft een stappenplan met een titel, de spullen en de stappen in volgorde.', hint: ['Laat het kind eerst vertellen en voordoen.', 'Laat het kind elke stap met een werkwoord beginnen: knip, plak, leg.', 'Laat een ander kind het plan echt uitvoeren.'] },
  'G2-662': { fn: spiek, short: 'vertellen met spiekkaartjes', aim: 'Het kind schrijft steekwoorden op en vertelt daarmee over een dier.', hint: ['Laat het kind elk woord aanwijzen en er een zin bij zeggen.', 'Vraag: welke woorden heb je echt nodig?', 'Laat het kind één keer oefenen voor een klein groepje.'] },
  'G2-651': { fn: groep, short: 'verzamelwoorden', aim: 'Het kind groepeert woorden en geeft de groep een naam.', hint: ['Leg echte dingen op tafel en laat ze sorteren.', 'Laat het kind de zin zeggen: een hamer is gereedschap.', 'Speel het spel ook mondeling, met één woord dat er niet bij hoort.'] },
  'G2-652': { fn: twee, short: 'één woord, twee betekenissen', aim: 'Het kind herkent woorden met twee betekenissen en laat in een zin zien welke bedoeld is.', hint: ['Speel de twee betekenissen uit.', 'Lees eerst de ene zin met elk woord, dan de andere.', 'Verzamel de hele week woorden met twee betekenissen.'] },
  'G2-663': { fn: bieb, short: 'in de bibliotheek', aim: 'Het kind weet welke soorten boeken er zijn en vindt de goede kast.', hint: ['Maak met de eigen klassenbieb ook bordjes.', 'Laat het kind bij elke vraag eerst zeggen wat voor boek het is.', 'Laat het kind in de bieb zelf iets vragen aan de balie.'] },
  'G2-664': { fn: boek, short: 'over mijn boek', aim: 'Het kind vindt titel, schrijver en tekenaar op een boek en noemt de hoofdpersoon.', hint: ['Bekijk eerst samen het boek dat u voorleest.', 'Vraag: over wie gaat het boek het meest?', 'Hang de kaarten op als leestips.'] },
  'G2-665': { fn: logboek, short: 'mijn leeslogboek', aim: 'Het kind houdt bij wat het leest en wat het ervan vindt.', hint: ['Vul één keer samen een logboek in over het voorleesboek.', 'Een zin over één gebeurtenis is genoeg.', 'Laat het kind na een week terugkijken in het logboek.'] },
  'G2-666': { fn: sprookje, short: 'zo herken je een sprookje', aim: 'Het kind herkent wat vaak in een sprookje voorkomt.', hint: ['Lees het sprookje eerst voor.', 'Laat het kind in de tekst aanwijzen waaraan het dat ziet.', 'Laat een kind thuis naar een sprookje vragen en het in de klas vertellen.'] },
  'G2-889': { fn: roodkapje, short: 'twee keer Roodkapje', aim: 'Het kind vergelijkt twee versies van een sprookje en zegt wat hetzelfde is en wat anders is.', hint: ['Lees het eerste verhaal, vertel het na, en lees dan pas het tweede.', 'Leg twee hoepels neer die elkaar raken: in het midden komt wat in allebei staat.', 'Laat het kind een derde Roodkapje bedenken.'] },
  'G2-668': { fn: mening, short: 'mijn mening over een verhaal', aim: 'Het kind geeft een mening over een verhaal en zegt waarom.', hint: ['Vraag door: waarom vind je dat?', 'Laat twee kinderen met een andere mening naar elkaar luisteren.', 'Hang de meningen naast elkaar op.'] },
  'G2-412': { fn: karakter, short: 'uiterlijk en karakter', aim: 'Het kind houdt uiterlijk en karakter uit elkaar en zoekt het bewijs in de tekst.', hint: ['Vraag: kun je dit op een foto zien?', 'Laat het kind de zin in de tekst eerst aanwijzen.', 'Laat de klas raden wie er beschreven wordt.'] },
  'G2-714': { fn: regels2, short: 'zoekvragen en denkvragen', aim: 'Het kind vindt antwoorden in de tekst en bedenkt antwoorden met een aanwijzing uit de tekst.', hint: ['Zeg bij een zoekvraag: leg je vinger op het antwoord.', 'Vraag bij een denkvraag: hoe weet je dat?', 'Laat de kinderen hun eigen vragen ruilen.'] },
  'G2-715': { fn: kern, short: 'het belangrijkste vertellen', aim: 'Het kind vertelt een verhaal kort na: wie, waar, wat en hoe het afloopt.', hint: ['Vertel op de vingers: wie, waar, wat, slot.', 'Laat het kind het verhaal eerst mondeling in drie zinnen vertellen.', 'Streep samen woorden weg die gemist kunnen worden.'] },
  'G2-669': { fn: planverhaal, short: 'schrijven over wat je hebt meegemaakt', aim: 'Het kind maakt een plan met begin, midden en slot en schrijft daarmee een eigen verhaal.', hint: ['Laat het kind eerst drie plaatjes tekenen.', 'Vraag: wat gebeurde er toen? En hoe liep het af?', 'Laat het kind het verhaal na een dag nog een keer lezen en één ding veranderen.'] },
  'G2-888': { fn: beginslot, short: 'begin en slot van een verhaal', aim: 'Het kind kiest een begin en een slot die bij het verhaal passen en schrijft zelf een slot.', hint: ['Lees elk begin samen met het midden voor.', 'Vraag bij elk slot: kan dit nog, na het midden?', 'Vergelijk de sloten van drie kinderen.'] },
  'G2-670': { fn: klad, short: 'een tekst beter maken', aim: 'Het kind leest een tekst hardop, hoort wat beter kan en verandert het.', hint: ['Lees de tekst zelf voor en leg nadruk op elk “en toen”.', 'Laat het kind bij elk woord een vinger leggen: dan valt het vergeten woord op.', 'Kies bij de eigen tekst één ding om te verbeteren.'] },
  'G2-672': { fn: uitnodiging, short: 'een uitnodiging', aim: 'Het kind schrijft een uitnodiging waarin wat, wanneer, hoe laat, waar en van wie staat.', hint: ['Hang de vijf vragen op het bord.', 'Laat het kind het plan eerst aan een maatje vertellen.', 'Schrijf de uitnodiging over op een mooie kaart.'] },
  'G2-673': { fn: brief, short: 'een brief', aim: 'Het kind kent de delen van een brief, schrijft een brief en zet het adres op de envelop.', hint: ['Bekijk samen een echte brief.', 'Laat het kind eerst zeggen aan wie het schrijft en waarom.', 'Doe een brief echt op de post, bijvoorbeeld aan een andere groep.'] },
};
const build = (id, args, ctx) => K.buildPage(id.toLowerCase().replace('-', ''), PAGES[id], args, ctx);
module.exports = { PAGES, build };
