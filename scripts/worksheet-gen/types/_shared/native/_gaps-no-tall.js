/**
 * _gaps-no-tall.js: 1. trinn, matematikk: tall, mengder og telling i lek, natur, kunst, musikk og eventyr (batch gaps-nl-no, 2026-12-23;
 * LK20 KM13229). Læreren leser arket høyt; elevene teller og skriver tall.
 *   K-168  nivå 1 tell på tegningen · nivå 2 eventyr og rytmer · nivå 3 samme tall to steder, egen rytme, egen tegning
 */
'use strict';
const K = require('./_gaps-nl-no-kit.js');
const { T, C, W, part, lab, card, cols, col, row, text, eq, svg, tx, ri, many, deal, note } = K;
const src = (p) => require('../lit-de-3c-kit.js').src(p);
const P2 = (r, a) => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)].map((x) => Math.round(x * 10) / 10);
const S = (w) => `stroke="${T.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const spin = (n, f, a0 = -90) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${Math.round((a0 + (i * 360) / n) * 10) / 10})">${f(i)}</g>`).join('');

/** a fiddle: two bouts with a waist, f-holes, chin rest, four strings */
const FELE = `<path d="M106,46 C94,26 74,28 69,43 C65,51 56,51 52,41 C44,16 4,24 4,64 C4,104 44,112 52,87 C56,77 65,77 69,85 C74,100 94,102 106,82 Z" fill="${C.codeOrange}" ${S(3)}/><path d="M6,82 C10,100 26,106 38,100 C34,88 20,82 6,82 Z" fill="${T.ink}"/><path d="M36,42 c6,-7 9,2 12,2 c4,1 7,-1 8,3 M36,86 c6,7 9,-2 12,-2 c4,-1 7,1 8,-3" fill="none" ${S(2.6)}/><rect x="96" y="50" width="62" height="28" rx="3" fill="${C.codeBrown}" ${S(2)}/><rect x="44" y="50" width="6" height="28" rx="2" fill="${T.ink}"/>${[0, 1, 2, 3].map((i) => `<path d="M16,${54.5 + i * 6.3} H158" stroke="#FFFFFF" stroke-width="2.4"/>`).join('')}`;
/** n places at the same distance along the cord of beads */
const snor = (n) => { const at = (t) => [(1 - t) ** 2 * 12 + 2 * t * (1 - t) * 80 + t * t * 148, (1 - t) ** 2 * 22 + 2 * t * (1 - t) * 190 + t * t * 22]; const L = [0]; for (let i = 1; i <= 400; i++) { const [a, b] = [at((i - 1) / 400), at(i / 400)]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return Array.from({ length: n }, (_, i) => at(L.findIndex((l) => l >= (L[400] * (i + 1)) / (n + 1)) / 400)); };
/* every drawing: 160 × 130, middle at (80, 65); what is counted never overlaps */
const D = {
  klover: (n) => `<path d="M80,68 Q84,100 74,124" fill="none" stroke="${C.codeGreen}" stroke-width="5" stroke-linecap="round"/><g transform="translate(80,58)">${spin(n, () => `<path d="M3,0 C12,-24 34,-26 38,-10 Q42,-2 34,0 Q42,2 38,10 C34,26 12,24 3,0 Z" fill="${C.codeGreen}" ${S(2)}/><path d="M9,0 H26" stroke="#FFFFFF" stroke-width="2"/>`)}</g>`,
  edderkopp: () => `<ellipse cx="80" cy="36" rx="25" ry="30" fill="${C.codeBrown}" ${S(2.5)}/>${[-1, 1].map((s) => [[12, 74, 34, 46, 60, 22], [17, 80, 44, 62, 72, 58], [17, 88, 44, 90, 70, 100], [12, 95, 28, 108, 44, 125]].map(([a, b, c, d, e, f]) => `<path d="M${80 + s * a},${b} Q${80 + s * c},${d} ${80 + s * e},${f}" fill="none" ${S(4)}/>`).join('')).join('')}<circle cx="80" cy="84" r="19" fill="${C.codeBrown}" ${S(2.5)}/><circle cx="73" cy="91" r="3" fill="#FFFFFF"/><circle cx="87" cy="91" r="3" fill="#FFFFFF"/>`,   // the legs stand on the front part
  snofnugg: () => `<g transform="translate(80,65)">${spin(6, () => `<path d="M0,0 H54 M26,0 l12,-12 M26,0 l12,12 M40,0 l9,-9 M40,0 l9,9" fill="none" stroke="${C.codeBlue}" stroke-width="4.5" stroke-linecap="round"/>`)}</g>`,
  sjostjerne: () => `<path d="M${Array.from({ length: 10 }, (_, i) => { const [x, y] = P2(i % 2 ? 24 : 58, -90 + i * 36); return `${80 + x},${68 + y}`; }).join(' L')} Z" fill="${C.codeOrange}" ${S(3)}/>${Array.from({ length: 5 }, (_, i) => { const [x, y] = P2(26, -90 + i * 72); return `<circle cx="${80 + x}" cy="${68 + y}" r="3" fill="${T.coralSoft}"/>`; }).join('')}`,
  marihone: (n) => { const L = [[-20, -22], [20, -22], [-28, 0], [28, 0], [-16, 21], [16, 21]], q = n === 7 ? [[0, -20], ...L] : n === 2 ? [[-22, 0], [22, 0]] : L; return `${[-1, 1].map((s) => [-24, 0, 24].map((y) => `<path d="M${80 + s * 42},${72 + y} l${s * 17},${y / 3 + 3}" ${S(4)}/>`).join('')).join('')}<circle cx="80" cy="25" r="17" fill="${T.ink}"/><path d="M72,12 l-7,-9 M88,12 l7,-9" ${S(2.5)}/><ellipse cx="80" cy="74" rx="47" ry="48" fill="${C.codeRed}" ${S(3)}/><path d="M80,${n === 7 ? 64 : 27} V122" ${S(3)}/>${q.map(([x, y]) => `<circle cx="${80 + x}" cy="${74 + y}" r="8" fill="${T.ink}"/>`).join('')}`; },
  terninger: (n) => { const [a, b] = n, pip = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }; return [[a, 43, -7], [b, 117, 6]].map(([k, x, r]) => `<g transform="translate(${x},65) rotate(${r})"><rect x="-32" y="-32" width="64" height="64" rx="11" fill="#FFFFFF" ${S(3)}/>${pip[k].map(([u, v]) => `<circle cx="${u * 17}" cy="${v * 17}" r="6" fill="${T.ink}"/>`).join('')}</g>`).join(''); },
  paradis: (n) => { const R = { 7: [1, 1, 2, 1, 2], 8: [1, 2, 1, 2, 2], 9: [1, 2, 1, 2, 1, 2], 10: [1, 1, 2, 1, 2, 1, 2] }[n], k = Math.min(29, Math.floor(152 / R.length)), w = R.length * k; return R.map((m, i) => Array.from({ length: m }, (_, j) => `<rect x="${80 - w / 2 + i * k}" y="${65 - (m * k) / 2 + j * k}" width="${k}" height="${k}" fill="${i % 2 ? T.coralSoft : T.tealSoft}" ${S(2.4)}/>`).join('')).join(''); },
  /** the three houses of the tale: straw, sticks, bricks; two windows each */
  hus: (n, k = 0) => `<path d="M14,62 L80,12 L146,62 Z" fill="${[C.codeOrange, C.codeBrown, C.codeRed][k]}" ${S(5)}/><rect x="26" y="62" width="108" height="62" fill="${[T.cream, T.coralSoft, T.tealSoft][k]}" ${S(5)}/><rect x="67" y="84" width="26" height="40" fill="${C.codeBrown}" ${S(4)}/>${[34, 102].slice(0, n).map((x) => `<rect class="vindu" x="${x}" y="76" width="24" height="24" fill="#FFFFFF" ${S(4)}/>`).join('')}`,
  kuler: (n) => { const at = n === 4 ? [[-20, -16], [20, -18], [-18, 20], [22, 18]] : [[-28, -22], [2, -30], [30, -16], [-36, 8], [-6, -4], [22, 10], [-20, 30], [8, 32], [38, 30]].slice(0, n), c = [C.codeRed, C.codeBlue, C.codeYellow, C.codeGreen, C.codePurple]; return `<ellipse cx="80" cy="66" rx="66" ry="56" fill="${T.cream}" stroke="${T.inkSoft}" stroke-width="3" stroke-dasharray="7 6"/>${at.map(([x, y], i) => `<circle cx="${78 + x}" cy="${66 + y}" r="11" fill="${c[i % 5]}" ${S(2.2)}/><circle cx="${74 + x}" cy="${62 + y}" r="3" fill="#FFFFFF"/>`).join('')}`; },
  strenger: (n) => { if (n === 4) return FELE; const g = 9, y0 = 62 - ((n - 1) * g) / 2; return `<path d="M96,14 C70,8 58,30 40,30 C10,30 4,48 4,62 C4,76 10,94 40,94 C58,94 70,116 96,110 C112,106 112,84 112,62 C112,40 112,18 96,14 Z" fill="${C.codeOrange}" ${S(3)}/><rect x="106" y="${y0 - 6}" width="52" height="${(n - 1) * g + 12}" fill="${C.codeBrown}" ${S(2)}/>${n === 6 ? `<circle cx="78" cy="62" r="19" fill="${T.ink}"/>` : `<path d="M62,30 q-7,8 0,16 M62,78 q-7,8 0,16" fill="none" ${S(3)}/>`}<rect x="26" y="${y0 - 7}" width="7" height="${(n - 1) * g + 14}" rx="2" fill="${T.ink}"/>${Array.from({ length: n }, (_, i) => `<path d="M30,${y0 + i * g} H158" stroke="#FFFFFF" stroke-width="2.6"/>`).join('')}`; },
  xylofon: (n) => { const w = 148 / n, c = [C.codeRed, C.codeOrange, C.codeYellow, C.codeGreen, C.codeBlue, C.codePurple]; return `<path d="M4,38 L156,52 M4,96 L156,82" ${S(6)}/>${Array.from({ length: n }, (_, i) => { const h = 100 - i * 6; return `<rect x="${Math.round((6 + i * w) * 10) / 10}" y="${67 - h / 2}" width="${Math.round((w - 4) * 10) / 10}" height="${h}" rx="4" fill="${c[i % 6]}" ${S(2)}/>`; }).join('')}`; },
  selburose: () => `<rect x="20" y="5" width="120" height="120" rx="8" fill="${T.ink}"/><g transform="translate(80,65)">${spin(8, () => `<path d="M7,0 L26,-13 L52,-12 L49,0 L52,12 L26,13 Z" fill="#FFFFFF" transform="scale(1)"/>`.replace('L26,-13 L52,-12 L49,0 L52,12 L26,13', 'L24,-8 L50,-13 L44,0 L50,13 L24,8'), -90)}</g>`,
  perler: (n) => { const c = [C.codeRed, C.codeYellow, C.codeBlue]; return `<path d="M12,22 Q80,190 148,22" fill="none" ${S(2.4)}/>${snor(n).map(([x, y], i) => { return `<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="8.6" fill="${c[i % 3]}" ${S(2)}/>`; }).join('')}`; },
};
/** where: [drawing, what is counted, how the teacher asks, the number for this copy] */
const NATUR = [['klover', 'blader', (v) => [4, 3][v % 2]], ['edderkopp', 'bein', () => 8], ['snofnugg', 'armer', () => 6], ['sjostjerne', 'armer', () => 5], ['marihone', 'prikker', (v) => [7, 2, 6][v % 3]]];
const LEK = [['terninger', 'prikker til sammen', (v) => [[3, 4], [5, 2], [6, 3], [4, 5], [6, 5]][v % 5]], ['paradis', 'ruter', (v) => [8, 9, 10, 7][v % 4]], ['kuler', 'klinkekuler', (v) => [7, 9, 8, 6][v % 4]]];
const MUSIKK = [['strenger', 'strenger', () => 6, 'gitar'], ['strenger', 'strenger', () => 4, 'fele'], ['xylofon', 'plater', (v) => [8, 7, 10, 9][v % 4]]];
const KUNST = [['selburose', 'hvite blader', () => 8], ['perler', 'perler', (v) => [9, 10, 7, 12][v % 4]]];
const HEAD = { klover: 'Kløver', edderkopp: 'Edderkopp', snofnugg: 'Snøkrystall', sjostjerne: 'Sjøstjerne', marihone: 'Marihøne', terninger: 'Terninger', paradis: 'Paradis', kuler: 'Klinkekuler', xylofon: 'Xylofon', selburose: 'Åttebladrose', perler: 'Perlekjede', gitar: 'Gitar', fele: 'Fele' };
const sum = (n) => (Array.isArray(n) ? n[0] + n[1] : n);
const tegn = (d, n, px = 160, k) => svg(160, 130, D[d](n, k), { px, attr: ` data-gn-fact="${K.esc(JSON.stringify({ tegning: d, n }))}"` });
/** what a drawing is called; the name never says its number: the rose is a "rose" on the page */
const navn = (x) => (x[0] === 'strenger' ? HEAD[x[3]] : x[0] === 'selburose' ? 'Strikket rose' : HEAD[x[0]]);

