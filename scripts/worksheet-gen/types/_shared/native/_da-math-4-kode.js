/**
 * _da-math-4-kode.js: thinking, 1. klasse (batch da-math-4, 2026-12-29): hemmelig talkode G1-540 · din egen kode G1-542
 * The Danish alphabet has 29 letters: æ is 27, ø is 28, å is 29. Pictures: the words of the Danish 1. klasse pages.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), { fbox, sted } = require('./_da-math-4-tal.js');
const B = require('../../../data/literacy/da-lit-1-billeder.js');
const { T, part, lab, card, cols, col, row, text, mid, box, eq, choice, lines, nimi, ri, pick, shuffle, many, deal, kopio, spot, seat, note, page, pic, fact } = K;
const ALF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ'.split(''), nr = (c) => ALF.indexOf(c) + 1;
/** the words that may stand with a picture: every letter once in the bank, the picture says one word only */
const W3 = 'sol mus kat hus bil bus hat kam sok sko fly båd gås får lås bål ræv øre øje frø dør knæ bog and hue ged haj ost'.split(' ');
const W4 = 'hest fisk bold måne løve næse abe æble brød pære høne skål stol seng gris hund hånd vase kage hane rose fugl hval blad myre krone bjørn æsel tiger robot lampe banan kanin'.split(' ').filter((w) => !B[w].x && w.length > 3);
const kan = (w) => { if (!B[w] || B[w].x || /^(art|d):/.test(B[w].p)) throw new Error('da-math-4: no library picture for ' + w); return w; };
[...W3, ...W4].forEach(kan);
const billede = (w, s = 58) => pic(B[w].p, s).replace('<img ', `<img data-dn-ord="${w}" `);
/** the key of the code: letter over number; boxes where number is null */
const nogle = (L, o = {}) => `<div data-dn-box data-dn-nogle style="display:grid;grid-template-columns:repeat(${o.n || 15},${o.w || 44}px);width:${(o.n || 15) * (o.w || 44) + 2}px;margin:0 auto;row-gap:${o.gap || 7}px;flex-shrink:0">${L.map(([c, n, show]) => { page().printed.push(c); if (show) page().printed.push(String(n)); return `<span data-dn-celle="${c}" style="box-sizing:border-box;display:flex;flex-direction:column;align-items:center;border:1.6px solid ${T.ink};margin-right:-1.6px;background:#FFFFFF"><b style="display:block;width:100%;text-align:center;background:${T.tealSoft};font-size:21px;line-height:27px;font-weight:800">${c}</b><span style="display:flex;align-items:center;justify-content:center;height:${o.h || 30}px;font-weight:700;font-size:18px">${show ? n : n === null ? box(null, { w: (o.w || 44) - 8, h: (o.h || 30) - 6 }) : fbox(String(n), { mangler: c }, { w: (o.w || 44) - 6, h: (o.h || 30) - 4, nokey: 1 })}</span></span>`; }).join('')}</div>`;
const HELE = () => mid(nogle(ALF.map((c, i) => [c, i + 1, 1])));
const span = (s, w, fs = 19) => { page().printed.push(String(s)); return `<span style="display:block;width:${w}px;text-align:center;font-weight:700;font-size:${fs}px;line-height:24px;white-space:nowrap">${K.esc(String(s))}</span>`; };
/** a word in code: a box for every letter, its number under it; how(n) = what is printed for number n, f = the fact of it */
const kodet = (w, o = {}) => { const W = w.toUpperCase(), bw = o.w || 38; if (!o.nokey) note(W); return `<div data-dn-kodet style="display:flex;gap:${o.gap || 5}px;flex-shrink:0">${W.split('').map((c) => (c === ' ' ? '<span style="width:14px"></span>' : `<span style="display:flex;flex-direction:column;align-items:center;gap:2px">${fbox(c, { bogstav: (o.f || ((n) => [n]))(o.nr ? o.nr[c] : nr(c)) }, { w: 34, h: 36, nokey: 1 })}${span((o.how || String)(o.nr ? o.nr[c] : nr(c)), bw)}</span>`)).join('')}</div>`; };
/** a word to write in code: the letters printed, a box under each */
const tilkode = (w, num) => { const W = w.toUpperCase(); note(`${W}: ${W.split('').map(num).join(' ')}`); return `<div data-dn-tilkode style="display:flex;gap:6px;flex-shrink:0">${W.split('').map((c) => `<span style="display:flex;flex-direction:column;align-items:center;gap:2px">${span(c, 40, 22)}${fbox(String(num(c)), { tal: c }, { w: 40, h: 34, nokey: 1 })}</span>`).join('')}</div>`; };
/** the child's own word: a line for every letter, a box for its number */
const eget = (n, w = 44) => `<div style="display:flex;gap:7px;align-items:flex-end"><span style="display:flex;flex-direction:column;gap:8px;font-weight:700;font-size:16px;line-height:34px;width:52px"><span>ord</span><span>tal</span></span>${Array.from({ length: n }, () => `<span style="display:flex;flex-direction:column;align-items:center;gap:8px"><span style="width:${w}px;height:32px;border-bottom:2.4px solid ${T.ink}"></span>${box(null, { w, h: 34 })}</span>`).join('')}</div>`;

