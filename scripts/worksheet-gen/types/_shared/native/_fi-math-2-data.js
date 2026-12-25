/**
 * _fi-math-2-data.js: tables, surveys and charts (batch fi-math-2, 2026-12-24).
 *   taulukko G2-940 · kysely G2-971 (2. luokka)      tutkimus G3-632 · kaksisuuntainen G3-183 (3. luokka)
 * All results on these pages are invented; the pages for the teacher say so.
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, read, box, eq, choice, lines, mid, svg, shows, taulu, ri, shuffle, many, kopio, spot, joo, seat, note, page } = K;
const { pylvaat } = G, sum = (l) => l.reduce((a, b) => a + b, 0), KEKS = 'Sivun tulokset on keksitty harjoitusta varten.';
const vapaa = (w, h = 36) => box(null, { w, h });
/** the counts differ, so that « eniten » and « vähiten » have one answer */
const luvut = (n, a, b, lo = 0, hi = 999) => many(1, () => { const l = Array.from({ length: n }, () => ri(a, b)); return new Set(l).size < n || sum(l) < lo || sum(l) > hi ? null : l; }, (x) => x.join())[0];

/* ------------------------------------------------------------------ G2-940 */
const T1 = [{ t: 'Luokkien lemmikit', r: ['kissoja', 'koiria', 'kaneja'], g: ['Montako kissaa', 'Montako koiraa', 'Montako kania'], c: ['2A', '2B', '2C'], ci: ['luokalla 2A', 'luokalla 2B', 'luokalla 2C'], y: 'lemmikkiä', v: 'on' }, { t: 'Lainatut kirjat', r: ['tarinakirjoja', 'tietokirjoja', 'sarjakuvia'], g: ['Montako tarinakirjaa', 'Montako tietokirjaa', 'Montako sarjakuvaa'], c: ['ma', 'ti', 'ke'], ci: ['maanantaina', 'tiistaina', 'keskiviikkona'], y: 'kirjaa', v: 'lainattiin' }, { t: 'Retken eväät', r: ['omenoita', 'banaaneja', 'päärynöitä'], g: ['Montako omenaa', 'Montako banaania', 'Montako päärynää'], c: ['2A', '2B', '2C'], ci: ['luokalla 2A', 'luokalla 2B', 'luokalla 2C'], y: 'hedelmää', v: 'on' }, { t: 'Metsäretken löydöt', r: ['käpyjä', 'lehtiä', 'kiviä'], g: ['Montako käpyä', 'Montako lehteä', 'Montako kiveä'], c: ['2A', '2B', '2C'], ci: ['luokalla 2A', 'luokalla 2B', 'luokalla 2C'], y: 'löytöä', v: 'on' }, { t: 'Koulun myyjäiset', r: ['pullia', 'keksejä', 'sämpylöitä'], g: ['Montako pullaa', 'Montako keksiä', 'Montako sämpylää'], c: ['pe', 'la', 'su'], ci: ['perjantaina', 'lauantaina', 'sunnuntaina'], y: 'leivonnaista', v: 'myytiin' }];
/** the whole question to one cell */
const kys = (A, i, j) => (A.v === 'on' ? `${A.g[i]} ${A.ci[j]} on?` : `${A.g[i]} ${A.v} ${A.ci[j]}?`);
const datat = (A, M) => ({ taulu: M, rivit: A.r, sarakkeet: A.c });
const Tt = (A, M, o = {}) => mid(taulu([[A.t, ...A.c], ...A.r.map((x, i) => [x, ...M[i]])], { side: 1, w: o.w || 520, h: o.h || 42, fact: datat(A, M) }));
const taulukko = {
  mode: 'taulukko', title: 'Taulukko: rivi, sarake ja oma kysymys',
  how: {
    1: 'Rivi kulkee vasemmalta oikealle ja sarake ylhäältä alas. Lapsi kuljettaa yhtä sormea riviä ja toista saraketta pitkin, kunnes sormet kohtaavat.',
    2: 'Lapsi lukee ensin diagrammin otsikon ja akselit. Vasta sitten verrataan pylväiden korkeuksia.',
    3: 'Hyvään kysymykseen löytyy vastaus taulukosta tai laskemalla sen luvuilla. Kokeilkaa kysymyksiä parin kanssa.',
  },
  know: `Rivi on vaakasuora ja sarake pystysuora. ${KEKS}`,
  fn(level) {
    const A = T1[(page().v + level) % 5];
    if (level === 1) {
      const M = many(3, () => luvut(3, 2, 14), (x) => x.map((z) => 'a' + z)), r = ri(0, 2), c = ri(0, 2);
      const p1 = part(`Väritä siniseksi rivi ”${A.r[r]}” ja keltaiseksi sarake ”${A.c[c]}”.`, () => { note(`sininen: ${A.r[r]}, ${M[r].join(', ')}; keltainen: ${A.c[c]}, ${M.map((x) => x[c]).join(', ')}`); return Tt(A, M, { h: 48 }); });
      const Q = many(4, () => [ri(0, 2), ri(0, 2)], (x) => x.join('-'));
      const p2 = part('Etsi vastaus taulukosta.', () => cols(Q.map(([i, j], k) => card([lab(k), text(kys(A, i, j), { w: 210 }), eq(`[${M[i][j]}]`, { plain: 1, w: 48, why: `${M[i][j]} = ${M[i][j]}` })], { h: 68, st: 'padding:7px 9px;justify-content:space-between' })), 2));
      const a = ri(0, 2), b = ri(0, 2);
      const p3 = part('Laske taulukon luvuilla.', () => col([card([lab(0), text(`Rivi ”${A.r[a]}”: paljonko luvut ovat yhteensä?`, { w: 420 }), eq(`[${sum(M[a])}]`, { plain: 1, w: 52, why: `${M[a].join(' + ')} = ${sum(M[a])}` })], { h: 54 }), card([lab(1), text(`Sarake ”${A.c[b]}”: paljonko luvut ovat yhteensä?`, { w: 420 }), eq(`[${sum(M.map((x) => x[b]))}]`, { plain: 1, w: 52, why: `${M.map((x) => x[b]).join(' + ')} = ${sum(M.map((x) => x[b]))}` })], { h: 54 })], 7));
      const p4 = part('Kumpi sana sopii? Ympyröi.', () => cols((K.joo(0, 1, 'rs') ? [1, 0] : [0, 1]).map((q) => [['Se kulkee ylhäältä alas.', 'sarake'], ['Se kulkee vasemmalta oikealle.', 'rivi']][q]).map(([t, k], i) => card([lab(i), col([text(t), choice(['rivi', 'sarake'], k, { w: 84, fact: { sana: t } })], 6)], { st: 'padding:8px 9px' })), 2));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const L = [['ma', 'ti', 'ke', 'to', 'pe'], ['maanantaina', 'tiistaina', 'keskiviikkona', 'torstaina', 'perjantaina']], V = luvut(5, 2, 9), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V)), W = [['Hiihtolenkit', 'lenkkien määrä', 'lenkkiä', 'hiihdettiin'], ['Luetut kirjat', 'kirjojen määrä', 'kirjaa', 'luettiin'], ['Koulun kadonneet lapaset', 'lapasten määrä', 'lapasta', 'katosi'], ['Kerätyt pullot', 'pullojen määrä', 'pulloa', 'kerättiin'], ['Kahvilan pullat', 'pullien määrä', 'pullaa', 'myytiin']][page().v % 5];
      const p1 = part(`Lue pylväsdiagrammi: ${W[0]}.`, () => { page().printed.push(...V.map(String)); return mid(pylvaat(V, L[0], { x: 'viikonpäivä', y: W[1], bw: 78, rh: 18, top: 10 })); });
      const p2 = part('Ympyröi oikea vastaus.', () => col([card([lab(0), text('Mitä pystyakseli kertoo?', { w: 210 }), choice(seat(W[1], ['viikonpäivän', 'kellonajan'], spot(0, 3, 'a')), W[1], { gap: 6, fs: 16, fact: { akseli: 'y' } })], { h: 48, st: 'padding:6px 10px' }), card([lab(1), text('Mikä pylväs on korkein?', { w: 210 }), choice(L[0], L[0][mx], { w: 58, gap: 6, fact: { korkein: V } })], { h: 48, st: 'padding:6px 10px' })], 6));
      const [a, b] = many(1, () => { const q = shuffle([0, 1, 2, 3, 4]).slice(0, 2); return V[q[0]] > V[q[1]] && !(q[0] === mx && q[1] === mn) ? q : null; })[0];
      const p3 = part('Lue diagrammia ja laske.', () => col([card([lab(0), text(`Kuinka monta ${W[2]} enemmän ${W[3]} ${L[1][a]} kuin ${L[1][b]}?`, { w: 440 }), eq(`[${V[a]}] − [${V[b]}] = [${V[a] - V[b]}]`, { w: 42, fs: 20 })], { h: 56, st: 'padding:7px 10px' }), card([lab(1), text(`Kuinka monta ${W[2]} ${W[3]} koko viikolla?`, { w: 440 }), eq(`[${sum(V)}]`, { plain: 1, w: 52, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 56, st: 'padding:7px 10px' })], 7));
      const p4 = part('Kirjoita oma kysymys, johon diagrammi vastaa. Vastaa siihen.', () => col([lines(1, 'Kysymys:', 'esimerkiksi: Minä päivänä määrä oli pienin?'), lines(1, 'Vastaus:', `esimerkin vastaus: ${L[1][mn]}`)], 2));
      return { html: [p1, p2, p3, p4] };
    }
    const M = many(3, () => luvut(3, 3, 19), (x) => x.map((z) => 'a' + z)), i = ri(0, 2), tot = sum(M[i]);
    const p1 = part('Tutki taulukkoa.', () => Tt(A, M, { h: 38 }));
    const S = many(1, () => { const a = ri(0, 2), b = ri(0, 2); return a === i ? null : [a, b, sum(M.map((x) => x[b]))]; })[0];
    const p2 = part('Tässä on vastaus. Mikä kysymys siihen sopii? Kirjoita.', () => col([card(col([row([lab(0), text(`Vastaus: ${M[S[0]][S[1]]} ${A.y}`)], 6), lines(1, 'Kysymys:', kys(A, S[0], S[1]), 630)], 2)), card(col([row([lab(1), text(`Vastaus: ${tot} ${A.y}`)], 6), lines(1, 'Kysymys:', `Paljonko rivin ”${A.r[i]}” luvut ovat yhteensä?`, 630)], 2))], 8));
    const [q1, q2] = many(1, () => { const q = shuffle([0, 1, 2]).slice(0, 2), s = q.map((x) => sum(M.map((r) => r[x]))); return s[0] > s[1] ? q : null; })[0], s1 = sum(M.map((r) => r[q1])), s2 = sum(M.map((r) => r[q2]));
    const p3 = part('Vertaa sarakkeita.', () => card(col([text(`Kuinka paljon enemmän sarakkeessa ”${A.c[q1]}” on yhteensä kuin sarakkeessa ”${A.c[q2]}”?`, { w: 640 }), eq(`[${s1}] − [${s2}] = [${s1 - s2}]`, { w: 54, why: `${M.map((r) => r[q1]).join(' + ')} = ${s1}` })], 8), { st: 'padding:10px 12px' }));
    const p4 = part('Kirjoita taulukosta kaksi omaa kysymystä. Anna ne parille.', () => col([lines(1, '1.', 'kysymykseen löytyy vastaus taulukosta tai laskemalla sen luvuilla'), lines(1, '2.')], 5));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-971 */
/** tukkimiehen kirjanpito: every fifth stroke lies across the four before it */
const tukki = (n) => { let b = '', x = 5; for (let i = 0; i < n; i++) { if (i % 5 === 4) { b += G.line(x - 34, 24, x - 2, 6, { w: 2.2 }); x += 9; } else { b += G.line(x, 4, x, 26, { w: 2.2 }); x += 8; } } return shows(svg(Math.max(20, x + 4), 30, b, { attr: ' data-lcs-prim="sk-art"' }), { tukki: n }); };
const KY = [{ q: 'Mitä leikit välitunnilla mieluiten?', o: ['hippa', 'jalkapallo', 'hyppynaru', 'piilonen'], t: 'Välituntileikki' }, { q: 'Mikä on lempivuodenaikasi?', o: ['kevät', 'kesä', 'syksy', 'talvi'], t: 'Lempivuodenaika' }, { q: 'Miten tulet kouluun?', o: ['kävellen', 'pyörällä', 'bussilla', 'autolla'], t: 'Koulumatka' }, { q: 'Mikä on lempihedelmäsi?', o: ['omena', 'banaani', 'päärynä', 'appelsiini'], t: 'Lempihedelmä' }, { q: 'Mitä soitinta haluaisit soittaa?', o: ['kitara', 'piano', 'rummut', 'huilu'], t: 'Soitin' }];
const kysely = {
  mode: 'kysely', title: 'Oma kysely: mitä diagrammi kertoo?',
  how: {
    1: 'Laskekaa viivat viisi kerrallaan: vino viiva on joka viides. Lapsi värittää pylväät alhaalta ylöspäin.',
    2: 'Kysy jokaisesta lauseesta: mistä kohdasta diagrammia sen näkee? Diagrammi kertoo määrät, mutta ei syitä.',
    3: 'Lapsi kysyy vähintään kymmeneltä ihmiseltä ja vetää yhden viivan jokaisesta vastauksesta. Jokainen vastaa vain kerran.',
  },
  know: `Kyselyssä kaikilta kysytään sama kysymys, ja vastausvaihtoehdot sovitaan etukäteen. ${KEKS}`,
  fn(level) {
    const Y = KY[(page().v + level) % 5];
    if (level === 1) {
      const V = luvut(4, 2, 9, 18, 26);
      const p1 = part(`Luokassa kysyttiin: ”${Y.q}” Laske viivat.`, () => mid(taulu([[Y.t, 'Vastaukset', 'Lukumäärä'], ...Y.o.map((o, i) => { page().lab = ''; return [o, tukki(V[i]), eq(`[${V[i]}]`, { plain: 1, w: 50, h: 32, key: `${o} ${V[i]}`, why: `${V[i]} = ${V[i]}` })]; })], { w: 620, h: 44, cw: [200, 220, 200] })));
      const p2 = part('Väritä pylväät.', () => { note(`pylväiden korkeudet: ${Y.o.map((o, i) => `${o} ${V[i]}`).join(', ')}`); return mid(pylvaat(V, Y.o, { tyhja: 1, bw: 108, rh: 19, top: 10, y: 'vastausten määrä' })); });
      const mx = V.indexOf(Math.max(...V)), p3 = part('Mitä diagrammi kertoo?', () => col([card([lab(0), text('Mikä sai eniten vastauksia?', { w: 214 }), choice(Y.o, Y.o[mx], { gap: 6, fs: 16, fact: { eniten: V } })], { h: 48, st: 'padding:6px 9px' }), card([lab(1), text('Montako oppilasta vastasi?', { w: 214 }), eq(`[${sum(V)}]`, { plain: 1, w: 52, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 48, st: 'padding:6px 9px' })], 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const V = luvut(4, 2, 10, 18, 27), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V));
      const p1 = part(`Kyselyssä kysyttiin: ”${Y.q}” Lue diagrammi.`, () => { page().printed.push(...V.map(String)); return mid(pylvaat(V, Y.o, { bw: 108, rh: 18, top: 11, y: 'vastausten määrä' })); });
      const [a, b] = many(1, () => { const q = shuffle([0, 1, 2, 3]).slice(0, 2); return V[q[0]] > V[q[1]] ? q : null; })[0], d = V[a] - V[b], t1 = joo(0, 4, 'd'), t2 = joo(1, 4, 'd'), t3 = !(t1 || t2) || kopio([1, 0, 1, 0, 1]);
      const ST = [[t1 ? `”${Y.o[mx]}” sai eniten vastauksia.` : `”${Y.o[mn]}” sai eniten vastauksia.`, t1 ? 'totta' : 'ei totta', `${Math.max(...V)} > ${V[mn]}`], [`”${Y.o[a]}” sai ${t2 ? d : d + 1} vastausta enemmän kuin ”${Y.o[b]}”.`.replace(' 1 vastausta', ' yhden vastauksen'), t2 ? 'totta' : 'ei totta', `${V[a]} − ${V[b]} = ${d}`]];
      const syy = { 'Mitä leikit välitunnilla mieluiten?': 'Diagrammista näkee, sattuiko joku leikissä.', 'Mikä on lempivuodenaikasi?': 'Diagrammista näkee, millainen sää silloin oli.', 'Miten tulet kouluun?': 'Diagrammista näkee, kuinka pitkä kenenkin matka on.', 'Mikä on lempihedelmäsi?': 'Diagrammista näkee, mitä hedelmät maksavat.', 'Mitä soitinta haluaisit soittaa?': 'Diagrammista näkee, mikä soitin soi kovimmin.' }[Y.q];
      ST.push([syy, 'ei totta', `0 = 0`]); ST.push([`Kyselyyn vastasi ${sum(V) + (t3 ? 0 : 3)} oppilasta.`, t3 ? 'totta' : 'ei totta', `${V.join(' + ')} = ${sum(V)}`]);
      const p2 = part('Kertooko diagrammi tämän? Ympyröi.', () => col(shuffle(ST).map(([t, k, w], i) => card([lab(i), text(t, { w: 420 }), choice(['totta', 'ei totta'], k, { w: 88, gap: 7, ...(w === '0 = 0' ? { fact: { syy: t } } : { why: w }) })], { h: 50, st: 'padding:6px 10px' })), 6));
      const p3 = part('Kirjoita kaksi asiaa, jotka diagrammi kertoo.', () => col([lines(1, '1.', `esimerkiksi: vähiten vastauksia sai ”${Y.o[mn]}”`), lines(1, '2.')], 4));
      return { html: [p1, p2, p3] };
    }
    const Z = [['lempieläimestä', 'kissa, koira, hevonen, muu'], ['lempiruoasta', 'kalakeitto, lihapullat, pinaattiletut, muu'], ['talvipuuhasta', 'luistelu, hiihto, pulkkamäki, muu'], ['siitä, minkä lemmikin kukin haluaisi', 'kissa, koira, kani, muu'], ['lempiväristä', 'sininen, punainen, vihreä, muu']][(page().v - 1) % 5];
    const p1 = part(`Tee kysely, esimerkiksi ${Z[0]}. Kirjoita kysymyksesi.`, () => lines(1, '', `kysymys, johon kaikki vastaavat yhdellä vaihtoehdolla, esimerkiksi ${Z[1]}`));
    const p2 = part('Kysy vähintään kymmeneltä. Merkitse vastaukset viivoilla.', () => mid(taulu([['Vaihtoehto', 'Viivat', 'Määrä'], ...[0, 1, 2, 3].map(() => [vapaa(180, 26), vapaa(250, 26), vapaa(60, 26)])], { w: 640, h: 35 })));
    const p3 = part('Piirrä pylväsdiagrammi. Kirjoita vaihtoehdot pylväiden alle.', () => { note('pylväät ovat yhtä korkeita kuin taulukon luvut'); return mid(pylvaat([0, 0, 0, 0], ['', '', '', ''], { tyhja: 1, bw: 112, rh: 18, top: 10, y: 'vastausten määrä' })); });
    const p4 = part('Mitä sait selville? Mitä diagrammi ei kerro?', () => lines(3, '', 'esimerkiksi: eniten vastauksia sai …, mutta diagrammi ei kerro, miksi'));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-632 */
/** the answers of each study stand from the most to the least that is believable; the page mixes the columns */
const TU = [{ t: 'Mitkä linnut käyvät ruokintapaikalla talvella?', o: ['talitiainen', 'sinitiainen', 'varpunen', 'harakka'], y: 'lintujen määrä', e: ['Montako munaa talitiainen munii?', 'Kuinka korkealle harakka lentää?'] }, { t: 'Mitä kirjoja koulun kirjastosta lainataan eniten?', o: ['seikkailu', 'sarjakuva', 'tietokirja', 'runokirja'], y: 'lainojen määrä', e: ['Kuka kirjoitti kirjan?', 'Montako sivua runokirjassa on?'] }, { t: 'Millä kulkuneuvolla ihmiset ohittavat koulun?', o: ['auto', 'polkupyörä', 'bussi', 'mopo'], y: 'ohittaneiden määrä', e: ['Mihin bussi on menossa?', 'Kuinka nopeasti auto kulkee?'] }, { t: 'Mitä liikuntaa oppilaat harrastavat?', o: ['jalkapallo', 'uinti', 'jääkiekko', 'tanssi'], y: 'oppilaiden määrä', e: ['Kuinka suuri uimahalli on?', 'Montako maalia ottelussa tehtiin?'] }, { t: 'Mitä roskia koulun lähellä on maassa?', o: ['muovi', 'paperi', 'metalli', 'lasi'], y: 'roskien määrä', e: ['Kuka heitti roskan maahan?', 'Kuinka painava lasipullo on?'] }];
const tutkimus = {
  mode: 'tutkimus', title: 'Oma tutkimus: kysymyksestä pylväsdiagrammiin',
  how: {
    1: 'Kysy ensin: voiko kysymykseen vastata laskemalla nämä asiat? Katsokaa sitten, montako yksi akselin väli on.',
    2: 'Lapsi etsii taulukon suurimman luvun ja kokeilee, mahtuuko se akselille. Parittomat luvut jäävät viivojen puoliväliin, kun väli on kaksi.',
    3: 'Tutkimuksessa kerätään tietoa ennen kuin vastataan. Ennuste saa olla väärä: verratkaa sitä lopuksi tulokseen.',
  },
  know: `Tutkimuksessa on neljä vaihetta: kysymys, tietojen keruu, diagrammi ja johtopäätös. ${KEKS}`,
  fn(level) {
    const Y0 = TU[(page().v + level) % 5], jarj = kopio([[1, 0, 2, 3], [3, 1, 0, 2], [2, 3, 1, 0], [0, 2, 3, 1], [1, 3, 0, 2]]), Y = { ...Y0, o: jarj.map((i) => Y0.o[i]) }, uskottava = (V) => { const s = V.slice().sort((a, b) => b - a); return jarj.map((i) => s[i]); };
    if (level === 1) {
      const V = many(1, () => { const l = Array.from({ length: 4 }, () => ri(2, 10) * 2); return new Set(l).size < 4 ? null : uskottava(l); }, (x) => x.join())[0], h = shuffle([0, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b);
      const p1 = part('Oppilaat keräsivät tiedot taulukkoon. Mikä oli tutkimuskysymys? Ympyröi.', () => col([mid(taulu([Y.o, V.map(String)], { w: 600, h: 40, fact: { tiedot: V } })), choice(seat(Y.t, Y.e, spot(0, 3, 't')), Y.t, { stack: 1, w: 460, fs: 17, fact: { tutkimuskysymys: Y.o } })], 9));
      const p2 = part('Yksi väli on 2. Piirrä puuttuvat pylväät.', () => { note(h.map((i) => `${Y.o[i]} ${V[i]}`).join(', ')); return mid(pylvaat(V, Y.o, { step: 2, top: 11, puuttuu: h, bw: 112, rh: 19, y: Y.y })); });
      const mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V));
      const p3 = part('Lue diagrammia ja vastaa.', () => col([card([lab(0), text('Mitä oli eniten?', { w: 190 }), choice(Y.o, Y.o[mx], { gap: 6, fs: 16, fact: { eniten: V } })], { h: 48, st: 'padding:6px 9px' }), card([lab(1), text('Kuinka paljon suurin luku on suurempi kuin pienin?', { w: 400 }), eq(`[${V[mx]}] − [${V[mn]}] = [${V[mx] - V[mn]}]`, { w: 42, fs: 20 })], { h: 50, st: 'padding:6px 9px' })], 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const st = [2, 5, 10][page().v % 3], V = many(1, () => { const l = Array.from({ length: 4 }, () => ri(2, 9) * st); if (st === 2) l[ri(0, 3)] += 1; return new Set(l).size < 4 || Math.max(...l) < 7 * st || Math.max(...l) > 9 * st + 1 ? null : uskottava(l); }, (x) => x.join())[0], opts = { 2: [['1', '2', '20'], ['2', '20', '50']], 5: [['1', '2', '5'], ['1', '5', '50'], ['5', '50', '100']], 10: [['1', '5', '10'], ['5', '10', '100'], ['10', '50', '100']] }[st][Math.floor(page().v / 3) % (st === 2 ? 2 : 3)];
      const p1 = part(`Tutkimuskysymys: ”${Y.t}”`, () => mid(taulu([Y.o, V.map(String)], { w: 640, h: 42, fact: { tiedot: V } })));
      const p2 = part('Akselilla on 10 väliä. Montako yksi väli kannattaa olla? Ympyröi.', () => card([choice(opts, String(st), { w: 70, fact: { vali: V, st } }), text('Suurimman luvun pitää mahtua, ja pylväiden pitää erottua.', { w: 380 })], { h: 58 }));
      const p3 = part('Kirjoita luvut akselille ja piirrä pylväsdiagrammi.', () => { note(`akselin luvut 0, ${st}, ${2 * st}, … ${10 * st}`); return mid(pylvaat(V, Y.o, { step: st, top: 10, tyhja: 1, every: 99, bw: 112, rh: 20, y: Y.y })); });
      const s = V.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]), p4 = part('Mitä tutkimus kertoo?', () => col([card([lab(0), text('Kuinka monta havaintoa kerättiin yhteensä?', { w: 420 }), eq(`[${sum(V)}]`, { plain: 1, w: 56, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 48, st: 'padding:6px 9px' }), lines(2, 'Johtopäätös:', `esimerkiksi: eniten oli ”${Y.o[s[0][1]]}” ja vähiten ”${Y.o[s[3][1]]}”`)], 4));
      return { html: [p1, p2, p3, p4] };
    }
    const p1 = part(`Valitse aihe, esimerkiksi ${['lintulaudan linnut', 'luokan harrastukset', 'koulun ohi kulkevat ajoneuvot', 'suosituimmat välipalat', 'luokan lemmikit'][(page().v - 1) % 5]}. Kirjoita kysymys ja ennuste.`, () => col([lines(1, 'Tutkimuskysymys:', `esimerkiksi: ${kopio(['Mitkä linnut käyvät lintulaudalla?', 'Mitä luokkalaiset harrastavat?', 'Millä kulkuneuvolla ihmiset ohittavat koulun?', 'Mikä on luokan suosituin välipala?', 'Mitä lemmikkejä luokkalaisilla on?'])}`), lines(1, 'Ennuste:', 'oma arvaus ennen tietojen keräämistä')], 2));
    const p2 = part('Kerää tiedot taulukkoon.', () => mid(taulu([['Vaihtoehto', ...[1, 2, 3, 4].map(() => vapaa(112, 28))], ['Viivat', ...[1, 2, 3, 4].map(() => vapaa(112, 34))], ['Määrä', ...[1, 2, 3, 4].map(() => vapaa(60, 28))]], { head: false, side: 1, w: 660, h: 42 })));
    const p3 = part('Valitse, montako yksi väli on. Piirrä pylväsdiagrammi.', () => { note('suurin luku mahtuu akselille, pylväiden korkeudet vastaavat taulukkoa'); return col([row([text('Yksi väli on'), vapaa(60, 30)], 8), mid(pylvaat([0, 0, 0, 0], ['', '', '', ''], { tyhja: 1, every: 99, bw: 116, rh: 18, top: 10 }))], 4); });
    const p4 = part('Vastaako ennusteesi tulosta? Kirjoita johtopäätös.', () => lines(2, '', 'vastaus tutkimuskysymykseen ja vertailu ennusteeseen'));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-183 */
const T2 = [{ t: 'Kirjaston kävijät', r: ['lapset', 'nuoret', 'aikuiset'], c: ['ma', 'ti'], y: 'kävijää' }, { t: 'Lipunmyynti', r: ['lapset', 'aikuiset'], c: ['pe', 'la', 'su'], y: 'lippua' }, { t: 'Kasvimaan sato (kg)', r: ['porkkanat', 'perunat', 'nauriit'], c: ['syyskuu', 'lokakuu'], y: 'kiloa' }, { t: 'Lainatut kirjat', r: ['3A', '3B', '3C'], c: ['syksy', 'kevät'], y: 'kirjaa' }, { t: 'Keilailu', r: ['Aino', 'Eeli', 'Noor'], c: ['1.\u00a0kierros', '2.\u00a0kierros'], y: 'pistettä' }];
/** a two-way table with sums; hole = the cells to fill, « r,c » ; the last row and column are the sums */
function kaksi(A, M, hole, o = {}) {
  const full = [...M.map((r) => [...r, sum(r)]), [...M[0].map((_, c) => sum(M.map((r) => r[c]))), sum(M.flat())]], R = A.r.length, Cn = A.c.length, L = [...A.r, 'yhteensä'];
  const why = (i, j) => (i === R && j === Cn ? `${M.flat().join(' + ')} = ${sum(M.flat())}` : i === R ? `${M.map((r) => r[j]).join(' + ')} = ${full[i][j]}` : j === Cn ? `${M[i].join(' + ')} = ${full[i][j]}` : `${full[i][Cn]} − ${M[i].filter((_, k) => k !== j).join(' − ')} = ${M[i][j]}`);
  page().lab = o.lab || ''; return mid(taulu([[A.t, ...A.c, 'yhteensä'], ...full.map((r, i) => [L[i], ...r.map((x, j) => (hole.includes(`${i},${j}`) ? eq(`[${x}]`, { plain: 1, w: 58, h: 32, key: `${L[i]}/${[...A.c, 'yhteensä'][j]} ${x}`, why: why(i, j) }) : String(x)))])], { side: 1, w: o.w || 560, h: o.h || 42, fact: { kaksi: full, aukot: hole } }));
}
/** can the holes be filled one after the other from the sums? */
const ratkeaa = (R, Cn, hole) => { const h = new Set(hole); let go = true; const lin = []; for (let i = 0; i <= R; i++) lin.push(Array.from({ length: Cn + 1 }, (_, j) => `${i},${j}`)); for (let j = 0; j <= Cn; j++) lin.push(Array.from({ length: R + 1 }, (_, i) => `${i},${j}`)); while (go) { go = false; for (const l of lin) { const m = l.filter((x) => h.has(x)); if (m.length === 1) { h.delete(m[0]); go = true; } } } return h.size === 0; };
const kaksisuunta = {
  mode: 'kaksisuuntainen', title: 'Lue ja täydennä taulukko',
  how: {
    1: 'Lapsi lukee ensin rivin nimen ja sitten sarakkeen nimen. Viimeisessä sarakkeessa on rivin summa, alimmalla rivillä sarakkeiden summat.',
    2: 'Aloitetaan riviltä tai sarakkeesta, josta puuttuu vain yksi luku. Puuttuva luku saadaan vähentämällä summasta.',
    3: 'Lapsi merkitsee ensin tekstin luvut oikeisiin ruutuihin ja laskee vasta sitten loput. Lopuksi rivien ja sarakkeiden summista pitää tulla sama luku.',
  },
  know: `Oikean alakulman luku saadaan kahdella tavalla: rivien summista ja sarakkeiden summista. ${KEKS}`,
  fn(level) {
    const A = T2[(page().v + level) % 5], R = A.r.length, Cn = A.c.length, mk = (a, b) => many(1, () => { const l = Array.from({ length: R }, () => Array.from({ length: Cn }, () => ri(a, b))); return new Set(l.flat()).size < R * Cn ? null : l; }, () => 'm')[0];
    if (level === 1) {
      const M = mk(4, 19), hole = [...A.r.map((_, i) => `${i},${Cn}`)];
      const p1 = part('Laske rivien summat. Täydennä taulukko.', () => kaksi(A, M, hole, { h: 46 }));
      const Q = many(3, () => [ri(0, R - 1), ri(0, Cn - 1)], (x) => x.join('-'));
      const p2 = part('Etsi luku taulukosta.', () => cols(Q.map(([i, j], k) => card(col([row([lab(k), col([text(`rivi: ${A.r[i]}`), text(`sarake: ${A.c[j]}`)], 1)], 8), eq(`[${M[i][j]}] ${A.y}`, { plain: 1, w: 52, why: `${M[i][j]} = ${M[i][j]}` })], 8), { st: 'padding:9px 10px' })), 3));
      const cs = M[0].map((_, j) => sum(M.map((r) => r[j]))), mx = cs.indexOf(Math.max(...cs)), uniq = cs.filter((x) => x === cs[mx]).length === 1, s = uniq ? cs : null;
      const p3 = part('Käytä alinta riviä.', () => col([s ? card([lab(0), text('Missä sarakkeessa on yhteensä eniten?', { w: 340 }), choice(A.c, A.c[mx], { w: 92, fact: { suurin: cs } })], { h: 52 }) : card([lab(0), text(`Kuinka monta ${A.y} sarakkeessa ”${A.c[0]}” on yhteensä?`, { w: 400 }), eq(`[${cs[0]}]`, { plain: 1, w: 52, why: `${M.map((r) => r[0]).join(' + ')} = ${cs[0]}` })], { h: 52 }), card([lab(1), text(`Kuinka monta ${A.y} on yhteensä koko taulukossa?`, { w: 400 }), eq(`[${sum(cs)}]`, { plain: 1, w: 58, why: `${cs.join(' + ')} = ${sum(cs)}` })], { h: 52 })], 7));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const M = mk(12, 48), draw = (n) => many(1, () => { const all = []; for (let i = 0; i <= R; i++) for (let j = 0; j <= Cn; j++) all.push(`${i},${j}`); const h = shuffle(all).slice(0, n); return ratkeaa(R, Cn, h) && h.some((x) => +x.split(',')[0] < R && +x.split(',')[1] < Cn) ? h : null; }, () => 'h')[0];
      const B = T2[(page().v + level + 1) % 5], Rb = B.r.length, Cb = B.c.length, Mb = many(1, () => { const l = Array.from({ length: Rb }, () => Array.from({ length: Cb }, () => ri(15, 90))); return new Set(l.flat()).size < Rb * Cb ? null : l; }, () => 'm')[0], hb = many(1, () => { const all = []; for (let i = 0; i <= Rb; i++) for (let j = 0; j <= Cb; j++) all.push(`${i},${j}`); const h = shuffle(all).slice(0, 5); return ratkeaa(Rb, Cb, h) ? h : null; }, () => 'h')[0], ha = draw(4);
      const p1 = part('Täydennä puuttuvat luvut.', () => kaksi(A, M, ha, { h: 44 }));
      const p2 = part('Täydennä tämäkin. Aloita rivistä tai sarakkeesta, josta puuttuu vain yksi luku.', () => kaksi(B, Mb, hb, { h: 44 }));
      const cs = Mb[0].map((_, j) => sum(Mb.map((r) => r[j]))), [a, b] = cs[0] > cs[1] ? [0, 1] : [1, 0], same = cs[0] === cs[1];
      const p3 = part('Vertaa jälkimmäisen taulukon sarakkeita.', () => card([text(same ? `Paljonko ${B.y} sarakkeissa ”${B.c[0]}” ja ”${B.c[1]}” on yhteensä?` : `Kuinka monta ${B.y} enemmän on sarakkeessa ”${B.c[a]}” kuin sarakkeessa ”${B.c[b]}”?`, { w: 380 }), same ? eq(`[${cs[0]}] + [${cs[1]}] = [${cs[0] + cs[1]}]`, { w: 54, fs: 20 }) : eq(`[${cs[a]}] − [${cs[b]}] = [${cs[a] - cs[b]}]`, { w: 54, fs: 20 })], { h: 66, st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2, p3] };
    }
    const M = many(1, () => [[ri(6, 14), ri(6, 14)], [ri(5, 13), ri(5, 13)]], (x) => x.flat().map((z, i) => i + 'a' + z))[0], a3 = sum(M[0]), tot = sum(M.flat()), t3 = [['Uimahalli', 'uimari', 'ei uimari'], ['Hiihto', 'hiihti', 'ei hiihtänyt'], ['Kerho', 'kerhossa', 'ei kerhossa'], ['Luistelu', 'luisteli', 'ei luistellut'], ['Kuoro', 'kuorossa', 'ei kuorossa']][page().v % 5], V = { r: ['3A', '3B'], c: [t3[1], t3[2]], t: 'Luokka' };
    const lause = { uimari: ['osaa uida'], hiihti: ['hiihti talvilomalla'], kerhossa: ['käy kerhossa'], luisteli: ['luisteli talvilomalla'], kuorossa: ['laulaa kuorossa'] }[t3[1]]; V.c = [lause[0], `ei ${{ uimari: 'osaa uida', hiihti: 'hiihtänyt', kerhossa: 'käy kerhossa', luisteli: 'luistellut', kuorossa: 'laula kuorossa' }[t3[1]]}`];
    const p1 = part('Lue tiedot ja täytä taulukko.', () => { const f = `Luokassa 3A on ${a3} oppilasta. Heistä ${M[0][0]} ${lause[0]}. Luokissa 3A ja 3B on yhteensä ${tot} oppilasta. Luokan 3B oppilaista ${M[1][0]} ${lause[0]}.`; return col([read(f), kaksi(V, M, ['0,0', '0,1', '0,2', '1,0', '1,1', '1,2', '2,0', '2,1', '2,2'], { h: 44, w: 640 })], 9); });
    const v = page().v % 2, hi = M[0][0] > M[1][0], eqv = M[0][0] === M[1][0], p2 = part('Totta vai ei? Tarkista taulukosta ja ympyröi.', () => col([[`Luokassa 3A useampi ${lause[0]} kuin luokassa 3B.`, hi && !eqv, `${M[0][0]} ${hi ? '>' : eqv ? '=' : '<'} ${M[1][0]}`], [`Luokassa 3B on ${v ? tot - a3 : tot - a3 + 2} oppilasta.`, !!v, `${tot} − ${a3} = ${tot - a3}`]].map(([t, ok, w], i) => card([lab(i), text(t, { w: 420 }), choice(['totta', 'ei totta'], ok ? 'totta' : 'ei totta', { w: 88, gap: 7, why: w })], { h: 54, st: 'padding:6px 10px' })), 6));
    const p3 = part('Miten tarkistat, että taulukko on oikein? Selitä.', () => lines(3, '', 'rivien summien ja sarakkeiden summien pitää antaa sama luku oikeaan alakulmaan'));
    const p4 = part(`Kirjoita taulukosta kysymys, johon pitää laskea vastaus.`, () => lines(2, '', `esimerkiksi: Kuinka monta oppilasta kahdesta luokasta ${lause[0]}?`));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G2-940': taulukko, 'G2-971': kysely, 'G3-632': tutkimus, 'G3-183': kaksisuunta } };