const bilde = (p, px) => `<img src="${src(p)}" alt="" data-gn-box style="width:${px}px;height:${px}px;object-fit:contain;display:block;flex-shrink:0">`;
/** three from a tale; the questions: [what, how many each has, words]. Only what the picture shows, or what the sentence itself says */
const EVENTYR = [
  { t: 'De tre bukkene Bruse', p: 'farm animals/goat', q: [['horn', 2, 'Hver bukk har to horn.'], ['bein', 4, 'Hver bukk har fire bein.']] },
  { t: 'De tre små grisene', p: 'farm animals/pig', q: [['ører', 2, 'Hver gris har to ører.'], ['bein', 4, 'Hver gris har fire bein.'], ['vinduer', 2, 'Hver gris har et hus med to vinduer.', 'Hvor mange vinduer er det til sammen?', 'hus']] },
  { t: 'Gullhår og de tre bjørnene', p: 'forest creatures/bear', q: [['ører', 2, 'Hver bjørn har to ører.'], ['ting', 3, 'Hver bjørn har en skål, en stol og en seng.'], ['bein', 4, 'Hver bjørn har fire bein.']] },
];
/** nature and play, with the drawings beside it: [where, drawing, how many of them, how many on each, words, question] */
const UTE = [
  ['Fra naturen', 'sjostjerne', 2, 5, 'To sjøstjerner. Hver har fem armer.', 'Hvor mange armer har de til sammen?'],
  ['Fra naturen', 'klover', 3, 3, 'Tre kløvere. Hver har tre blader.', 'Hvor mange blader har de til sammen?'],
  ['Fra leken', 'kuler', 2, 4, 'To ringer. I hver ring ligger det fire klinkekuler.', 'Hvor mange klinkekuler er det til sammen?'],
];
/** five copies: the tale and its two questions, then [tale, question] or a number of UTE */
const NIVAA2 = [[1, [1, 2], 0], [2, [2, 0], [0, 0]], [0, [0, 1], 1], [1, [0, 1], 2], [2, [0, 1], [0, 1]]];
/** a rhythm: groups of claps with a rest between them */
function rytme(G, px = 30) { let x = 6; const s = G.map((g, i) => { const a = Array.from({ length: g }, () => { const c = `<circle cx="${x + 13}" cy="20" r="12.5" fill="${C.codeBlue}" ${S(2)}/>`; x += 32; return c; }).join(''); const p = i < G.length - 1 ? `<circle cx="${x + 13}" cy="20" r="11.5" fill="#FFFFFF" stroke="${T.inkSoft}" stroke-width="2.4" stroke-dasharray="4 4"/>` : ''; x += i < G.length - 1 ? 32 : 0; return a + p; }).join(''); return svg(x + 6, 40, s, { attr: ` data-gn-fact="${K.esc(JSON.stringify({ rytme: G }))}"` }); }