/* ------------------------------------------------------------------ G1-540 */
const BESKED = ['KOM OG LEG', 'DU ER SØD', 'VI SES I DAG', 'SE EN ABE', 'JEG ER GLAD', 'GÅ TIL DØREN', 'DET ER SJOVT', 'HER ER EN Ø', 'KOM NU UD', 'TAG EN KAGE'];
const NYKODE = [['STOL', 'SOL', 'OST'], ['MAND', 'AND', 'DAM'], ['BORD', 'BRO', 'ORD'], ['SKOLE', 'SKO', 'SOL'], ['BLAD', 'BAD', 'DAL']];
/** n as a small sum or difference for 1. klasse */
const styk = (n) => { if (n > 20) return `20 + ${n - 20}`; if (n < 9 && page().rng.int(0, 1)) { const b = ri(1, 9 - Math.min(8, n) || 1); return `${n + b} − ${b}`; } if (n === 1) return '3 − 2'; const a = n > 11 ? 10 : ri(1, n - 1); return n > 10 && n - 10 < 10 && page().rng.int(0, 1) ? `10 + ${n - 10}` : `${a} + ${n - a}`; };
const kode = {
  mode: 'kode', title: 'Hemmelig talkode: tal bliver til bogstaver',
  how: {
    1: 'Find det første tal i kodenøglen sammen, og sig bogstavet højt. Lad barnet sætte lydene sammen til et ord, når alle bogstaverne er skrevet. Peg på æ, ø og å til sidst i alfabetet: 27, 28 og 29.',
    2: 'Barnet skriver bogstaverne et for et og læser ordet til sidst. I opgaven med billederne går det den anden vej: fra bogstav til tal. Lad gerne to børn læse beskeden sammen.',
    3: 'Regn stykket først, og find så bogstavet. I opgaven, hvor koden er lavet om, skriver barnet det rigtige tal ved siden af. Koden i opgave 3 er en helt ny kode. Der skal man ikke bruge nøglen øverst.',
  },
  know: 'I denne kode er A nummer 1, B nummer 2 og så videre gennem hele alfabetet. Det danske alfabet har 29 bogstaver, så Æ er 27, Ø er 28 og Å er 29. En kode virker kun, når begge har den samme nøgle.',
  fn(level) {
    if (level === 1) {
      const N = W3.filter((w) => /[æøå]/.test(w)), M = W3.filter((w) => !/[æøå]/.test(w)), a = shuffle([...deal(M, 2, 'm'), ...deal(N, 2, 'n')]), left = W3.filter((w) => !a.includes(w)), Q = many(2, () => { const L = shuffle(left).slice(0, 3); return new Set(L.map((w) => w[0])).size === 3 ? L : null; }, (L) => L.map((w) => 'q' + w)), e = shuffle(left.filter((w) => !Q.flat().includes(w))).slice(0, 2);
      const p1 = part('Hvert tal er et bogstav. Skriv ordene.', () => col([HELE(), cols(a.map((w, i) => card([lab(i), kodet(w)], { h: 78, st: 'padding:7px 9px' })), 2, 7)], 9));
      const p2 = part('Læs ordet. Sæt ring om det billede, der passer.', () => cols(Q.map((L, i) => { const w = L[0]; return card(col([row([lab(i), kodet(w, { nokey: 1 })], 10), choice(seat(w, L.slice(1), sted(i, 'pic')), w, { gap: 9, w: 88, pic: (x) => billede(x, 60), fact: { billede: 1 }, key: w.toUpperCase() })], 9), { h: 142, st: 'padding:7px 12px' }); }), 2));
      const p3 = part('Skriv ordet i koden.', () => cols(e.map((w, i) => card([lab(i), billede(w, 58), tilkode(w, nr)], { h: 86, st: 'padding:8px 12px;gap:14px' })), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const N = W4.filter((w) => /[æøå]/.test(w)), M = W4.filter((w) => !/[æøå]/.test(w)), a = shuffle([...deal(M, 4, 'm'), ...deal(N, 2, 'n')]), e = deal(W4.filter((w) => w.length < 5 && !a.includes(w)), 2, 'e' + page().v);
      const p1 = part('Hvert tal er et bogstav. Skriv ordene.', () => col([HELE(), cols(a.map((w, i) => card([lab(i), kodet(w)], { h: 78, st: 'padding:7px 9px' })), 2, 7)], 9));
      const p2 = part('Skriv ordet i koden.', () => cols(e.map((w, i) => card([lab(i), billede(w, 58), tilkode(w, nr)], { h: 86, st: 'padding:8px 9px' })), 2));
      const p3 = part('Der er kommet en hemmelig besked. Hvad står der?', () => card(mid(kodet(deal(BESKED, 1, 'besked')[0], { w: 40, gap: 6 }), 'width:100%'), { h: 80 }));
      return { html: [p1, p2, p3] };
    }
    const [b, x, y] = kopio(NYKODE), A = shuffle([...deal(W3.filter((w) => !/[æøå]/.test(w) && ![x, y].includes(w.toUpperCase())), 1, 'r3'), ...deal(W4.filter((w) => w.length === 4 && /[æøå]/.test(w)), 1, 'r4')]);
    const p1 = part('Regn først. Find så bogstavet i nøglen.', () => col([HELE(), cols(A.map((w, i) => { const S = {}; return card([lab(i), kodet(w, { w: 70, gap: 7, how: (n) => (S[n] = S[n] || styk(n)), f: (n) => [n, 'styk'] })], { h: 80, st: 'padding:7px 8px;gap:4px' }); }), 2, 7).replace('repeat(2,minmax(0,1fr))', A[0].length < A[1].length ? '276px minmax(0,1fr)' : 'minmax(0,1fr) 276px')], 9));
    const [d, s] = kopio([[1, 'Nu er hvert tal 1 for stort. Træk 1 fra, før du finder bogstavet.'], [2, 'Nu er hvert tal 2 for stort. Træk 2 fra, før du finder bogstavet.'], [-1, 'Nu er hvert tal 1 for lille. Læg 1 til, før du finder bogstavet.'], [3, 'Nu er hvert tal 3 for stort. Træk 3 fra, før du finder bogstavet.'], [-2, 'Nu er hvert tal 2 for lille. Læg 2 til, før du finder bogstavet.']]);
    const FL = deal(W4.filter((w) => w.length === 4 && !A.includes(w) && ![b, x, y].includes(w.toUpperCase()) && w.toUpperCase().split('').every((c) => nr(c) + d > 0)), 2, 'flyt'), p2 = part(s, () => cols(FL.map((w, i) => card([lab(i), kodet(w, { w: 44, how: (n) => String(n + d), f: (n) => [n + d, -d] })], { h: 80, st: 'padding:7px 9px' })), 2));
    const num = {}; b.split('').forEach((c, i) => { num[c] = i + 1; });
    const p3 = part(`Her er en ny kode: ${b} skrives ${b.split('').map((c) => num[c]).join('\u00a0')}. Læs ordene.`, () => cols([x, y].map((w, i) => card([lab(i), kodet(w, { nr: num, w: 40, f: (n) => [n, 'ny', b] })], { h: 80, st: 'padding:7px 9px' })), 2));
    const O = kopio([['Hvad hedder du? Skriv dit navn med tal fra nøglen øverst.', 'barnets eget navn'], ['Skriv et dyr med tal fra nøglen øverst. Lad en ven læse det.', 'for eksempel: KO: 11 15'], ['Skriv noget, man kan spise, med tal fra nøglen øverst.', 'for eksempel: OST: 15 19 20'], ['Skriv noget, der er i klassen, med tal fra nøglen øverst.', 'for eksempel: BOG: 2 15 7'], ['Skriv en farve med tal fra nøglen øverst. Lad en ven læse den.', 'for eksempel: RØD: 18 28 4']]);
    const p4 = part(O[0], () => { note(O[1]); return mid(eget(10, 44)); });
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G1-542 */
const EGET = [['Skriv et dyr i koden. Lad en ven læse det.', 'KO'], ['Skriv en ting fra klassen i koden. Lad en ven læse den.', 'BOG'], ['Skriv dit navn i koden. Lad en ven læse det.', 'IDA'], ['Skriv noget, man kan spise, i koden. Lad en ven læse det.', 'OST'], ['Skriv en farve i koden. Lad en ven læse den.', 'BLÅ']];
/** ten letters, and words that need no others */
const BANK = [['ABEGILNOST', ['sol', 'bil', 'is', 'tog', 'ost', 'bog', 'stol', 'seng', 'abe']], ['AEGHKLNRST', ['kat', 'hest', 'hat', 'hane', 'seng', 'saks', 'kage']], ['BDEHLNORSU', ['hus', 'bus', 'hund', 'bord', 'sol', 'rose', 'ur', 'hue']], ['ABDEFKLNOR', ['bold', 'and', 'flag', 'blad', 'krone', 'ko', 'abe']], ['EFGIKLNRST', ['fisk', 'gris', 'bil', 'is', 'seng', 'ring', 'ske']]].map(([l, w]) => [l, w.filter((x) => B[x] && !B[x].x && !/^(art|d):/.test(B[x].p) && x.toUpperCase().split('').every((c) => l.includes(c)))]);
const TVE = [['HAT', 'KAT'], ['HUS', 'MUS'], ['HUND', 'MUND'], ['FEST', 'HEST'], ['SAND', 'TAND']];
const egen = {
  mode: 'egen', title: 'Lav din egen hemmelige kode',
  how: {
    1: 'Tæl videre fra tal til tal, og skriv de tal, der mangler i nøglen. Skriv så ordene med tal. Til sidst skriver barnet sit eget hemmelige ord. Byt så med en ven, der har den samme nøgle.',
    2: 'Læg mærke til, hvor meget tallene vokser fra bogstav til bogstav. Når nøglen er færdig, skriver barnet ordene i koden og finder selv på ord af de ti bogstaver. To børn kan bytte og læse hinandens ord.',
    3: 'Barnet vælger selv tallene. Spørg: Kan en ven læse din kode, hvis to bogstaver har det samme tal? Klip nøglen ud, og giv den til den, der skal læse beskeden.',
  },
  know: 'En kode har en nøgle, der viser, hvilket tal hvert bogstav får. Hvert bogstav skal have sit eget tal, ellers kan man ikke være sikker på, hvad der står. Den, der skal læse beskeden, skal have den samme nøgle.',
  fn(level, v) {
    if (level === 1) {
      const s = kopio([5, 3, 10, 2, 8]), num = (c) => nr(c) + s - 1, gone = many(8, () => ri(2, 27), (i) => ['i' + i]).sort((a, b) => a - b);
      const p1 = part('Skriv de tal, der mangler i nøglen.', () => { note(gone.map((i) => `${ALF[i]}: ${num(ALF[i])}`).join(', ')); return mid(nogle(ALF.map((c, i) => [c, num(c), !gone.includes(i)]), { h: 36, gap: 9 })); });
      const e = shuffle([...deal(W3.filter((w) => !/[æøå]/.test(w)), 2, 'm1'), ...deal(W3.filter((w) => /[æøå]/.test(w)), 2, 'n1')]);
      const p2 = part('Skriv ordene med tal fra nøglen.', () => cols(e.map((w, i) => card([lab(i), billede(w, 66), tilkode(w, num)], { h: 98, st: 'padding:8px 12px;gap:14px' })), 2));
      const E = kopio(EGET), p3 = part(E[0], () => { note(`for eksempel: ${E[1]}: ${E[1].split('').map(num).join(' ')}`); return card(mid(eget(9, 48), 'width:100%'), { h: 104 }); });
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const [L, words] = kopio(BANK), [a, d] = kopio([[2, 2], [5, 5], [10, 10], [1, 2], [3, 3]]), num = (c) => a + L.indexOf(c) * d, WS = shuffle(words), e = WS.filter((w) => w.length < 5).slice(0, 4), r2 = WS.filter((w) => !e.includes(w)).slice(0, 2), show = [0, 1, 2, ri(4, 5)];
      const p1 = part('Find reglen, og gør nøglen færdig.', () => { note(L.split('').filter((_, i) => !show.includes(i)).map((c) => `${c}: ${num(c)}`).join(', ')); return mid(nogle(L.split('').map((c, i) => [c, num(c), show.includes(i)]), { n: 10, w: 64, h: 42 })); });
      const p2 = part('Skriv ordene i koden.', () => cols(e.map((w, i) => card([lab(i), billede(w, 66), tilkode(w, num)], { h: 98, st: 'padding:8px 9px;gap:9px' })), 2));
      const O = kopio(['Lav to nye ord af bogstaverne i nøglen. Skriv dem i koden.', 'Lav et kort og et langt ord af bogstaverne i nøglen. Skriv dem i koden.', 'Lav to ord, der begynder med det samme bogstav. Brug nøglen.', 'Lav to ord med tre bogstaver. Brug nøglen.', 'Lav to ord, der ender på det samme bogstav. Brug nøglen.']);
      const E = [['LAG', 'NET'], ['EN', 'STANG'], ['HUN', 'HER'], ['LOD', 'FAR'], ['FIN', 'REN']][(v - 1) % 5];
      const p4 = part('Hvad står der? Skriv ordene.', () => cols(r2.map((w, i) => card([lab(i), kodet(w, { nr: Object.fromEntries(L.split('').map((c) => [c, num(c)])), f: (n) => [n, 'her'] })], { h: 78, st: 'padding:7px 9px' })), 2));
      const p3 = part(O, () => { note(`for eksempel: ${E.map((w) => `${w}: ${w.split('').map(num).join(' ')}`).join(' og ')}`); return cols([0, 1].map(() => card(mid(eget(5, 42), 'width:100%'), { h: 92 })), 2); });
      return { html: [p1, p2, p4, p3] };
    }
    const L = kopio(['AEGILMNORSTV', 'ADEHKLNORSTU', 'ABEFIKLNORST', 'ADEGHILNRSUÅ', 'AEFGKLMNRTÆØ']), p1 = part('Lav din egen nøgle. Skriv et tal under hvert bogstav. Hvert tal må kun bruges en gang.', () => mid(nogle(L.split('').map((c) => [c, null, 0]), { n: 12, w: 54, h: 46 })));
    const ordet = ['MOR', 'KAT', 'FISK', 'GRIS', 'GRØN'][(v - 1) % 5];
    const p2 = part(`Skriv ordet ${ordet} i din kode. Skriv så et ord, du selv vælger.`, () => { note(`barnets egen kode: ${ordet} skal have ${ordet.length} forskellige tal`); return cols([card(row([`<div style="display:flex;gap:6px">${ordet.split('').map((c) => `<span style="display:flex;flex-direction:column;align-items:center;gap:2px">${span(c, 44, 22)}${box(null, { w: 44, h: 36 })}</span>`).join('')}</div>`], 0), { h: 98, st: 'justify-content:center' }), card(mid(eget(5, 42), 'width:100%'), { h: 98 })], 2); });
    const [p, q] = kopio(TVE), rest = p.slice(1).split(''), t = many(rest.length + 1, () => ri(1, 9), (x) => 't' + x), M = shuffle([[p[0], t[0]], [q[0], t[0]], ...rest.map((c, i) => [c, t[i + 1]])]).sort((a, b) => a[0].localeCompare(b[0], 'da')), n = nimi(0);
    const nums = [t[0], ...t.slice(1)];
    const p3 = part(`${n.n} har lavet denne kode og skriver ${nums.join(' ')}. Det kan være to ord. Hvilke?`, () => col([nogle(M.map(([c, x]) => [c, x, 1]), { n: M.length, w: 64, h: 34 }), cols([p, q].map((w, i) => { note(w); return card(mid(`<div style="display:flex;gap:6px">${w.split('').map((c, k) => fbox(c, { tve: [i, k, nums] }, { w: 46, h: 40, nokey: 1 })).join('')}</div>`, 'width:100%'), { h: 60 }); }), 2)], 10));
    const [f1, f2] = kopio([['Hvorfor er det et problem?', `for eksempel: ${p[0]} og ${q[0]} har det samme tal, så man ved ikke, hvilket ord der er det rigtige`], [`Hvad skal ${n.n} lave om i koden?`, `for eksempel: Et af bogstaverne ${p[0]} og ${q[0]} skal have et andet tal`], ['Hvad er galt med nøglen?', `for eksempel: ${p[0]} og ${q[0]} har fået det samme tal`], [`Hvad vil du sige til ${n.n}, så koden bliver bedre?`, `for eksempel: Giv ${p[0]} og ${q[0]} hver sit tal`], ['Hvordan kan man se på nøglen, at koden ikke virker?', `for eksempel: Det samme tal står under både ${p[0]} og ${q[0]}`]]);
    const p4 = part(f1, () => lines(2, '', f2));
    return { html: [p1, p2, p3, p4] };
  },
};

module.exports = { PAGES: { 'G1-540': kode, 'G1-542': egen }, ALF, W3, W4, TVE, BANK, NYKODE, BESKED };
