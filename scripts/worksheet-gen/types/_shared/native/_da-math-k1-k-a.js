/** _da-math-k1-k-a.js: pages of 0. klasse, part a (batch da-math-k1): K-157, K-088, K-129, K-161, K-822, K-153, K-154, K-958. Kit: _da-math-k1-kit.js. */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { T, W, A, SK, SP, D, rows, look, num, nOpt, pic, pOpt, dOpt, spots, yesNo, near, numOpts, deal, ri, pick, mix, seat, many, until, THING, n1, w1, ord, NUMS, box, draw, flex, colm, svg, tx, fact, kid, up, note, say, page } = K;
const INK = T.ink, FA = require('./_da-math-k1-art.js');
const cap = (s) => `<div class="dm-t" data-dm-box style="text-align:left;width:${W}px;line-height:22px;font-size:17px">${s}</div>`;
const PAGES = {};
Object.assign(THING, { tog: ['toys/train', 'tog', 'tog', 'toget', 'togene', 'et'], krus: ['kitchen tools/mug', 'krus', 'krus', 'kruset', 'krusene', 'et'], farvekridt: ['classroom/crayon', 'farvekridt', 'farvekridt', 'farvekridtet', 'farvekridtene', 'et'] });

/* ------------------------------------------------------------------ K-157 */
const cushion = (px) => pic('furniture/cushion', px);
const seats = (kids, empty, px, order) => { const all = mix([...kids.map((k) => kid(k, px)), ...Array.from({ length: empty }, () => cushion(px))]); return `<div data-dm-kids="${kids.length}" data-dm-empty="${empty}" style="display:grid;grid-template-columns:repeat(${all.length > 5 ? Math.ceil(all.length / 2) : all.length},${px}px);gap:3px;line-height:0">${all.join('')}</div>`; };
const kidSet = (n) => mix([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, n);
const outlines = (n, per, h) => { const w = Math.floor(W / per); return `<div data-dm-draw="1" style="display:grid;grid-template-columns:repeat(${per},${w}px);width:${W}px;row-gap:6px;line-height:0;justify-items:center">${Array.from({ length: n }, (_, i) => SP.outlineKid((i + page().v) % 5, Math.min(w - 6, h * 0.62), h)).join('')}</div>`; };
PAGES['K-157'] = {
  mode: 'hvor-mange-er-vi', title: 'Hvor mange er vi i dag?',
  how: {
    1: 'Tæl først børnene øverst sammen. Tæl så børnene ved jeres bord: Hvert barn siger et tal og sætter sig ned. Barnet farvelægger én figur for hvert barn. Der må gerne være figurer til overs.',
    2: 'En tom pude betyder, at et barn mangler. Tæl så jeres egen gruppe sammen. Barnet farvelægger én figur for hvert barn, der er her, og skriver tallet eller tegner lige så mange streger.',
    3: 'Barnet skriver tallene øverst eller tegner lige så mange streger. Find så ud af, hvor mange fra jeres gruppe der er her, og hvor mange der mangler. Barnet farvelægger én figur for hvert barn, der er her, og sætter kryds over én figur for hvert barn, der mangler. Resten af figurerne bliver ikke brugt. Nederst skriver barnet begge tal.',
  },
  need: 'Farveblyanter. Er I flere børn end figurer, så tæller I børnene ved ét bord.',
  talk: { 1: 'Bliver tallet et andet, hvis I bytter pladser? Hvordan kan I undersøge det?', 2: 'Hvor mange stole skal vi bruge i dag? Hvordan ved du det?', 3: 'Hvordan finder vi ud af, hvor mange der mangler, hvis vi ikke kan huske navnene?' },
  fn(lv) {
    const at = spots(2, 3), N = lv === 1 ? many(2, () => ri(2, 5)) : many(2, () => ri(lv === 2 ? 3 : 4, lv === 2 ? 5 : 6)), gone = lv === 1 ? [0, 0] : many(2, () => ri(1, lv === 2 ? 2 : 3));
    /* level 2: the two answers are not always 2 and 1 (fix round): [row, empty cushions, the choices in their order] */
    const own2 = lv === 2 ? { 2: [1, 3, [3, 1, 2]], 3: [1, 2, [3, 2, 1]], 4: [0, 3, [1, 3, 4]] }[page().v] : null; if (own2) gone[own2[0]] = own2[1];
    const top = rows([0, 1].map((i) => ({
      say: lv === 1 ? 'Hvor mange børn er der på billedet? Sæt ring om tallet.' : lv === 2 ? 'Hvor mange børn mangler? Sæt ring om tallet.' : 'Hvor mange børn er her? Hvor mange mangler? Skriv tallene.',
      key: lv === 1 ? `${N[i]}` : lv === 2 ? `${gone[i]} mangler (${N[i]} er her)` : `${N[i]} er her, ${gone[i]} mangler`,
      fact: { t: ['kids', 'gone', 'both'][lv - 1] }, lead: () => seats(kidSet(N[i]), gone[i], lv === 1 ? 60 : N[i] + gone[i] > 5 ? 52 : 56),
      ...(lv < 3 ? { opts: lv === 1 ? seat(N[i], near(N[i], 2, 1, 6), at[i]).map((x) => ({ w: String(x), right: x === N[i], html: () => A.card(x, 58, { dots: 1 }) })) : own2 && own2[0] === i ? (numOpts(gone[i], 3, at[i], 0, 4), own2[2].map((x) => nOpt(x, x === gone[i]))) : numOpts(gone[i], 3, at[i], 0, 4) } : { tail: () => flex([kid(kidSet(1)[0], 44), box(String(N[i]), { w: 52, h: 56 }), cushion(44), box(String(gone[i]), { w: 52, h: 56 })], 8) }),
    })), { avail: lv === 1 ? 220 : 252, leadW: lv === 1 ? 320 : 300 });
    const n = [10, 15, 20][lv - 1], left = lv === 1 ? 450 : lv === 2 ? 370 : 366, r = n / 5;
    say(lv === 1 ? 'Farv én figur for hvert barn ved jeres bord.' : lv === 2 ? 'Farv én figur for hvert barn, der er her i dag. Skriv, hvor mange I er.' : 'Farv én figur for hvert barn, der er her i dag. Sæt kryds over én figur for hvert barn, der mangler. Skriv tallene.'); page().lab = ''; note('Nederst: jeres egne tal.');
    return { html: [top, outlines(n, 5, Math.floor((left - (r - 1) * 6) / r)), lv === 1 ? '' : `<div style="display:flex;gap:14px;align-items:center;justify-content:center;width:${W}px">${K.text(lv === 2 ? 'I dag er vi' : 'Er her')}${box(null, { w: 70, h: 50 })}${lv === 3 ? K.text('Mangler') + box(null, { w: 70, h: 50 }) : ''}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-088 */
const IN = [['hoppa', 'Hop'], ['klappa', 'Klap i hænderne'], ['stampa', 'Tramp med fødderne'], ['strack', 'Stræk armene op'], ['kna', 'Løft det ene knæ'], ['boj', 'Gå ned i knæ']];
const OUTS = [['lov', 'Hop i en bunke blade'], ['pol', 'Hop over en vandpyt'], ['gren', 'Hop over en gren'], ['groda', 'Hop som en frø'], ['kasta', 'Kast blade op i luften'], ['spring', 'Løb rundt om et træ']];
const emptyDie = (px) => svg(100, 100, `<rect x="5" y="5" width="90" height="90" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`, { px });
const dots = (n, px, key) => `<div ${key === undefined ? 'data-dm-free="1"' : `data-dm-colour="${key}"`} style="display:grid;grid-template-columns:repeat(${n > 6 ? n / 2 : 3},${px}px);gap:7px">${Array.from({ length: n }, () => `<span class="dm-b" style="width:${px}px;height:${px}px"></span>`).join('')}</div>`;
PAGES['K-088'] = {
  mode: 'hop-klap', title: 'Hop, klap og tæl',
  how: {
    1: 'Se først på billedet, og find bevægelsen. Barnet tæller prikkerne på terningen og laver bevægelsen lige så mange gange. Alle tæller højt: en, to, tre … Til sidst farver barnet lige så mange felter.',
    2: 'Tag arket og en terning med ud. Barnet slår med terningen, tegner prikkerne på den tomme terning og laver bevægelsen lige så mange gange. Så farver barnet felterne og skriver tallet.',
    3: 'De to terninger viser tilsammen, hvor mange gange bevægelsen skal laves. Barnet tæller videre fra den første terning: Viser den for eksempel fire, siger vi fem, seks … Barnet skriver, hvor mange gange det blev.',
  },
  need: { 1: 'En farveblyant og plads til at bevæge sig.', 2: 'En stor terning, en blyant og noget at skrive på. Er der en bevægelse, der ikke kan lade sig gøre, så find på en anden sammen.', 3: 'En blyant og plads til at bevæge sig.' },
  talk: { 1: 'Hvilken bevægelse var nemmest at tælle? Hvorfor?', 2: 'Hvilken bevægelse lavede du flest gange? Hvor på arket kan du se det?', 3: 'Skal du tælle prikkerne på den første terning igen? Hvordan ved du ellers, hvor mange der er?' },
  fn(lv) {
    const L = deal(lv === 2 ? [...OUTS, ...IN.filter((x) => ['hoppa', 'stampa', 'kna', 'boj'].includes(x[0]))] : IN, lv === 1 ? 3 : 4, 'liike', false), N = lv === 1 ? many(3, () => ri(2, 6)) : [], two = lv === 3 ? many(4, () => { const a = ri(2, 6), b = ri(1, 4); return a + b <= 10 ? [a, b] : null; }, (x) => x[0] + x[1]) : [], px = lv === 1 ? 84 : 72, v = ri(0, 7);
    return { html: [rows(L.map(([id, w], i) => ({
      say: lv === 1 ? `${w} lige så mange gange, som terningen viser. Farv lige så mange felter.` : lv === 2 ? `Slå med terningen. ${w} lige så mange gange, som terningen viser.` : `${w} lige så mange gange, som de to terninger viser tilsammen.`,
      key: lv === 1 ? `${N[i]} gange, ${N[i]} felter` : lv === 2 ? '' : `${two[i][0] + two[i][1]} gange`,
      fact: lv === 1 ? { t: 'die', n: [N[i]] } : lv === 3 ? { t: 'die', n: two[i] } : { t: 'own' },
      lead: (w0, h) => FA.bevaeg(id, w0, Math.min(h, 150), v + i),
      tail: () => (lv === 1 ? flex([D.die(N[i], px), dots(6, 40, N[i])], 26) : lv === 2 ? flex([emptyDie(px), dots(6, 38), box(null, { w: 54, h: 56 })], 18) : flex([D.die(two[i][0], px), D.die(two[i][1], px), box(String(two[i][0] + two[i][1]), { w: 66, h: 66 })], 22)),
    })), { avail: 704, leadW: 210 })], key: lv === 2 ? 'Det rigtige tal er det, barnets egen terning viste. Bevægelserne, de farvede felter og tallet skal passe sammen.' : '' };
  },
};

/* ------------------------------------------------------------------ K-129 */
const FOODS = ['aeble', 'kiks', 'jordbaer', 'paere', 'gulerod', 'tomat', 'banan'];
const zero = (px) => svg(100, 130, `<ellipse cx="50" cy="65" rx="33" ry="50" fill="none" stroke="#B9B2A4" stroke-width="7" stroke-dasharray="1 13" stroke-linecap="round"/><circle cx="50" cy="15" r="6.5" fill="#D9483B"/><path d="M41 9 L27 14 M27 14 l7 -7 M27 14 l9 4" fill="none" stroke="#D9483B" stroke-width="3.4" stroke-linecap="round"/>`, { px });
const plate = (k, n, w) => A.plate(THING[k][0], n, w).replace('<svg', `<svg data-dm-n="${n}"`);
const crossed = (p, n, out) => { const z = n > 4 ? 42 : 50, q = z + 4; return svg(n * q, z + 6, Array.from({ length: n }, (_, i) => `<image href="${K.src(p)}" x="${i * q + 2}" y="3" width="${z}" height="${z}"/>` + (i >= n - out ? `<path d="M${i * q + 5} ${z} L${i * q + z - 1} 6" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M${i * q + 5} 6 L${i * q + z - 1} ${z}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M${i * q + 5} ${z} L${i * q + z - 1} 6 M${i * q + 5} 6 L${i * q + z - 1} ${z}" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : '')).join(''), { attr: ` data-dm-crossed="${n},${out}"` }); };
PAGES['K-129'] = {
  mode: 'nul', title: 'Nul: ingen tilbage',
  how: {
    1: 'Barnet finder den tomme tallerken i hver række. Sig sammen: Der er ingen, der er nul. Til sidst følger barnet nullet med fingeren fra den røde prik i pilens retning og skriver så nullerne med blyant.',
    2: 'Barnet tæller, hvor mange der ligger på tallerkenen, og sætter ring om tallet. Er tallerkenen tom, er tallet nul.',
    3: 'Barnet lytter til, hvad der sker. Det, der er kryds over, er spist. Hvor mange er der tilbage? Til sidst tæller I ned, til raketten letter: tre, to, en, nul!',
  },
  need: 'En blyant. Begynd med en skål og nogle få kogler: Tag én kogle væk ad gangen, til der ikke er flere.',
  talk: { 1: 'Hvad er der nul af i vores klasse? Er der nogen elefanter?', 2: 'Hvad er mest: nul småkager eller én småkage?', 3: 'Hvad sker der, når I tæller ned og kommer til nul?' },
  fn(lv) {
    if (lv === 1) {
      const F = deal(FOODS, 3, 'ruoka'), at = spots(3, 3);
      const tr = `<div data-dm-task="1" style="display:flex;justify-content:space-between;width:${W - 40}px;margin:0 20px">${[0, 1, 2, 3, 4].map(() => zero(104)).join('')}</div>`;
      const r = rows(F.map((k, i) => { const o = many(2, () => ri(1, 5)); return { say: `Hvilken tallerken er der ingen ${THING[k][2]} på? Sæt ring om den.`, key: `den ${['første', 'midterste', 'sidste'][at[i]]} tallerken`, fact: { t: 'empty' }, opts: seat(0, o, at[i]).map((n) => dOpt(`${n}`, n === 0, () => plate(k, n, 158))) }; }), { avail: 545 });
      say('Skriv nullerne. Begynd ved den røde prik.'); return { html: [r, tr] };
    }
    if (lv === 2) {
      const F = deal(FOODS, 5, 'ruoka'), z = deal([[1, 3], [0, 3], [2, 4], [0, 2], [1, 4]], 1, 'nollat')[0], at = spots(5, 3), rest = many(3, () => ri(1, 5)), N = [0, 1, 2, 3, 4].map((i) => (z.includes(i) ? 0 : rest.pop()));
      return { html: [rows(F.map((k, i) => ({ say: `Hvor mange ${THING[k][2]} er der på tallerkenen?`, key: N[i] ? String(N[i]) : '0, ingen', fact: { t: 'plate' }, lead: () => plate(k, N[i], 164), opts: numOptsZ(N[i], at[i]) })), { avail: 704, leadW: 214 })] };
    }
    const F = deal(FOODS, 4, 'ruoka'), at = spots(4, 3), z = deal([[0, 2], [1, 3], [0, 3], [1, 2], [0, 1]], 1, 'nollat')[0];
    const S = F.map((k, i) => { const a = 2 + ((i * 2 + ri(0, 1) + page().v) % 4), out = z.includes(i) ? a : ri(1, a - 1); return { k, a, out }; });
    const from = [5, 6, 8, 9, 10][(page().v - 1) % 5], seq = Array.from({ length: from + 1 }, (_, i) => from - i), open = [0, ...mix(seq.slice(2, -1)).slice(0, 2)];
    const r = rows(S.map((s, i) => { const x = s.a - s.out; return { say: `Der lå ${w1(s.k, s.a)} på tallerkenen. ${s.out === s.a ? 'Alle er spist.' : `${up(ord(s.k, s.out))} er spist.`} Hvor mange er der tilbage?`, key: x ? String(x) : '0, ingen', fact: { t: 'left', a: s.a, out: s.out }, lead: () => crossed(THING[s.k][0], s.a, s.out), opts: numOptsZ(x, at[i]) }; }), { avail: 560, leadW: 246 });
    page().lab = 'Raketten'; say('Tæl ned til nul. Skriv de tal, der mangler.'); note(seq.join(', ')); page().lab = '';
    const bw = Math.min(56, Math.floor((W - 130) / seq.length) - 6);
    const line = `<div data-dm-task="1" data-dm-count="${seq.join(',')}" style="display:flex;gap:6px;align-items:center;width:${W}px;justify-content:center">${seq.map((x) => (open.includes(x) ? box(String(x), { w: bw, h: 58 }) : `<span class="dm-o" style="width:${bw}px;height:58px">${num(x, bw - 8, { k: x > 9 ? 0.6 : 0.72 })}</span>`)).join('')}${pic('vehicles/rocket', 100)}</div>`;
    return { html: [r, line] };
  },
};
const numOptsZ = (v, at) => { const o = v === 0 ? mix([1, 2, 3]).slice(0, 2) : [0, v === 1 ? 2 : pick([v - 1, v + 1])]; return seat(nOpt(v, true), mix(o).map((x) => nOpt(x, false)), at); };

/* ------------------------------------------------------------------ K-161 */
const frame = (html, w, h) => `<div style="box-sizing:border-box;width:${w}px;height:${h}px;border:2px solid ${T.creamDeep};border-radius:12px;background:#FFFDF6;display:flex;align-items:center;justify-content:center;line-height:0;flex-shrink:0">${html}</div>`;
const arr = svg(34, 30, `<path d="M3 11 H18 V4 L31 15 L18 26 V19 H3 Z" fill="${T.teal}"/>`);
const E1K = ['bog', 'bil', 'bold', 'bamse', 'farvekridt', 'terning', 'tog', 'krus'];
const grid = (list, px, per) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(per, list.length || 1)},${px}px);gap:4px;line-height:0" data-dm-things="${list.length}">${list.map((p) => pic(p, px)).join('')}</div>`;
PAGES['K-161'] = {
  mode: 'hvad-er-der-sket', title: 'Hvad er der sket? Før og efter',
  how: {
    1: 'Til venstre ser I, hvordan det var før. Til højre ser I, hvordan det er nu. Barnet finder ud af, hvor mange der er kommet til, og sætter ring om tallet.',
    2: 'I nogle rækker er der kommet flere til. I andre er der taget nogle væk. Barnet fortæller først, hvad der er sket, og sætter så ring om, hvor mange det er.',
    3: 'Der er tre slags ting på bordet, og kun én slags har ændret sig. Barnet sætter ring om den og skriver, hvor mange der er kommet til eller taget væk.',
  },
  need: 'Leg det først med rigtige ting: Læg tre bøger på bordet. Børnene lukker øjnene, og du lægger en bog til eller tager en væk.',
  talk: { 1: 'Hvordan kan du se, hvilke der er nye?', 2: 'Hvordan ved du, om der er kommet flere til, eller om der er taget nogen væk?', 3: 'Hvordan kan du være sikker på, at der ikke er sket noget med de andre ting?' },
  fn(lv) {
    if (lv < 3) {
      const n = lv === 1 ? 4 : 5, L = deal(E1K, n, 'tavara'), at = spots(n, 3), plus = lv === 1 ? L.map(() => true) : yesNo(5, 'lisaa');
      const S = many(n, () => { const d = ri(1, lv === 1 ? 3 : 4), a = ri(1, lv === 1 ? 4 : 6); return a + d <= (lv === 1 ? 6 : 8) ? [a, d] : null; }, (x) => x.join('+'));
      return { html: [rows(L.map((p, i) => { const [a, d] = S[i], from = plus[i] ? a : a + d, to = plus[i] ? a + d : a, q = THING[p][0], w = THING[p]; return {
        say: lv === 1 ? `Hvor mange ${w[2]} er der kommet til?` : `Se på ${w[4]}. Er der kommet nogen til, eller er der taget nogen væk? Hvor mange? Sæt ring om tallet.`, key: `${d} ${plus[i] ? 'er kommet til' : 'er taget væk'} (før ${from}, nu ${to})`, fact: { t: 'change', from, to },
        lead: (w0, h) => flex([frame(grid(Array(from).fill(q), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h), arr, frame(grid(Array(to).fill(q), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h)], 6),
        opts: numOpts(d, 3, at[i], 1, 6) }; }), { avail: 704, leadW: 380 })] };
    }
    const at = spots(3, 3), Q = [0, 1, 2].map((i) => { const H8 = deal(E1K, 8, 'hylly'), T3 = [0, 1, 2].map((j) => H8[(i * 3 + j) % 8]), d = ri(1, 2), pl = yesNo(3, 'pm')[i], n = T3.map((_, j) => (j === at[i] && !pl ? ri(d, 3) : ri(1, 3))); return { T3, n, d, pl, j: at[i] }; });
    return { html: [rows(Q.map((q) => { const a = q.T3.flatMap((p, j) => Array(q.n[j]).fill(THING[p][0])), after = q.n.map((x, j) => (j === q.j ? x + (q.pl ? q.d : -q.d) : x)), b = q.T3.flatMap((p, j) => Array(after[j]).fill(THING[p][0])); return {
      say: 'Hvad er der blevet flere eller færre af? Sæt ring om det. Hvor mange er der kommet til eller taget væk? Skriv tallet.', key: `${THING[q.T3[q.j]][1]}: ${q.d} ${q.pl ? 'er kommet til' : 'er taget væk'}`, fact: { t: 'shelf', a: q.n, b: after, w: q.T3.map((p) => THING[p][1]) },
      lead: (w0, h) => flex([frame(grid(mix(a), 37, 3), 128, h), arr, frame(grid(mix(b), 37, 3), 128, h)], 6), opts: q.T3.map((p, j) => pOpt(THING[p][0], THING[p][1], j === q.j, 60)), tail: () => box(String(q.d), { w: 58, h: 62 }) }; }), { avail: 704, leadW: 306, optW: 64, optH: 120 })] };
  },
};

/* ------------------------------------------------------------------ K-822 */
const FLAT = {
  'cirkel': (px) => svg(100, 100, `<circle cx="50" cy="50" r="38" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }), 'kvadrat': (px) => svg(100, 100, `<rect x="15" y="15" width="70" height="70" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }),
  'rektangel': (px) => svg(100, 100, `<rect x="5" y="28" width="90" height="44" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }), 'trekant': (px) => svg(100, 100, `<path d="M50 14 L90 84 H10 Z" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4" stroke-linejoin="round"/>`, { px }),
};
const solid = (k, px) => { const s = D.solid(k, 70), m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s); if (!m) return s; const f = Math.min(px / m[1], px / m[2]); return s.replace(/width="[\d.]+" height="[\d.]+"/, `width="${(m[1] * f).toFixed(1)}" height="${(m[2] * f).toFixed(1)}"`); };
/** thing: [word, the word with its article, what the bottom prints, drawing] */
const BASEOF = [['dåse', 'dåsen', 'cirkel', (px) => pic('At the Supermarket/can', px)], ['terning', 'terningen', 'kvadrat', (px) => pic('toys/dice', px)], ['kegle', 'keglen', 'cirkel', (px) => solid('kegel', px)], ['tromme', 'trommen', 'cirkel', (px) => pic('music/drum', px)], ['spand', 'spanden', 'cirkel', (px) => FA.vessel('spand', px)],
  ['mursten', 'murstenen', 'rektangel', (px) => brick(px)], ['pyramide', 'pyramiden', 'kvadrat', (px) => solid('pyramide', px)], ['mælkekarton', 'mælkekartonen', 'kvadrat', (px) => pic('sachunterricht/mjolkpaket-ensam', px)]];
const brick = (px) => svg(100, 100, `<path d="M6 46 L30 24 H96 L72 46 Z" fill="#E08A66" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M72 46 L96 24 V54 L72 78 Z" fill="#A84F33" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 46 H72 V78 H6 Z" fill="#C9674A" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`, { px });
const byW = (w) => BASEOF.find((x) => x[0] === w);
PAGES['K-822'] = {
  mode: 'stempl', title: 'Stempl med klodser: hvilken form kommer der?',
  how: {
    1: 'Barnet forestiller sig, at bunden af tingen bliver dyppet i maling og trykket ned på papiret. Hvilken form kommer der? Barnet sætter ring om den. Prøv det bagefter med rigtig maling.',
    2: 'Nu ser I aftrykket først. Barnet finder den ting, der har en bund med netop den form, og sætter ring om tingen.',
    3: 'Læs gåden højt to gange. Barnet ser på klodserne og sætter ring om den, der passer. Lad gerne barnet holde rigtige klodser i hånden imens.',
  },
  need: 'Rigtige ting: en dåse, en terning og nogle klodser. Fingermaling på en tallerken og et stort stykke papir.',
  talk: { 1: 'Hvilken form kommer der, hvis du stempler med siden og ikke med bunden?', 2: 'Hvilken ting kan stemple både en rund form og en form med hjørner?', 3: 'Hvorfor er det svært at stemple med en bold?' },
  fn(lv) {
    if (lv === 1) {
      const sets = [['dåse', 'terning', 'kegle', 'mursten'], ['mælkekarton', 'tromme', 'mursten', 'spand'], ['kegle', 'mursten', 'terning', 'tromme'], ['mursten', 'dåse', 'spand', 'mælkekarton'], ['spand', 'pyramide', 'mursten', 'kegle']], L = mix(deal(sets, 1, 'sarja')[0]).map(byW), at = spots(4, 3);
      return { html: [rows(L.map((x, i) => ({ say: `Se på bunden af ${x[1]}. Hvilken form kommer der, når du stempler med den?`, key: `${x[0]}: ${x[2]}`, fact: { t: 'base', w: x[0] }, lead: (w, h) => x[3](Math.min(118, h)), opts: seat(x[2], x[2] === 'cirkel' ? mix(['kvadrat', 'trekant', 'rektangel']).slice(0, 2) : ['cirkel', 'trekant'], at[i]).map((s) => dOpt(s, s === x[2], (w, h) => FLAT[s](Math.min(w, h, 96)))) })), { avail: 704, leadW: 170 })] };
    }
    if (lv === 2) {
      const ask = mix(deal([['cirkel', 'kvadrat', 'rektangel', 'cirkel'], ['kvadrat', 'cirkel', 'kvadrat', 'rektangel'], ['rektangel', 'kvadrat', 'cirkel', 'kvadrat']], 1, 'aftryk')[0]), at = spots(4, 3), used = new Set();
      const RIGHT = { cirkel: ['dåse', 'kegle', 'tromme', 'spand'], kvadrat: ['terning', 'pyramide', 'mælkekarton'], rektangel: ['mursten'] }, WRONG = { cirkel: ['terning', 'mursten', 'pyramide', 'mælkekarton'], kvadrat: ['kegle', 'tromme', 'dåse', 'spand'], rektangel: ['kegle', 'pyramide', 'terning'] };
      return { html: [rows(ask.map((s, i) => { const r = pick(RIGHT[s].filter((x) => !used.has(x)).length ? RIGHT[s].filter((x) => !used.has(x)) : RIGHT[s]); used.add(r); const w = mix(WRONG[s]).slice(0, 2); return { say: `På papiret er der ${s === 'cirkel' ? 'en cirkel' : 'et ' + s}. Hvilken ting har lavet aftrykket? Sæt ring om den.`, key: `${s}: ${r}`, fact: { t: 'print', s }, lead: (w0, h) => FLAT[s](Math.min(110, h)), opts: seat(r, w, at[i]).map((x) => dOpt(x, x === r, (w1, h) => byW(x)[3](Math.min(w1, h, 110)))) }; }), { avail: 704, leadW: 160 })] };
    }
    const S3 = { terning: 'wuerfel', kugle: 'kugel', cylinder: 'zylinder', kegle: 'kegel', kasse: 'quader', pyramide: 'pyramide' };
    const R3 = [['Jeg har ingen hjørner og ingen kanter. Jeg kan trille i alle retninger.', 'kugle'], ['Min bund er rund, og øverst har jeg en spids.', 'kegle'], ['Alle mine sider er lige store kvadrater.', 'terning'], ['Jeg kan stemple en cirkel i begge ender. Jeg kan også trille.', 'cylinder'], ['Min bund er et kvadrat. Mine sider er trekanter, og de mødes i en spids.', 'pyramide'], ['Jeg kan stemple et rektangel. Jeg har ingen trekanter og ingen cirkler.', 'kasse']];
    const L = deal(R3, 4, 'gaade'), at = spots(4, 3);
    return { html: [rows(L.map(([q, r], i) => ({ say: q + ' Hvem er jeg?', key: r, fact: { t: 'riddle' }, opts: seat(r, mix(Object.keys(S3).filter((x) => x !== r && !(r === 'kasse' && x === 'terning'))).slice(0, 2), at[i]).map((x) => dOpt(x, x === r, (w, h) => solid(S3[x], Math.min(w, h, 112)))) })), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-153: blocks k (rød klods), b (lang blå klods), l (grøn plade), p (gul søjle), d (orange tag) */
const BN = { k: ['rød klods', 'røde klodser'], b: ['lang blå klods', 'lange blå klodser'], l: ['grøn plade', 'grønne plader'], p: ['gul søjle', 'gule søjler'], d: ['orange tag', 'orange tage'] };
const B1 = [[['k', 0, 0], ['k', 2, 0], ['l', 0, 1]], [['b', 0, 0], ['k', 0, 1], ['k', 1, 1]], [['k', 0, 0], ['k', 0, 1], ['k', 0, 2]], [['b', 0, 0], ['d', 0, 1], ['k', 2, 0]], [['l', 0, 0], ['k', 1, 1], ['k', 1, 2]], [['p', 0, 0], ['p', 2, 0], ['l', 0, 2]], [['k', 0, 0], ['k', 1, 0], ['d', 0, 1]], [['b', 0, 0], ['b', 0, 1], ['k', 2, 0]], [['p', 0, 0], ['k', 1, 0], ['k', 2, 0]], [['l', 0, 0], ['b', 0, 1], ['k', 2, 1]]];
const B2 = [[['k', 0, 0], ['k', 2, 0], ['l', 0, 1], ['k', 1, 2]], [['p', 0, 0], ['p', 2, 0], ['l', 0, 2], ['d', 0.5, 3]], [['b', 0, 0], ['k', 2, 0], ['b', 0, 1], ['k', 2, 1], ['k', 0, 2]], [['l', 0, 0], ['k', 0, 1], ['k', 2, 1], ['l', 0, 2], ['k', 1, 3]], [['k', 0, 0], ['k', 1, 0], ['d', 0, 1], ['p', 2, 0], ['k', 3, 0]], [['b', 0, 0], ['b', 2, 0], ['k', 0, 1], ['k', 3, 1], ['b', 1, 1]], [['p', 0, 0], ['k', 1, 0], ['k', 1, 1], ['b', 0, 2], ['k', 2, 0]], [['l', 0, 0], ['p', 0, 1], ['p', 2, 1], ['l', 0, 3], ['k', 1, 1]]];
/** a block fits a hole when it has the measures of the block that belongs there, also turned on its side; a roof fits only a roof's hole */
const fits = (k, r) => { const a = A.KL[k], b = A.KL[r]; return (k === 'd') === (r === 'd') && ((a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0])); };
const cnt = (B, k) => B.filter((b) => b[0] === k).length;
const bpic = (B, w, h) => { const bw = Math.max(...B.map((b) => b[1] + A.KL[b[0]][0])), bh = Math.max(...B.map((b) => b[2] + A.KL[b[0]][1])); return A.bouw(B, Math.floor(Math.min((w - 18) / bw, (h - 14) / bh)), {}); };
const sameB = (a, b) => JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort());
PAGES['K-153'] = {
  mode: 'byg', title: 'Byg efter billedet',
  how: {
    1: 'Barnet bygger det samme med rigtige klodser. Sig højt, hvor klodserne er: oven på, under, ved siden af. Find så det lille billede, der er magen til det store. Har I ikke klodser i de farver, er det nok, at formen passer.',
    2: 'Barnet ser på billedet og tæller, hvor mange klodser af hver slags der skal bruges. Barnet sætter ring om tallet, henter klodserne og bygger.',
    3: 'Der mangler én klods, hvor den stiplede linje er. Barnet sætter ring om den klods, der passer i hullet, og bygger det hele bagefter.',
  },
  need: 'Klodser: små og lange, plader, søjler og tage.',
  talk: { 1: 'Hvilken klods lagde du først? Kan du begynde med den øverste?', 2: 'Stil en klods foran det, du har bygget, og en bagved. Hvilken kan du se?', 3: 'Fortæl en ven, hvordan du byggede: Hvad er nederst, hvad er oven på, og hvad er ved siden af?' },
  fn(lv) {
    if (lv === 1) {
      const [m, x, y, z] = deal(B1, 4, 'talo'), at = spots(1, 3)[0];
      const top = look(`<div data-dm-model='${JSON.stringify(m)}'>${bpic(m, 420, 325)}</div>`, 355); say('Byg det, du ser på det store billede.');
      const o = seat(m, [x, y, z].filter((b) => !sameB(b, m)).slice(0, 2), at);
      return { html: [top, rows([{ say: 'Hvilket lille billede er magen til det store? Sæt ring om det.', key: `det ${['første', 'midterste', 'sidste'][at]} billede`, fact: { t: 'same' }, opts: o.map((b) => dOpt(JSON.stringify(b), b === m, (w, h) => bpic(b, w, h))) }], { avail: 180 }), flex(m.map((b) => A.los(b[0], 40)), 26, `width:${W}px;height:110px;background:#F7F1E3;border-radius:14px`)] };
    }
    if (lv === 2) {
      const m = deal(B2, 1, 'talo')[0], kinds = mix([...new Set(m.map((b) => b[0]))]).slice(0, 2), at = spots(2, 3);
      say('Byg det, du ser på billedet.'); return { html: [look(`<div data-dm-model='${JSON.stringify(m)}'>${bpic(m, 460, 350)}</div>`, 380), rows(kinds.map((k, i) => ({ say: `Hvor mange ${BN[k][1]} skal du bruge?`, key: `${cnt(m, k)} ${BN[k][cnt(m, k) === 1 ? 0 : 1]}`, fact: { t: 'blocks', k }, lead: () => A.los(k, k === 'l' ? 40 : 46), opts: numOpts(cnt(m, k), 3, at[i], 1, 5) })), { avail: 290, leadW: 170 })] };
    }
    const L = deal(B2, 3, 'talo'), at = spots(3, 3), gaps = until(() => { const g = L.map((m) => ri(0, m.length - 1)); return new Set(L.map((m, i) => m[g[i]][0])).size === 3 ? g : null; });
    /* fix round: the choices of two rows, and another building in copy 4 (a green plate on two red blocks) */
    const lv3 = { 2: { 0: ['k', 'd'] }, 4: { 1: ['k', 'l'], 2: ['k', 'd'] } }[page().v]; if (page().v === 4) { L[2] = [['l', 0, 0], ['k', 0, 1], ['k', 2, 1], ['l', 0, 2]]; gaps[2] = 3; }
    return { html: [rows(L.map((m, i) => { const g = gaps[i], r = m[g][0], w = (lv3 && lv3[i]) || mix(['k', 'b', 'l', 'p', 'd'].filter((k) => k !== r)).filter((k) => !fits(k, r)).slice(0, 2); return { say: 'Hvilken klods mangler? Sæt ring om den, og byg det hele.', key: BN[r][0], fact: { t: 'gap', r, h: A.KL[r] }, lead: (w0, h) => A.bouw(m, Math.floor(Math.min((w0 - 18) / Math.max(...m.map((b) => b[1] + A.KL[b[0]][0])), (h - 14) / Math.max(...m.map((b) => b[2] + A.KL[b[0]][1])))), { gap: g }), opts: seat(r, w, at[i]).map((k) => dOpt(BN[k][0], k === r, () => A.los(k, 32))) }; }), { avail: 704, leadW: 234 })] };
  },
};

/* ------------------------------------------------------------------ K-154 */
const stick = (px) => svg(100, 100, `<path d="M22 84 L74 20 M50 50 L72 52 M60 38 L58 20" stroke="#5E3E26" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M22 84 L74 20 M50 50 L72 52 M60 38 L58 20" stroke="#9A6A3E" stroke-width="7.5" stroke-linecap="round" fill="none"/>`, { px });
const NAT = { k: ['kogle', (px) => pic('miscellaneous/pinecone', px)], l: ['blad', (px) => pic('spring/leaf', px)], s: ['sten', (px) => FA.sten(px)], t: ['pind', stick], a: ['agern', (px) => pic('miscellaneous/acorn', px)], m: ['muslingeskal', (px) => pic('beach/seashell', px)] };
const PATT = { 1: ['ab'], 2: ['aab', 'abb'], 3: ['abc', 'abcb', 'aabc'] };
const strip = (seq, open, h, key) => { const n = seq.length, w = Math.floor((W - (n - 1) * 7) / n); return `<div data-dm-task="1" data-dm-pattern="${seq.join('')}" data-dm-hidden="${open}" style="display:flex;gap:7px;width:${W}px">${seq.map((c, i) => (i >= n - open ? `<div class="dm-draw" data-dm-draw="1" style="width:${w}px;height:${h}px"></div>` : `<div class="dm-o" style="width:${w}px;height:${h}px">${NAT[c][1](Math.min(w - 10, h - 10, 86))}</div>`)).join('')}</div>`; };
PAGES['K-154'] = {
  mode: 'naturmoenster', title: 'Kogle, blad, kogle, blad: læg dit eget mønster',
  how: {
    1: 'Barnet lægger rigtige ting oven på billederne og siger navnene højt. Så lægger barnet mønsteret videre i de tomme felter. Har I ingen ting fra naturen, kan mønsteret tegnes.',
    2: 'Barnet siger mønsteret højt og finder det sted, hvor det begynder forfra. Så lægger eller tegner barnet det videre i de tomme felter.',
    3: 'Barnet finder den del, der bliver ved med at komme igen, og lægger eller tegner mønsteret videre. Til sidst laver barnet sit eget mønster, og en ven lægger det videre.',
  },
  need: 'Ting fra skoven, stranden eller skolegården: kogler, blade, sten, pinde, agern og muslingeskaller.',
  talk: { 1: 'Hvilke to ting skiftes I til at lægge? Hvordan ved du, hvad der kommer nu?', 2: 'Lav mønsteret om til lyde: Den ene ting er et klap, den anden er et tramp. Kan I høre, at det begynder forfra?', 3: 'Hvordan ser mønsteret ud, hvis du bytter den ene ting ud med noget andet alle steder?' },
  fn(lv) {
    const open = lv === 1 ? 2 : 3, m = 3, h = lv === 1 ? 134 : 130, S = many(m, (i) => { const f = PATT[lv][(i + page().v) % PATT[lv].length], q = mix(Object.keys(NAT)).slice(0, new Set(f).size), s = Array.from({ length: 2 * f.length + open }, (_, j) => q['abc'.indexOf(f[j % f.length])]); return { s, f }; }, (x) => x.s.join(''));
    const L = S.map((x, i) => { page().lab = ['Første mønster', 'Andet mønster', 'Tredje mønster'][i]; say(x.s.slice(0, -open).map((c) => NAT[c][0]).join(', ') + ' … Hvad kommer så?'); note(x.s.slice(-open).map((c) => NAT[c][0]).join(', ')); return strip(x.s, open, h); }); page().lab = '';
    say('Lav dit eget mønster i den nederste række.'); const own = lv === 1 ? 6 : 8, w = Math.floor((W - (own - 1) * 7) / own);
    return { html: [...L, cap('Mit eget mønster'), `<div style="display:flex;gap:7px;width:${W}px;margin-top:-6px">${Array.from({ length: own }, () => `<div class="dm-draw" data-dm-draw="1" style="width:${w}px;height:${lv === 1 ? 168 : 170}px;border-color:${T.teal}"></div>`).join('')}</div>`], key: 'Barnets eget mønster er rigtigt, når den samme del kommer mindst to gange.' };
  },
};

/* ------------------------------------------------------------------ K-958 */
const DIR = { R: [1, 0, 'til højre'], L: [-1, 0, 'til venstre'], U: [0, -1, 'op'], D: [0, 1, 'ned'] };
const gridPic = (n, s, items, o = {}) => { let b = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) b += `<rect x="${3 + c * s}" y="${3 + r * s}" width="${s}" height="${s}" fill="${o.start && o.start[0] === c && o.start[1] === r ? '#FFF0B8' : '#FFFFFF'}" stroke="#A9B4BC" stroke-width="2"/>`; for (const [c, r, p] of items) b += p === 'sten' ? `<g transform="translate(${3 + c * s + 4} ${3 + r * s + 1}) scale(${(s - 8) / 100})">${FA.STEN}</g>` : `<image href="${K.src(p)}" x="${3 + c * s + 4}" y="${3 + r * s + 4}" width="${s - 8}" height="${s - 8}"/>`; return svg(n * s + 6, n * s + 6, b + `<rect x="3" y="3" width="${n * s}" height="${n * s}" fill="none" stroke="${INK}" stroke-width="3"/>`, { fact: o.fact }); };
const arrow = (d, px) => A.pijl(d, px).replace('<svg', `<svg data-dm-arrow="${d}"`);
const go = (s, w) => w.reduce(([c, r], d) => [c + DIR[d][0], r + DIR[d][1]], s);
const walk = (n, k, tries) => until(() => { const s = [ri(0, n - 1), ri(0, n - 1)], w = [], seen = [s.join()]; let p = s; for (let i = 0; i < k; i++) { const o = mix(Object.keys(DIR)).find((d) => { const q = go(p, [d]); return q[0] >= 0 && q[1] >= 0 && q[0] < n && q[1] < n && !seen.includes(q.join()); }); if (!o) return null; w.push(o); p = go(p, [o]); seen.push(p.join()); } if (new Set(w).size < 2) return null; return { s, w, e: p, seen }; });
/** level 3: the stones lie on the direct way, so the bee must choose another one; the way of the key is a shortest one with the fewest turns */
const way = (m, s, e, stones) => { const no = new Set(stones.map(String)); let L = [[s, []]]; const seen = new Map([[String(s), 0]]); for (let n = 0; n < 12; n++) { const nx = []; for (const [p, w] of L) for (const d of Object.keys(DIR)) { const q = go(p, [d]); if (q[0] < 0 || q[1] < 0 || q[0] >= m || q[1] >= m || no.has(String(q)) || (seen.has(String(q)) && seen.get(String(q)) <= n)) continue; seen.set(String(q), n + 1); nx.push([q, [...w, d]]); } const hit = nx.filter((x) => String(x[0]) === String(e)); if (hit.length) return hit.map((x) => x[1]).sort((a, b) => turns(a) - turns(b))[0]; const by = new Map(); nx.forEach((x) => { const k = String(x[0]); if (!by.has(k)) by.set(k, []); by.get(k).push(x); }); L = [...by.values()].flat(); } return null; };
const turns = (w) => w.filter((d, i) => i && d !== w[i - 1]).length;
/** the fields of the two ways with one corner (or of the straight way) */
const direct = (s, e) => [[e[0], s[1]], [s[0], e[1]]].map((b) => { const o = []; let [x, y] = s; for (const q of [b, e]) while (x !== q[0] || y !== q[1]) { x += Math.sign(q[0] - x); y += Math.sign(q[1] - y); o.push(String([x, y])); } return o.filter((z) => z !== String(e)); });
const blocked = (R, m, k) => { const ways = direct(R.s, R.e), all = []; for (let c = 0; c < m; c++) for (let r = 0; r < m; r++) if (String([c, r]) !== String(R.s) && String([c, r]) !== String(R.e)) all.push([c, r]); const far = Math.abs(R.s[0] - R.e[0]) + Math.abs(R.s[1] - R.e[1]);
  return until(() => { const st = mix(all).slice(0, k), at = st.map(String); if (!ways.every((w) => w.some((z) => at.includes(z)))) return null; const w = way(m, R.s, R.e, st); return w && w.length <= 10 && (w.length > far || turns(w) > 1) ? { R: { ...R, w }, stones: st } : null; }, 'stones'); };
const BEE = 'insects and bugs/bee';
const GOAL = [['flowers/sunflower', 'solsikke', 'solsikken'], ['flowers/tulip', 'tulipan', 'tulipanen'], ['flowers/rose', 'rose', 'rosen'], ['fruits/apple', 'æble', 'æblet'], ['fruits/strawberry', 'jordbær', 'jordbærret'], ['spring/leaf', 'blad', 'bladet'], ['fruits/pear', 'pære', 'pæren'], ['fruits/banana', 'banan', 'bananen'], ['vegetables/carrot', 'gulerod', 'guleroden']];
PAGES['K-958'] = {
  mode: 'pileveje', title: 'Pileveje: vis bien vej',
  how: {
    1: 'Barnet sætter fingeren på bien og rykker ét felt for hver pil. Sig retningen højt: op, ned, til venstre, til højre. Barnet sætter ring om det, bien kommer hen til.',
    2: 'Der mangler én pil i vejen. Barnet følger vejen med fingeren, finder ud af, hvilken vej bien mangler at flyve, og sætter ring om den pil, der passer.',
    3: 'Barnet finder selv på en vej uden om stenene og tegner pilene i felterne. En ven prøver vejen: Vennen følger kun pilene med fingeren. Kommer bien ikke frem, retter I vejen sammen.',
  },
  need: { 1: 'En blyant. Leg det først på gulvet: Et barn siger retningen, og et andet går fra flise til flise.', 2: 'En blyant og måske en lille brik, som barnet kan flytte.', 3: 'En blyant, et viskelæder og en ven, der prøver vejen.' },
  talk: { 1: 'Hvad sker der, hvis to af pilene bytter plads?', 2: 'Hvordan fandt du ud af, hvilken pil der manglede?', 3: 'Kom bien frem første gang? Hvad rettede I?' },
  fn(lv) {
    const n = 4, H = Array(3).fill([BEE, 'bien']);
    if (lv < 3) {
      const at = spots(3, 3), k = lv === 1 ? 3 : 4, s = 46;
      return { html: [rows(H.map((h, i) => {
        const L5 = lv === 2 && page().v === 5 ? ['R', 'D', 'L'][i] : null, hole = [], R = until(() => { const q = walk(n, k); if (!L5) return q; const j = q.w.findIndex((d, x) => x && d === L5); if (j < 1) return null; hole.push(j); return q; }), free = []; for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) if (!R.seen.includes([c, r].join())) free.push([c, r]);
        const G = lv === 1 ? deal(GOAL, 9, 'maali').slice(i * 3, i * 3 + 3) : deal(GOAL, 3, 'maali' + i), gone = lv === 2 ? (L5 ? hole[hole.length - 1] : ri(1, k - 1)) : -1;
        if (lv === 1) { const wr = mix(free).slice(0, 2), its = [[...R.s, h[0]], [...R.e, G[0][0]], [...wr[0], G[1][0]], [...wr[1], G[2][0]]]; return { say: 'Følg pilene fra bien. Hvor kommer bien hen?', key: G[0][1], fact: { t: 'route', s: R.s, w: R.w, at: [[...R.e, G[0][1]], [...wr[0], G[1][1]], [...wr[1], G[2][1]]] }, lead: () => colm([flex(R.w.map((d) => arrow(d, 34)), 5), gridPic(n, s - 6, its, { start: R.s })], 8), opts: seat(G[0], [G[1], G[2]], at[i]).map((g) => pOpt(g[0], g[1], g === G[0], 84)) }; }
        const right = R.w[gone], wr = mix(Object.keys(DIR).filter((d) => d !== right)).slice(0, 2);
        return { say: `Bien skal hen til ${G[0][2]}. Hvilken pil mangler?`, key: DIR[right][2], fact: { t: 'missing', s: R.s, w: R.w.map((d, j) => (j === gone ? '?' : d)), e: R.e }, lead: () => colm([flex(R.w.map((d, j) => (j === gone ? `<span class="dm-b" style="width:36px;height:36px;border-style:dashed"></span>` : arrow(d, 34))), 5), gridPic(n, s - 6, [[...R.s, h[0]], [...R.e, G[0][0]]], { start: R.s })], 8), opts: seat(right, wr, at[i]).map((d) => dOpt(DIR[d][2], d === right, () => arrow(d, 62))) };
      }), { avail: 700, leadW: 220 })] };
    }
    const G = deal(GOAL, 2, 'maali'), m = 5;
    const Q = [0, 1].map((i) => { const R = walk(m, i ? 6 : 5), dist = Math.abs(R.s[0] - R.e[0]) + Math.abs(R.s[1] - R.e[1]); if (dist < 3) return null; return R; });
    for (const i of [0, 1]) while (!Q[i]) { const R = walk(m, i ? 6 : 5); if (Math.abs(R.s[0] - R.e[0]) + Math.abs(R.s[1] - R.e[1]) >= 3) Q[i] = R; }
    return { html: Q.map((R0, i) => { const { R, stones } = blocked(R0, m, 3 + i);
      page().lab = ['Øverste bane', 'Nederste bane'][i]; say(`Vis bien vej til ${G[i][2]}. Gå uden om stenene. Tegn én pil i hvert felt.`); note('for eksempel ' + R.w.map((d) => DIR[d][2]).join(', '));
      return `<div class="dm-row" data-dm-task="1"${fact({ t: 'own', s: R.s, e: R.e, w: R.w, stones, m })} style="height:345px;align-items:center;gap:18px;padding:10px">${gridPic(m, 58, [[...R.s, H[i][0]], [...R.e, G[i][0]], ...stones.map((x) => [...x, 'sten'])], { start: R.s })}<div style="flex:1 1 0;display:grid;grid-template-columns:repeat(4,64px);gap:12px;justify-content:center">${Array.from({ length: 12 }, () => `<span class="dm-b" data-dm-free="1" style="width:64px;height:64px"></span>`).join('')}</div></div>`; }), key: 'En anden vej er også rigtig, når den går uden om stenene og når frem. Der må gerne være tomme felter til overs.' };
  },
};
module.exports = { PAGES, FLAT, solid, gridPic, arrow, frame, arr };