const tall = {
  mode: 'tall', loc: 'no', title: 'Tall i lek, natur, musikk og eventyr',
  how: {
    1: 'Les spørsmålene høyt. Elevene teller på tegningen, gjerne med en strek over hvert de har telt, og skriver tallet. Etterpå går dere ut eller ser dere rundt i klasserommet: Hvor finner vi de samme tallene?',
    2: 'Fortell eventyret først, eller la elevene fortelle. Tre elever spiller dyrene, så alle kan telle på ordentlig. Rytmen klapper dere sammen: ett klapp for hver blå sirkel, og stille i den hvite.',
    3: 'Les oppgavene høyt. Elevene teller på alle tegningene før de trekker streker. Rytmen klapper de for en makker, som teller med. Til slutt tegner de selv.',
  },
  know: { 2: 'Rytmer er god telletrening: Elevene hører mengden i små grupper og legger dem sammen.', 3: 'Et tall kan sitte i helt ulike ting. Det er antallet som er likt, ikke størrelsen eller fargen.' },
  fn(level, v) {
    if (level === 1) {
      const N = [NATUR[v % 5], NATUR[(v + 2) % 5]], Mu = MUSIKK[v % 3], L = LEK[v % 3], L2 = LEK[(v + 1) % 3], Ku = KUNST[v % 2];
      const X0 = [N[0], L, Mu, Ku, N[1], L2], sett = new Set(), X = X0.map((_, i) => X0[(i + v * 2) % 6]).map((x, i) => { let n = x[2](v + i); for (let k = 1; k < 5 && sett.has(sum(n)); k++) n = x[2](v + i + k); sett.add(sum(n)); return { x, n }; });   // a number that is there already is changed where the drawing allows it
      const FAKTA = { klover: 'De fleste kløvere har tre blader. En med fire er sjelden, og mange sier at den bringer lykke.', edderkopp: 'Alle edderkopper har åtte bein, og de sitter på den fremste delen av kroppen.', snofnugg: 'Snøkrystaller har nesten alltid seks armer.' }
      const say = [];
      const p1 = part(null, () => cols(X.map(({ x, n }, i) => { const l = lab(i); const til = / til sammen$/.test(x[1]); say.push(`${K.abc(i)} ${navn(x)}: Hvor mange ${x[1].replace(/ til sammen$/, '')} ser du${til ? ' til sammen' : ''}?`); return card(col([row([l, text(navn(x), { fs: 18 })], 6), row([tegn(x[0], n, 152)], 0, 'justify-content:center'), row([text(x[1], { fs: 18 }), eq(`[${sum(n)}]`, { plain: 1, w: 58, h: 46 })], 10, 'justify-content:center')], 8), { h: 206, st: 'justify-content:center;padding:7px 8px' }); }), 2));
      return { html: [p1], say, know: Object.keys(FAKTA).filter((k) => X.some((y) => y.x[0] === k)).map((k) => FAKTA[k]).join(' ') };
    }
    if (level === 2) {
      const [e, [qa, qb], to] = NIVAA2[(v - 1) % 5], E = EVENTYR[e], q = [E.q[qa], E.q[qb]], F = Array.isArray(to) ? EVENTYR[to[0]] : null, U = F ? null : UTE[to], r = F ? F.q[to[1]] : ['', U[3], U[4], U[5]], mal = F ? 3 : U[2], say = [];
      const drei = (p, z) => row([bilde(p, z * 0.66), bilde(p, z * 0.82), bilde(p, z)], 8, 'align-items:flex-end;justify-content:center');
      const sp = (w) => `Hvor mange ${w} har de til sammen?`, hv = (Q) => Q[3] || sp(Q[0]);
      const p1 = part(`${E.t}: Tell, og skriv tallet.`, () => row([drei(E.p, 120), col(q.map((Q, i) => { const l = lab(i); say.push(`Oppgave 1 ${K.abc(i)} ${Q[2]} ${hv(Q)}`); return card(row([l, col([text(Q[2], { fs: 17 }), text(hv(Q), { fs: 17 }), Q[4] ? row([0, 1, 2].map((k) => tegn(Q[4], Q[1], 62, k)), 8, 'margin-top:3px') : ''], 2, 'width:234px'), eq(`[${3 * Q[1]}]`, { plain: 1, w: 56, h: 46 })], 6), { w: 349, st: 'padding:9px 8px' }); }), 9)], 12, 'align-items:center'));
      const p2 = part(`${F ? F.t : U[0]}: Tell, og skriv tallet.`, () => row([F ? drei(F.p, 100) : row(Array.from({ length: mal }, () => tegn(U[1], U[3], mal === 2 ? 126 : 84)), 6, 'justify-content:center;width:264px'), (say.push(`Oppgave 2 ${r[2]} ${hv(r)}`), card(row([col([text(r[2], { fs: 17 }), text(hv(r), { fs: 17 })], 2, 'width:304px'), eq(`[${mal * r[1]}]`, { plain: 1, w: 56, h: 46 })], 6), { w: 395, st: 'padding:9px 10px' }))], 16, 'align-items:center'));
      const R = deal([[2, 1, 2], [3, 2, 1], [1, 1, 2, 2], [4, 2, 4], [3, 3, 2], [2, 2, 3], [1, 3, 1, 2], [4, 1, 4], [3, 1, 3], [2, 4, 2], [1, 2, 1], [4, 3, 1], [2, 3, 4], [3, 2, 3, 1]], 3, 'rytme');
      const p3 = part('Klapp rytmen. Hvor mange klapp er det?', () => { say.push('Oppgave 3 Blå sirkel: klapp. Hvit sirkel: vær stille.'); return col(R.map((g, i) => card(row([lab(i), `<div style="flex:1 1 auto">${rytme(g)}</div>`, text('klapp', { fs: 18 }), eq(`[${g.reduce((a, b) => a + b, 0)}]`, { plain: 1, w: 58, h: 44 })], 10, 'width:100%'), { h: 62 })), 8); });
      return { html: [p1, p2, p3], say };
    }
    const X = { kl: ['klover', 'kløver'], fe: ['strenger', 'fele'], gi: ['strenger', 'gitar'], sj: ['sjostjerne', 'sjøstjerne'], sn: ['snofnugg', 'snøkrystall'], ma: ['marihone', 'marihøne'], ed: ['edderkopp', 'edderkopp'], ro: ['selburose', 'strikket rose'], te: ['terninger', 'terninger'], ku: ['kuler', 'klinkekuler'], pe: ['perler', 'perlekjede'], xy: ['xylofon', 'xylofon'], pa: ['paradis', 'paradis'] };
    /** what is counted: the word under the drawing */
    const TELL = { klover: 'blader', strenger: 'strenger', sjostjerne: 'armer', snofnugg: 'armer', marihone: 'prikker', edderkopp: 'bein', selburose: 'hvite blader', terninger: 'prikker til sammen', kuler: 'klinkekuler', perler: 'perler', xylofon: 'plater', paradis: 'ruter' };
    // five copies: two of them share at most two drawings
    const PAR = [['kl3 te3', 'sn6 pe6', 'ma7 xy7', 'ed8 ku8'], ['fe4 pe4', 'sj5 ku5', 'gi6 te6', 'ro8 pa8'], ['ma2 te2', 'kl4 ku4', 'sj5 pe5', 'ed8 xy8'], ['kl3 pe3', 'fe4 te4', 'ma6 ku6', 'ro8 xy8'], ['kl3 ku3', 'sj5 te5', 'gi6 xy6', 'ma7 pa7']][(v - 1) % 5];
    const TE = { 2: [1, 1], 3: [2, 1], 4: [3, 1], 5: [4, 1], 6: [4, 2] }, ting = (k) => { const n = +k[2], [a, w] = X[k.slice(0, 2)]; return { n, d: [a, a === 'terninger' ? TE[n] : n, w] }; };
    const venstre = [[0, 2, 1, 3], [3, 0, 2, 1], [1, 3, 0, 2], [2, 1, 3, 0], [3, 1, 0, 2]][(v - 1) % 5], per = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 0, 1, 2], [2, 3, 1, 0], [1, 2, 3, 0]][(v - 1) % 5];
    const A = venstre.map((k) => ting(PAR[k].slice(0, 3))), tre = A.map((x) => x.n), B = per.map((k) => ting(PAR[venstre[k]].slice(4)));
    const p1 = part('Hvor er det like mange? Tell, og trekk strek.', () => { note(tre.map((n) => { const [a, b] = [A, B].map((Q) => { const d = Q.find((x) => x.n === n).d; return `${d[2]} (${n} ${TELL[d[0]].replace(' til sammen', '')})`; }); return `${a} og ${b}`; }).join(', '));
      const bl = (d) => col([tegn(d[0], d[1], 96), text(TELL[d[0]], { fs: 16, st: 'text-align:center' })], 1, 'align-items:center;width:140px');
      const kol = (Q, side) => col(Q.map(({ d }) => card(row(side ? [`<span class="gn-prikk" style="width:13px;height:13px;border-radius:50%;background:${T.ink};flex-shrink:0"></span>`, bl(d)] : [bl(d), `<span class="gn-prikk" style="width:13px;height:13px;border-radius:50%;background:${T.ink};flex-shrink:0"></span>`], 12), { w: 190, h: 108, st: 'padding:3px 8px;justify-content:center' })), 7);
      return `<div data-gn-match="1" style="display:flex;justify-content:space-between;width:${W - 60}px;margin:0 30px">${kol(A, 0)}${kol(B, 1)}</div>`; });
    const m = [6, 7, 9, 5, 8][(v - 1) % 5], t = [4, 6, 3, 7, 5][(v - 1) % 5];
    const p2 = part(`Lag en rytme. Fargelegg ${m} sirkler, og klapp rytmen.`, () => { note(`${m} fargede sirkler, plassert slik eleven vil. De tomme sirklene er pauser`); return row([svg(12 * 40 + 20, 46, Array.from({ length: 12 }, (_, i) => `<circle cx="${30 + i * 40}" cy="23" r="15" fill="#FFFFFF" ${S(2.4)}/>`).join(''))], 0, 'justify-content:center'); });
    const p3 = part(`Tegn ${t} av noe fra naturen og ${t} av noe du leker med.`, () => { note(`to tegninger med ${t} av noe i hver`); return cols(['fra naturen', 'fra leken'].map((s) => `<div data-gn-box style="height:112px;border:2.4px dashed ${T.inkSoft};border-radius:12px;padding:5px 11px;font-weight:700;font-size:16px;color:${T.teal}">${s}</div>`), 2, 12); });
    return { html: [p1, p2, p3], say: ['Oppgave 1 Under hver tegning står det hva du skal telle. Tell på alle tegningene. Trekk strek mellom de to som har like mange.', `Under tegningene til venstre står det: ${A.map((x) => TELL[x.d[0]]).join(', ')}. Til høyre: ${B.map((x) => TELL[x.d[0]]).join(', ')}.`, `Oppgave 2 Fargelegg ${m} sirkler. Klapp på de fargede, og vær stille på de tomme.`, `Oppgave 3 Tegn ${t} av noe fra naturen og ${t} av noe du leker med.`] };
  },
};
module.exports = { PAGES: { 'K-168': tall } };
