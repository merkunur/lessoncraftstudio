/** Kartoitusten tehtävät, matematiikka ja ajattelutaidot 2. luokka (2026-12-25). Jokainen tehtävä kysyy sen, mitä oppitunti harjoitteli; väärät
 *  vaihtoehdot ovat virheitä, joita kakkosluokkalaiset oikeasti tekevät. Moottori: _fi-check-kit.js. */
'use strict';
const K = require('./_fi-check-kit.js');
const { grid, fig } = K;
const lazy = (f) => { let v; return () => (v = v || f()); };
const M = lazy(() => require('./_fi-math-2-art.js'));
const INK = '#3A3530', TEAL = '#146B5E', CO = '#E8743B';
const S = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`;
const NB = '\u00a0';
const num = (kind, l, q) => l.map(([a, b, c = '', o = {}]) => ({ kind, q: o.q || q, gap: [a, b, c], ...(o.s ? { s: o.s } : {}), ...(o.fig ? { fig: o.fig } : {}) }));

/* ---------------------------------------------------------------- rakennussuunnitelma: takarivi ensin */
const ruudut = (H, px = 28) => `<div style="display:inline-flex;flex-direction:column;border:1.5px solid ${INK}">${H.map((r) => `<div style="display:flex">${r.map((v) => `<span style="box-sizing:border-box;width:${px}px;height:${px}px;border:1px solid ${INK};display:flex;align-items:center;justify-content:center;font:800 ${Math.round(px * 0.6)}px/1 Nunito,sans-serif;color:${INK};background:#fff">${v}</span>`).join('')}</div>`).join('')}</div>`;
const plan = (H) => ({ html: ruudut(H), choice: H.map((r) => r.join(' ')).join(' / ') });
const summa = (H) => H.flat().reduce((a, b) => a + b, 0);
const LUKU = [[[3, 2], [1, 1]], [[2, 2, 1], [1, 0, 1]], [[1, 3], [0, 2]], [[4, 1], [2, 0]], [[2, 1, 3], [1, 0, 2]], [[3, 3], [2, 1]], [[1, 2, 2], [0, 1, 1]], [[2, 4], [1, 3]], [[3, 1, 1], [2, 0, 0]], [[2, 3, 2], [0, 1, 1]]]
  .map((H) => ({ kind: 'luku', q: 'Luku kertoo, montako kuutiota on päällekkäin. Montako kuutiota on yhteensä?', fig: fig('suunnitelma ' + JSON.stringify(H), () => ruudut(H, 32)), gap: ['', summa(H), 'kuutiota'] }));
const talo = (H) => fig('rakennus ' + JSON.stringify(H), () => M().A.building(H, 24).svg);
const SOPII = [[[[3, 2], [1, 1]], [[2, 3], [1, 1]], [[3, 1], [1, 1]]], [[[2, 2], [1, 0]], [[2, 2], [0, 1]], [[2, 1], [1, 0]]], [[[1, 3], [0, 1]], [[3, 1], [1, 0]], [[1, 2], [0, 1]]], [[[3, 1], [2, 0]], [[1, 3], [0, 2]], [[2, 1], [1, 0]]],
  [[[2, 3], [1, 2]], [[3, 2], [2, 1]], [[2, 3], [1, 1]]], [[[1, 2], [0, 1]], [[2, 1], [1, 0]], [[1, 3], [0, 1]]], [[[2, 1], [1, 0]], [[1, 2], [0, 1]], [[3, 1], [1, 0]]], [[[3, 3], [1, 2]], [[3, 3], [2, 1]], [[3, 2], [1, 1]]], [[[2, 4], [1, 1]], [[4, 2], [1, 1]], [[2, 3], [1, 1]]], [[[4, 2], [1, 0]], [[2, 4], [0, 1]], [[3, 2], [1, 0]]]]
  .map((l) => ({ kind: 'sopii', q: 'Mikä suunnitelma sopii rakennukseen?', fig: talo(l[0]), opts: l.map(plan) }));

/* ---------------------------------------------------------------- kuviot ruutupaperilla */
const paperi = (c, r, s, pts) => M().A.paper(c, r, s, { figs: [[pts, { f: '#F6D9A8', w: 2.6 }]] });
const suora = (w, h, x = 1, y = 1) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const PITUUS = [[7, 3, 'leveä'], [4, 2, 'korkea'], [6, 4, 'korkea'], [8, 2, 'leveä'], [5, 3, 'leveä'], [3, 4, 'korkea'], [9, 3, 'leveä'], [6, 3, 'korkea']]
  .map(([w, h, q]) => ({ kind: 'mitta', q: `Montako ruutua ${q} suorakulmio on?`, fig: fig(`suorakulmio ${w}x${h}`, () => paperi(11, h + 2, 16, suora(w, h))), gap: ['', q === 'leveä' ? w : h, 'ruutua'] }));
const pikku = (w, h) => ({ html: () => M().A.paper(6, 5, 12, { m: 3, figs: [[suora(w, h, 0, 0), { f: '#F6D9A8', w: 2.4 }]] }), choice: `${w} × ${h} ruutua` });
const OHJE = [[5, 3, 4, 3, 5, 4], [4, 2, 5, 2, 2, 4], [3, 4, 4, 3, 3, 3], [5, 2, 4, 2, 5, 3], [2, 4, 4, 2, 2, 3], [4, 3, 3, 4, 4, 4], [3, 2, 2, 3, 4, 2], [5, 4, 4, 4, 5, 3]]
  .map(([w, h, a, b, c, d]) => ({ kind: 'ohje', q: `Mikä suorakulmio on ${w} ruutua leveä ja ${h} ruutua korkea?`, opts: [pikku(w, h), pikku(a, b), pikku(c, d)] }));

/* ---------------------------------------------------------------- taulukko: rivi ja sarake */
const taulu = (cols, rows) => fig('taulukko ' + JSON.stringify([cols, rows]), () => `<table style="border-collapse:collapse;font:800 15px/1.1 Nunito,sans-serif;color:${INK};background:#fff">${[['', ...cols], ...rows].map((r, i) => `<tr>${r.map((c, j) => `<t${i && j ? 'd' : 'h'} style="border:1.5px solid #B5A88F;padding:5px 10px;text-align:${j ? 'center' : 'left'};${i && j ? '' : 'background:#F5EBD3;'}">${c}</t${i && j ? 'd' : 'h'}>`).join('')}</tr>`).join('')}</table>`);
const RIVIT = [
  ['Syödyt hedelmät', ['2A', '2B', '2C'], [['omenat', 6, 9, 4], ['banaanit', 8, 3, 7]], ['Montako banaania 2B söi?', 3], ['Mikä luokka söi eniten omenoita?', '2B', '2A', '2C']],
  ['Lainatut kirjat', ['ma', 'ti', 'ke'], [['sadut', 5, 2, 8], ['tietokirjat', 4, 7, 3]], ['Montako tietokirjaa lainattiin tiistaina?', 7], ['Minä päivänä lainattiin vähiten satuja?', 'ti', 'ma', 'ke']],
  ['Pelatut pelit', ['Aino', 'Eetu', 'Oona'], [['voitot', 3, 6, 5], ['tappiot', 7, 4, 2]], ['Montako voittoa Oona sai?', 5], ['Kuka voitti eniten pelejä?', 'Eetu', 'Aino', 'Oona']],
  ['Nähdyt linnut', ['ma', 'ti', 'ke'], [['talitiaiset', 9, 5, 6], ['varikset', 2, 8, 4]], ['Montako varista nähtiin keskiviikkona?', 4], ['Minä päivänä nähtiin eniten variksia?', 'ti', 'ma', 'ke']],
  ['Kerätyt sienet', ['Veeti', 'Sanni', 'Leo'], [['tatit', 4, 1, 6], ['kantarellit', 5, 9, 3]], ['Montako tattia Veeti keräsi?', 4], ['Kuka keräsi eniten kantarelleja?', 'Sanni', 'Veeti', 'Leo']],
  ['Myydyt leivonnaiset', ['1A', '1B', '1C'], [['pullat', 7, 5, 9], ['mustikkapiirakat', 6, 8, 2]], ['Montako pullaa 1C myi?', 9], ['Mikä luokka myi vähiten mustikkapiirakoita?', '1C', '1A', '1B']],
  ['Hiihdetyt kierrokset', ['Iida', 'Niilo', 'Kerttu'], [['lauantai', 3, 7, 4], ['sunnuntai', 6, 2, 8]], ['Montako kierrosta Iida hiihti sunnuntaina?', 6], ['Kuka hiihti lauantaina eniten?', 'Niilo', 'Iida', 'Kerttu']],
  ['Eläimet tiloilla', ['Mäkelä', 'Lahti', 'Koski'], [['lehmät', 5, 8, 2], ['hevoset', 3, 1, 6]], ['Montako hevosta Kosken tilalla on?', 6], ['Millä tilalla on vähiten lehmiä?', 'Koski', 'Mäkelä', 'Lahti']],
  // (korjauskierros 25.12.) versio B kysyy samat asiat, mutta taulukon luvut ovat uudet
  ['Lainatut kirjat 2', ['ma', 'ti', 'ke'], [['sadut', 4, 9, 6], ['tietokirjat', 3, 5, 8]], ['Montako tietokirjaa lainattiin keskiviikkona?', 8], ['Minä päivänä lainattiin vähiten satuja?', 'ma', 'ti', 'ke']],
  ['Eläimet tiloilla 2', ['Mäkelä', 'Lahti', 'Koski'], [['lehmät', 7, 3, 9], ['hevoset', 4, 6, 2]], ['Montako hevosta Kosken tilalla on?', 2], ['Millä tilalla on eniten lehmiä?', 'Koski', 'Mäkelä', 'Lahti']]];
const TAULU = RIVIT.flatMap(([, c, r, [q, v], [q2, ok, ...no]]) => [{ kind: 'ruutu', q, fig: taulu(c, r), gap: ['', v, ''] }, { kind: 'vertaa', q: q2, fig: taulu(c, r), right: ok, wrong: no, order: c }]);

/* ---------------------------------------------------------------- mitä diagrammi kertoo */
const pyl = (v, n) => fig('pylväät ' + JSON.stringify([v, n]), () => M().pylvaat(v, n, { rh: 13, bw: 62, every: 2, top: Math.max(...v) + 1, fs: 13 }));
const DIA = [
  [[5, 2, 4], ['omena', 'banaani', 'päärynä'], 'Montako lasta valitsi banaanin?', 2, 'Omena sai eniten ääniä.', 'Banaani sai enemmän ääniä kuin päärynä.', 'Omena on halvin hedelmä.'],
  [[3, 6, 1], ['kävellen', 'pyörällä', 'bussilla'], 'Montako lasta tulee pyörällä?', 6, 'Yksi lapsi tulee bussilla.', 'Kävellen tulee eniten lapsia.', 'Bussi on usein myöhässä.'],
  [[2, 4, 7], ['jalkapallo', 'uinti', 'hiihto'], 'Montako lasta valitsi uinnin?', 4, 'Jalkapallo sai vähiten ääniä.', 'Uinti sai eniten ääniä.', 'Hiihto on helppoa.'],
  [[4, 4, 1], ['koira', 'kissa', 'kala'], 'Montako lasta valitsi koiran?', 4, 'Koira ja kissa saivat yhtä monta ääntä.', 'Kala sai enemmän ääniä kuin kissa.', 'Kalat ovat hiljaisia.'],
  [[6, 3, 5], ['kevät', 'syksy', 'talvi'], 'Montako lasta valitsi talven?', 5, 'Syksy sai vähiten ääniä.', 'Talvi sai eniten ääniä.', 'Keväällä on lämmin.'],
  [[1, 5, 3], ['piano', 'kitara', 'rumpu'], 'Montako lasta valitsi rummun?', 3, 'Kitara sai enemmän ääniä kuin rumpu.', 'Piano ja rumpu saivat yhtä monta ääntä.', 'Rumpu on äänekäs.'],
  [[7, 2, 2], ['keitto', 'pasta', 'puuro'], 'Montako lasta valitsi keiton?', 7, 'Pasta ja puuro saivat yhtä monta ääntä.', 'Puuro sai eniten ääniä.', 'Keitto on kuumaa.'],
  [[3, 1, 6], ['auto', 'juna', 'vene'], 'Montako lasta valitsi veneen?', 6, 'Juna sai vähiten ääniä.', 'Auto sai eniten ääniä.', 'Vene kulkee hitaasti.']]
  .flatMap(([v, n, q, a, ok, ...no]) => [{ kind: 'lue', q, fig: pyl(v, n), gap: ['', a, ''] }, { kind: 'kertoo', q: 'Mitä diagrammi kertoo?', fig: pyl(v, n), right: ok, wrong: no }]);

/* ---------------------------------------------------------------- reitti, ohjelma, virhe */
const KOM = (p) => (p === 'O' ? 'käänny oikealle' : p === 'V' ? 'käänny vasemmalle' : `liiku ${p} ${p === 1 ? 'ruutu' : 'ruutua'}`);
const kentta = (c, r, o) => fig('kenttä ' + JSON.stringify([c, r, o]), () => M().kentta(c, r, 34, o));
const kohde = (robot, prog) => { let [c, r, d] = robot; const DV = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] }, Q = 'NESO'; for (const p of prog) { if (p === 'O') d = Q[(Q.indexOf(d) + 1) % 4]; else if (p === 'V') d = Q[(Q.indexOf(d) + 3) % 4]; else { c += DV[d][0] * p; r += DV[d][1] * p; } } return [c, r]; };
/* [start, program, wrong places …]: the wrong places are the turn to the other side, and one square too few */
const reitti = (kind, q, l) => l.map(([robot, prog, w1, w2, ord]) => {
  const ok = kohde(robot, prog), P = [ok, w1, w2]; for (const [c, r] of P) if (c < 0 || r < 0 || c > 4 || r > 3) throw new Error('outside: ' + JSON.stringify([robot, prog, P])); if (new Set(P.map(String)).size < 3 || P.some((p) => String(p) === String(robot.slice(0, 2)))) throw new Error('same place: ' + JSON.stringify([robot, prog, P]));
  const L = 'ABC', at = ord.split('').map((x) => P[+x]);
  return { kind, q, s: prog.map((p, i) => `${i + 1}. ${KOM(p)}`).join('\n'), fig: kentta(5, 4, { robot, letters: at.map(([c, r], i) => [c, r, L[i]]) }), right: L[ord.indexOf('0')], wrong: [...L].filter((x) => x !== L[ord.indexOf('0')]), order: [...L] };
});
const REITTI = reitti('perille', 'Mihin kirjaimeen reitti vie?', [
  [[2, 3, 'N'], [2, 'O', 1], [1, 1], [3, 2], '012'], [[2, 3, 'N'], [2, 'V', 2], [4, 1], [0, 2], '102'], [[0, 1, 'E'], [2, 'O', 2], [2, 0], [1, 3], '120'], [[4, 2, 'O'], [3, 'O', 1], [1, 3], [2, 1], '021'],
  [[1, 0, 'S'], [2, 'V', 2], [0, 2], [3, 1], '201'], [[3, 0, 'S'], [3, 'O', 2], [4, 3], [1, 2], '210'], [[0, 2, 'E'], [3, 'V', 1], [3, 3], [2, 1], '102'], [[4, 1, 'O'], [2, 'V', 2], [2, 0], [3, 3], '012']]);
const OHJELMA = reitti('ajo', 'Mihin robotti pysähtyy?', [
  [[0, 3, 'E'], [2, 'V', 2], [2, 2], [3, 1], '021'], [[4, 0, 'S'], [2, 'O', 3], [2, 2], [1, 1], '120'], [[0, 0, 'S'], [3, 'V', 2], [3, 3], [2, 2], '201'], [[3, 3, 'N'], [1, 'V', 2], [4, 2], [1, 1], '012'],
  [[1, 3, 'N'], [3, 'O', 2], [0, 0], [3, 1], '102'], [[4, 3, 'O'], [2, 'O', 2], [2, 2], [1, 1], '210'], [[2, 0, 'S'], [1, 'V', 2], [1, 1], [4, 2], '120'], [[0, 1, 'E'], [3, 'O', 1], [3, 0], [2, 2], '021']]);
const KOMENTO = [['O', 'V', 1], ['V', 'O', 2], ['O', 'V', 2], ['V', 'O', 1], ['O', 'V', 3], ['V', 'O', 3]].map(([t, u, n], i) => {
  const robot = [[1, 3, 'N'], [3, 3, 'N'], [0, 0, 'E'], [0, 2, 'E'], [1, 1, 'E'], [4, 0, 'O']][i], a = [2, 1, 3, 2, 2, 1][i], b = [2, 2, 2, 1, 1, 3][i], [c, r] = kohde(robot, [a, t, b]);
  if (c < 0 || r < 0 || c > 4 || r > 3) throw new Error('komento outside ' + i);
  return { kind: 'komento', q: 'Robotti menee tähteen. Mikä komento puuttuu?', s: `1. ${KOM(a)}\n2. __\n3. ${KOM(b)}`, fig: kentta(5, 4, { robot, letters: [[c, r, '★']] }), right: KOM(t), wrong: [KOM(u), KOM(n)] };
});
/* nuolet: the drawn route is what the program should do; one arrow is wrong */
const NUO = { R: '→', L: '←', U: '↑', D: '↓' }, ASK = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
const reittikuva = (st, ok) => { const pts = [st]; for (const a of ok) { const [c, r] = pts[pts.length - 1]; pts.push([c + ASK[a][0], r + ASK[a][1]]); } if (pts.some(([c, r]) => c < 0 || r < 0 || c > 4 || r > 3)) throw new Error('nuoli outside ' + ok); return fig('nuolet ' + JSON.stringify([st, ok]), () => { const u = 34, X = (c) => 3 + c * u + u / 2, [c0, r0] = pts[0], [c1, r1] = pts[pts.length - 1]; let b = ''; for (let i = 0; i <= 5; i++) b += `<path d="M${3 + i * u} 3 V${3 + 4 * u}" stroke="#B5A88F" stroke-width="1.4"/>`; for (let i = 0; i <= 4; i++) b += `<path d="M3 ${3 + i * u} H${3 + 5 * u}" stroke="#B5A88F" stroke-width="1.4"/>`; b = `<rect x="3" y="3" width="${5 * u}" height="${4 * u}" fill="#fff"/>` + b + `<polyline points="${pts.map(([c, r]) => X(c) + ',' + X(r)).join(' ')}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-dasharray="7 5"/><circle cx="${X(c0)}" cy="${X(r0)}" r="9" fill="${CO}" stroke="${INK}" stroke-width="2"/><path transform="translate(${X(c1)} ${X(r1)})" d="M0 -12 L3.4 -4 L12 -3.6 L5.2 1.8 L7.6 10 L0 5.2 L-7.6 10 L-5.2 1.8 L-12 -3.6 L-3.4 -4 Z" fill="#F2C14E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`; return S(5 * u + 6, 4 * u + 6, b); }); };
const MONESKO = ['ensimmäinen', 'toinen', 'kolmas', 'neljäs'];
const VIRHE = [[[0, 0], 'RRDR', 2, 'U'], [[0, 3], 'URRU', 0, 'D'], [[4, 3], 'LLUU', 3, 'R'], [[1, 0], 'DDRR', 1, 'R'], [[4, 0], 'LDDL', 0, 'R'], [[0, 2], 'RURR', 3, 'D'], [[3, 3], 'ULLU', 1, 'U'], [[2, 0], 'RDDL', 2, 'L']]
  .map(([st, ok, i, bad]) => ({ kind: 'virhe', q: 'Ohjelman pitäisi kulkea reittiä pitkin tähteen. Monesko nuoli on väärin?', s: [...ok].map((a, k) => NUO[k === i ? bad : a]).join(NB.repeat(4)), fig: reittikuva(st, ok), right: MONESKO[i], wrong: MONESKO.filter((_, k) => k !== i), order: MONESKO }));
const PUUTTUVA = [[[0, 1], 'RRDR', 2], [[4, 1], 'LLLD', 3], [[1, 3], 'UURU', 2], [[3, 0], 'DDLD', 0], [[0, 3], 'RUUR', 3], [[4, 3], 'ULLU', 1], [[2, 0], 'LDDD', 0], [[1, 1], 'RRRU', 3]]
  .map(([st, ok, i]) => ({ kind: 'puuttuva', q: 'Ohjelma kulkee reittiä pitkin tähteen. Mikä nuoli puuttuu?', s: [...ok].map((a, k) => (k === i ? '__' : NUO[a])).join(NB.repeat(4)), fig: reittikuva(st, ok), right: NUO[ok[i]], wrong: Object.keys(NUO).filter((k) => k !== ok[i]).map((k) => NUO[k]), order: ['→', '←', '↑', '↓'] }));

/* ---------------------------------------------------------------- laskujen sanat, kertotaulut, laskutapa */
const SANAT = [['4 · 5 = 20', 'tulo', 2], ['7 + 6 = 13', 'summa', 2], ['3 · 8 = 24', 'kertoja', 0], ['2 · 9 = 18', 'kerrottava', 1], ['15 − 9 = 6', 'erotus', 2], ['4 · 3 = 12', 'kerrottava', 1], ['5 · 6 = 30', 'kertoja', 0], ['17 − 5 = 12', 'erotus', 2], ['8 + 9 = 17', 'summa', 2], ['3 · 10 = 30', 'tulo', 2]]
  .map(([s, w, i]) => { const n = s.match(/\d+/g); return { kind: 'nimi', s, q: `Mikä luku on ${w}?`, right: n[i], wrong: n.filter((_, k) => k !== i), order: n }; });
const LASKES = num('laske', [['', 20, '', { q: 'Mikä on lukujen 5 ja 4 tulo?' }], ['', 14, '', { q: 'Mikä on lukujen 6 ja 8 summa?' }], ['', 7, '', { q: 'Mikä on lukujen 12 ja 5 erotus?' }], ['', 18, '', { q: 'Mikä on lukujen 3 ja 6 tulo?' }], ['', 11, '', { q: 'Mikä on lukujen 7 ja 4 summa?' }], ['', 9, '', { q: 'Mikä on lukujen 15 ja 6 erotus?' }], ['', 28, '', { q: 'Mikä on lukujen 4 ja 7 tulo?' }], ['', 13, '', { q: 'Mikä on lukujen 20 ja 7 erotus?' }], ['', 40, '', { q: 'Mikä on lukujen 10 ja 4 tulo?' }]]);
// (korjauskierros 25.12.) kymmenellä kertominen on helpompaa kuin muut: sitä ei ole näissä lajeissa; nolla on oma lajinsa
const KERTO = [[3, 7], [6, 4], [5, 8], [9, 2], [3, 9], [8, 4], [5, 6], [3, 6], [9, 4], [5, 9], [7, 2], [4, 4], [3, 8], [7, 4], [4, 3]].map(([a, b]) => ({ kind: 'kerto', q: 'Laske.', gap: [`${a} · ${b} =`, a * b, ''] }))
  .concat([[0, 4], [0, 3], [0, 5], [0, 2]].map(([a, b]) => ({ kind: 'nolla', q: 'Laske.', gap: [`${a} · ${b} =`, a * b, ''] })));
const PUUT = [[4, 3, 1], [5, 3], [8, 2, 1], [4, 5], [8, 3, 1], [5, 7], [4, 7], [2, 6], [5, 5], [3, 3, 1], [5, 6], [4, 6], [3, 9]].map(([a, b, eka]) => ({ kind: 'puuttuu', q: 'Mikä luku puuttuu?', gap: eka ? ['', a, `· ${b} = ${a * b}`] : [`${a} ·`, b, `= ${a * b}`] }));
const tapa = (kind, l) => l.map(([s, r, ...w]) => ({ kind, s, q: 'Millä laskulla tehtävä ratkeaa?', right: r, wrong: w }));
const TAPA = [...tapa('ryhmat', [
  ['Laatikossa on 4 riviä. Joka rivissä on 5 munaa. Montako munaa on yhteensä?', '4 · 5', '4 + 5', '5 − 4'], ['15 tarraa jaetaan tasan 3 lapselle. Montako tarraa kukin saa?', '15 : 3', '15 − 3', '15 · 3'], ['Joka autossa on 4 pyörää. Montako pyörää on 6 autossa?', '6 · 4', '6 + 4', '6 − 4'], ['12 kynää laitetaan pusseihin, 2 joka pussiin. Montako pussia tulee?', '12 : 2', '12 − 2', '12 · 2'],
  ['Ella juo joka päivä 3 lasia maitoa. Montako lasia hän juo 5 päivässä?', '5 · 3', '5 + 3', '5 − 3'], ['20 oppilasta tekee 4 yhtä suurta ryhmää. Montako oppilasta on ryhmässä?', '20 : 4', '20 + 4', '20 − 4'], ['Pöydässä on 4 tuolia. Montako tuolia on 3 pöydässä?', '3 · 4', '3 + 4', '4 − 3'], ['Isä leikkaa 10 metrin narusta 2 metrin pätkiä. Montako pätkää hän saa?', '10 : 2', '10 − 2', '10 + 2']]),
...tapa('muutos', [
  ['Hyllyllä on 18 kirjaa. Niistä 6 lainataan. Montako kirjaa jää?', '18 − 6', '18 + 6', '18 : 6'], ['Pihalla on 9 lasta. Sinne tulee vielä 5. Montako lasta pihalla on?', '9 + 5', '9 · 5', '9 − 5'], ['Onnilla on 14 autoa ja Aadalla 8. Kuinka monta enemmän Onnilla on?', '14 − 8', '14 + 8', '14 · 8'], ['Kori painaa 3 kiloa ja omenat 8 kiloa. Paljonko ne painavat yhdessä?', '3 + 8', '3 · 8', '8 − 3'],
  ['Bussissa on 16 matkustajaa. Pysäkillä 7 jää pois. Montako jatkaa matkaa?', '16 − 7', '16 + 7', '16 · 7'], ['Mummo neuloo 7 lapasta maanantaina ja 4 tiistaina. Montako lapasta hän neuloo?', '7 + 4', '7 · 4', '7 − 4'], ['Leivonnaisia oli 20. Vieraat söivät 5. Montako jäi?', '20 − 5', '20 : 5', '20 + 5'], ['Kaislalla on 6 euroa. Hän saa mummolta 10 euroa. Paljonko rahaa hänellä on?', '6 + 10', '6 · 10', '10 − 6']])];

/* ---------------------------------------------------------------- murto-osat: enemmän osia, pienemmät osat */
const murto = (n, d = 1) => ({ html: `<span style="display:inline-flex;flex-direction:column;align-items:center;font:800 20px/1 Nunito,sans-serif;min-width:34px"><span>${n}</span><span style="border-top:2.4px solid ${INK};width:26px;margin:3px 0"></span><span>${d}</span></span>`, choice: `${n}/${d}` });
const SUURIN = [[2, 4, 8], [3, 6, 8], [2, 3, 6], [4, 6, 8], [3, 4, 8], [2, 6, 8], [2, 3, 4], [3, 4, 6]].flatMap((l, i) => [i % 2 ? { kind: 'luku', q: 'Mikä näistä on suurin?', opts: l.map((d) => murto(1, d)) } : { kind: 'luku', q: 'Mikä näistä on pienin?', opts: l.slice().reverse().map((d) => murto(1, d)) }]);
const PALAT = [['Pitsa', 'pitsa', 3, 6, 8], ['Kakku', 'kakku', 4, 8, 10], ['Piirakka', 'piirakka', 2, 4, 6], ['Suklaalevy', 'suklaalevy', 5, 8, 10], ['Pannukakku', 'pannukakku', 3, 4, 8], ['Juusto', 'juusto', 2, 5, 10], ['Leipä', 'leipä', 4, 6, 10], ['Vesimeloni', 'vesimeloni', 3, 5, 6]]
  .map(([a, , ...n], i) => (i % 2 ? { kind: 'pala', q: `${a} jaetaan tasan. Milloin saat suurimman palan?`, right: `${n[0]} syöjää`, wrong: n.slice(1).map((x) => `${x} syöjää`) } : { kind: 'pala', q: `${a} jaetaan tasan. Milloin saat pienimmän palan?`, right: `${n[2]} syöjää`, wrong: n.slice(0, 2).map((x) => `${x} syöjää`) }));

/* ---------------------------------------------------------------- aika */
const KESTO = num('kesto', [['', 15, 'min', { s: 'Välitunti alkaa klo 9.45 ja päättyy klo 10.00.' }], ['', 30, 'min', { s: 'Peli alkaa klo 16.10 ja päättyy klo 16.40.' }], ['', 25, 'min', { s: 'Ruokailu alkaa klo 11.05 ja päättyy klo 11.30.' }], ['', 20, 'min', { s: 'Bussimatka alkaa klo 7.50 ja päättyy klo 8.10.' }], ['', 40, 'min', { s: 'Satutunti alkaa klo 12.15 ja päättyy klo 12.55.' }], ['', 35, 'min', { s: 'Uinti alkaa klo 14.40 ja päättyy klo 15.15.' }], ['', 45, 'min', { s: 'Oppitunti alkaa klo 8.15 ja päättyy klo 9.00.' }], ['', 10, 'min', { s: 'Kävely alkaa klo 13.55 ja päättyy klo 14.05.' }]], 'Kuinka kauan se kestää?');
const LOPPU = [['Elokuva alkaa klo 17.00. Se kestää 40 minuuttia.', '17.40', '17.20', '16.20'], ['Kerho alkaa klo 13.45. Se kestää 30 minuuttia.', '14.15', '13.75', '13.15'], ['Kakku on uunissa klo 15.30 alkaen 20 minuuttia.', '15.50', '15.20', '16.10'], ['Harjoitus alkaa klo 18.10. Se kestää 45 minuuttia.', '18.55', '18.45', '19.10'], ['Juna lähtee klo 10.40. Matka kestää 30 minuuttia.', '11.10', '10.70', '10.10'], ['Leikki alkaa klo 12.50. Se kestää 20 minuuttia.', '13.10', '12.70', '12.30'], ['Tunti alkaa klo 9.35. Se kestää 45 minuuttia.', '10.20', '9.80', '9.45'], ['Hiihto alkaa klo 14.05. Se kestää 50 minuuttia.', '14.55', '14.50', '15.05']]
  .map(([s, r, ...w]) => ({ kind: 'loppu', s, q: 'Mihin aikaan se päättyy?', right: r, wrong: w }));

/* ---------------------------------------------------------------- mittaaminen */
const nauha = (n) => fig('nauha ' + n, () => { const A = M().A, w = Math.round(7 * M().CM + 16); return S(w, 66, `<rect x="8" y="4" width="${(n * M().CM).toFixed(1)}" height="18" rx="2" fill="#F2C14E" stroke="#C99A2E" stroke-width="2"/><g transform="translate(0 28)">${A.ruler(7).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`); });
const MITTAA = [3, 5, 7, 4, 6, 2].map((n) => ({ kind: 'mittaa', q: 'Kuinka pitkä nauha on?', fig: nauha(n), gap: ['', n, 'cm'] }));
const METRI = num('muunna', [['1 m 20 cm =', 120, 'cm'], ['1 m 15 cm =', 115, 'cm'], ['2 m 60 cm =', 260, 'cm'], ['1 m 45 cm =', 145, 'cm'], ['1 m 95 cm =', 195, 'cm'], ['2 m 10 cm =', 210, 'cm'], ['1 m 80 cm =', 180, 'cm'], ['2 m 35 cm =', 235, 'cm']], 'Montako senttimetriä?');
const VAAKA = [[3, 10], [7, 10], [9, 10], [5, 10], [1, 10]].map(([v, m]) => ({ kind: 'vaaka', q: 'Montako kilogrammaa vaaka näyttää?', fig: fig('vaaka ' + v, () => M().kelloVaaka(v, m, { every: 2, w: 132 })), gap: ['', v, 'kg'] }));
const KILO = [['Mikä painaa noin yhden kilon?', 'litra maitoa', 'kynä', 'polkupyörä'], ['Mikä painaa alle kilon?', 'omena', 'tuoli', 'iso koira'], ['Mikä painaa yli kilon?', 'tuoli', 'kirjekuori', 'lusikka'], ['Mikä painaa noin yhden kilon?', 'paketti sokeria', 'postimerkki', 'jääkaappi'], ['Mikä painaa alle kilon?', 'lapanen', 'sohva', 'ämpärillinen vettä'], ['Mikä painaa yli kilon?', 'polkupyörä', 'pyyhekumi', 'kananmuna'], ['Mikä painaa alle kilon?', 'banaani', 'pesukone', 'aikuinen kissa'], ['Mikä painaa yli kilon?', 'vauva', 'paperiarkki', 'sormus']]
  .map(([q, r, ...w]) => ({ kind: 'kilo', q, right: r, wrong: w }));
const kannu = (v, e) => fig(`kannu ${v} ${e}`, () => M().kannu(v, { every: e, ...(e === 1 ? { h: 172 } : {}) }));
const DESI = [[4, 2], [6, 2], [8, 2], [2, 2], [5, 5], [3, 1], [7, 1], [9, 1]].map(([v, e]) => ({ kind: 'luku', q: 'Montako desilitraa vettä kannussa on?', fig: kannu(v, e), gap: ['', v, 'dl'] }))
  .concat([[3, 2], [5, 2], [7, 2], [9, 2], [4, 5], [6, 5], [3, 5], [8, 5]].map(([v, e]) => ({ kind: 'vali', q: 'Montako desilitraa vettä kannussa on?', fig: kannu(v, e), gap: ['', v, 'dl'] })));
const LITRA = [...num('muunna', [['2 l =', 20, 'dl'], ['30 dl =', 3, 'l'], ['1 l 4 dl =', 14, 'dl'], ['4 l =', 40, 'dl'], ['50 dl =', 5, 'l'], ['3 l 8 dl =', 38, 'dl'], ['2 l 3 dl =', 23, 'dl'], ['1 l 7 dl =', 17, 'dl'], ['3 l 5 dl =', 35, 'dl'], ['3 l =', 30, 'dl'], ['4 l 5 dl =', 45, 'dl']], 'Kirjoita puuttuva luku.'),
  ...[['2 l', '15 dl'], ['12 dl', '1 l'], ['3 l', '25 dl'], ['1 l', '6 dl'], ['35 dl', '3 l'], ['5 l', '40 dl'], ['22 dl', '2 l'], ['4 l', '38 dl']].map(([r, w]) => ({ kind: 'vertaa', q: 'Kumpi on enemmän?', right: r, wrong: [w] }))];
const YKS = [['pituus', [['Kuinka pitkä uusi kynä on?', '18 cm', '18 m', '18 kg'], ['Kuinka korkea ovi on?', '2 m', '2 cm', '2 kg'], ['Kuinka pitkä bussi on?', '12 m', '12 cm', '12 dl'], ['Kuinka leveä vihko on?', '15 cm', '15 m', '15 g'], ['Kuinka korkea lipputanko on?', '8 m', '8 cm', '8 l']]],
  ['paino', [['Kuinka paljon hiiri painaa?', '20 g', '20 kg', '20 cm'], ['Kuinka paljon koira painaa?', '15 kg', '15 g', '15 m'], ['Kuinka paljon omena painaa?', '150 g', '150 kg', '150 dl'], ['Kuinka paljon polkupyörä painaa?', '12 kg', '12 g', '12 cm'], ['Kuinka paljon kirje painaa?', '10 g', '10 kg', '10 m']]],
  ['tilavuus', [['Kuinka paljon mukiin mahtuu?', '3 dl', '3 l', '3 kg'], ['Kuinka paljon ämpäriin mahtuu?', '10 l', '10 dl', '10 m'], ['Kuinka paljon lasiin mahtuu?', '2 dl', '2 l', '2 cm'], ['Kuinka paljon kylpyammeeseen mahtuu?', '150 l', '150 dl', '150 g'], ['Kuinka paljon kattilaan mahtuu?', '4 l', '40 l', '4 m']]]]
  .flatMap(([kind, l]) => l.map(([q, r, ...w]) => ({ kind, q, right: r, wrong: w })));

/* ---------------------------------------------------------------- vähennyslasku, kymmenen vaihtaminen: kymmenet viivoina, ykköset pisteinä */
const viivat = (n) => { const t = Math.floor(n / 10), o = n % 10, x = 8 + t * 13 + 12; return S(x + 5 * 17 + 6, 62, `<rect x="1" y="1" width="${x + 5 * 17 + 4}" height="60" rx="8" fill="#fff" stroke="#B5A88F" stroke-width="1.5"/>` + Array.from({ length: t }, (_, i) => `<line x1="${13 + i * 13}" y1="9" x2="${13 + i * 13}" y2="53" stroke="${TEAL}" stroke-width="5" stroke-linecap="round"/>`).join('') + Array.from({ length: o }, (_, i) => `<circle cx="${x + 8 + (i % 5) * 17}" cy="${20 + Math.floor(i / 5) * 22}" r="6" fill="${CO}"/>`).join('')); };
const VAIHDA = [[56, 38], [63, 37], [52, 35], [64, 28], [45, 27], [61, 34], [53, 26], [42, 18]].map(([a, b]) => ({ kind: 'vaihda', q: 'Paljonko jää?', fig: fig('viivat ' + a, () => viivat(a)), gap: [`${a} \u2212 ${b} =`, a - b, ''] }));
const EIRIITA = [[[52, 36], [58, 36], [57, 32]], [[63, 48], [69, 48], [67, 45]], [[45, 27], [49, 27], [47, 25]], [[64, 39], [68, 33], [66, 34]], [[71, 24], [78, 24], [76, 25]], [[54, 18], [59, 18], [57, 13]], [[62, 45], [65, 42], [69, 45]], [[43, 16], [48, 16], [46, 13]]]
  .map(([r, ...w]) => ({ kind: 'eiriita', q: 'Missä laskussa ykköset eivät riitä?', right: r.join(' \u2212 '), wrong: w.map((x) => x.join(' \u2212 ')) }));

/* ---------------------------------------------------------------- raha */
const setelit = (l) => fig('rahat ' + l.join(','), () => M().rahat(l, { h: 34, d: 40, w: 300 }));
const EUROT = [[2000, 1000, 500], [5000, 1000, 200], [1000, 1000, 500, 100], [2000, 2000, 500], [5000, 500, 200, 200], [2000, 1000, 200, 100], [1000, 500, 200, 200], [5000, 2000, 500], [2000, 2000, 1000, 100]].map((l) => ({ kind: 'summa', q: 'Paljonko rahaa on yhteensä?', fig: setelit(l), gap: ['', l.reduce((a, b) => a + b, 0) / 100, '€'] }));
const VAIHTO = num('vaihto', [['Saat takaisin', 15, '€', { s: 'Reppu maksaa 35 €. Maksat 50 €:n setelillä.' }], ['Saat takaisin', 8, '€', { s: 'Kirja maksaa 12 €. Maksat 20 €:n setelillä.' }], ['Saat takaisin', 24, '€', { s: 'Peli maksaa 26 €. Maksat 50 €:n setelillä.' }], ['Saat takaisin', 3, '€', { s: 'Lippu maksaa 7 €. Maksat 10 €:n setelillä.' }], ['Saat takaisin', 11, '€', { s: 'Kypärä maksaa 39 €. Maksat 50 €:n setelillä.' }], ['Saat takaisin', 6, '€', { s: 'Pallo maksaa 14 €. Maksat 20 €:n setelillä.' }], ['Saat takaisin', 28, '€', { s: 'Lautapeli maksaa 22 €. Maksat 50 €:n setelillä.' }], ['Saat takaisin', 4, '€', { s: 'Pipo maksaa 16 €. Maksat 20 €:n setelillä.' }]], 'Paljonko saat takaisin?');
const MUUNNA = [...num('raha', [['1 € 40 snt =', 140, 'snt'], ['2 € =', 200, 'snt'], ['3 € 15 snt =', 315, 'snt'], ['2 € 30 snt =', 230, 'snt'], ['4 € =', 400, 'snt'], ['1 € 75 snt =', 175, 'snt'], ['2 € 80 snt =', 280, 'snt'], ['5 € 60 snt =', 560, 'snt']], 'Montako senttiä?'),
  ...num('aika', [['1 h 10 min =', 70, 'min'], ['2 h =', 120, 'min'], ['1 h 30 min =', 90, 'min'], ['1 h 25 min =', 85, 'min'], ['3 h =', 180, 'min'], ['2 h 15 min =', 135, 'min'], ['1 h 45 min =', 105, 'min'], ['2 h 20 min =', 140, 'min']], 'Montako minuuttia?')];

/* riittääkö raha: kolikot kuvassa, hinta tekstissä; väärä vastaus syntyy, kun kolikot lasketaan kappaleina tai yksi unohtuu */
const riit = (l) => fig('kolikot ' + l.join(','), () => M().rahat(l, { h: 40, d: 62, w: 300 }));
const RIITTAA = [[[50, 20, 10], 'Pyyhekumi', 75, 1], [[50, 20, 20], 'Tarra-arkki', 95, 0], [[20, 20, 20, 10], 'Omena', 65, 1], [[50, 10, 10, 5], 'Lyijykynä', 80, 0], [[50, 50, 20], 'Vihko', 110, 1], [[20, 20, 10, 10], 'Postikortti', 70, 0], [[50, 20, 10, 5], 'Pilli', 85, 1], [[50, 50, 10], 'Pulla', 120, 0]]
  .map(([l, a, p, ok]) => ({ kind: 'riittaa', q: `${a} maksaa ${p >= 100 ? `1 €${p > 100 ? ` ${p - 100} snt` : ''}` : `${p} snt`}. Sinulla on nämä kolikot. Riittääkö raha?`, fig: riit(l), right: ok ? 'kyllä' : 'ei', wrong: [ok ? 'ei' : 'kyllä'], order: ['kyllä', 'ei'] }));
const TAKAISIN = [[[100], 'Omena', 70], [[50, 20], 'Tarra', 55], [[50, 50], 'Kynä', 85], [[100], 'Vihko', 75], [[100], 'Kortti', 60], [[50, 20, 10], 'Pilli', 65], [[50, 50], 'Pulla', 80], [[100], 'Mehu', 90]]
  .map(([l, a, p]) => ({ kind: 'takaisin', q: `${a} maksaa ${p} snt. Annat ${l.length > 1 ? 'nämä kolikot' : 'tämän kolikon'}. Paljonko saat takaisin?`, fig: riit(l), gap: ['', l.reduce((x, y) => x + y, 0) - p, 'snt'] }));

/* ---------------------------------------------------------------- ajattelutaidot */
const TAVAT = [[3, 'pipoa', 2, 'huivia', 'Asuun tulee pipo ja huivi'], [2, 'paitaa', 4, 'huivia', 'Asuun tulee paita ja huivi'], [2, 'takkia', 2, 'pipoa', 'Asuun tulee takki ja pipo'], [4, 'paitaa', 3, 'pipoa', 'Asuun tulee paita ja pipo'], [3, 'leipää', 3, 'juomaa', 'Eväisiin kuuluu leipä ja juoma'], [2, 'keittoa', 5, 'jälkiruokaa', 'Ateriaan kuuluu keitto ja jälkiruoka'], [5, 'mukia', 3, 'lautasta', 'Kattaukseen kuuluu muki ja lautanen'], [2, 'ajoneuvoa', 3, 'kuljettajaa', 'Joka ajoon tarvitaan ajoneuvo ja kuljettaja']]
  .map(([a, x, b, y, z]) => ({ kind: 'montako', q: `Valittavana on ${a} ${x} ja ${b} ${y}. ${z}. Montako erilaista yhdistelmää voi tehdä?`, gap: ['', a * b, ''] }));
const PARIT = [['omena', 'päärynä', 'banaani'], ['punainen', 'sininen', 'keltainen'], ['Aino', 'Eetu', 'Leo'], ['kissa', 'koira', 'kani'], ['uinti', 'hiihto', 'tanssi'], ['kitara', 'piano', 'rumpu'], ['kuu', 'tähti', 'aurinko'], ['mansikka', 'suklaa', 'vanilja']]
  .map(([a, b, c], i) => { const p = [[a, b], [a, c], [b, c]], miss = p[(i + 2) % 3], have = p.filter((x) => x !== miss); return { kind: 'pari', s: have.map((x) => x.join(' ja ')).join('\n'), q: 'Kolmesta tehdään kaikki eri parit. Mikä pari puuttuu?', right: miss.join(' ja '), wrong: have.map((x) => x.slice().reverse().join(' ja ')), col: 1 }; });
const ARVAA = [...num('jalat', [['', 2, 'lehmää', { s: 'Pihalla on 8 eläintä: lehmiä ja kanoja. Jalkoja on yhteensä 20.', q: 'Montako lehmää pihalla on?' }], ['', 3, 'koiraa', { s: 'Puistossa on 4 eläintä: koiria ja ankkoja. Jalkoja on yhteensä 14.', q: 'Montako koiraa puistossa on?' }], ['', 4, 'kanaa', { s: 'Tarhassa on 6 eläintä: kanoja ja lampaita. Jalkoja on yhteensä 16.', q: 'Montako kanaa tarhassa on?' }], ['', 2, 'hevosta', { s: 'Laitumella on 7 eläintä: hevosia ja hanhia. Jalkoja on yhteensä 18.', q: 'Montako hevosta laitumella on?' }], ['', 5, 'kissaa', { s: 'Pihalla on 7 eläintä: kissoja ja harakoita. Jalkoja on yhteensä 24.', q: 'Montako kissaa pihalla on?' }], ['', 3, 'autoa', { s: 'Pihalla on 5 ajoneuvoa: autoja ja polkupyöriä. Renkaita on yhteensä 16.', q: 'Montako autoa pihalla on?' }]]),
  ...num('kaksi', [['', 7, '', { s: 'Kahden luvun summa on 10. Toinen luku on 4 suurempi kuin toinen.', q: 'Mikä on suurempi luku?' }], ['', 5, '', { s: 'Kahden luvun summa on 12. Toinen luku on 2 suurempi kuin toinen.', q: 'Mikä on pienempi luku?' }], ['', 9, '', { s: 'Kahden luvun summa on 15. Toinen luku on 3 suurempi kuin toinen.', q: 'Mikä on suurempi luku?' }], ['', 6, '', { s: 'Kahden luvun summa on 9 ja tulo 18.', q: 'Mikä on suurempi luku?' }], ['', 4, '', { s: 'Kahden luvun summa on 9 ja tulo 20.', q: 'Mikä on pienempi luku?' }], ['', 8, '', { s: 'Kahden luvun summa on 11 ja tulo 24.', q: 'Mikä on suurempi luku?' }]])];
const VOIKO = [['Korissa on 7 omenaa ja 4 päärynää.', 'Montako hedelmää korissa on?', 'Paljonko omenat maksoivat?', 'Kuka poimi päärynät?'], ['Bussissa on 20 matkustajaa. Heistä 6 jää pois kyydistä.', 'Montako matkustajaa bussiin jää?', 'Mihin aikaan bussi tulee?', 'Kuka ajaa bussia?'], ['Iida lukee joka päivä 5 sivua.', 'Montako sivua hän lukee 4 päivässä?', 'Montako kuvaa kirjassa on?', 'Kuka kirjoitti kirjan?'], ['Kissa painaa 4 kg ja koira 11 kg.', 'Kuinka paljon koira painaa enemmän?', 'Kuinka vanha kissa on?', 'Mitä koira syö?'],
  ['Eetulla on 10 €. Hän ostaa pallon, joka maksaa 6 €.', 'Paljonko rahaa jää?', 'Minkä värinen pallo on?', 'Kuka myi pallon?'], ['Pöydällä on 3 pussia. Joka pussissa on 4 pähkinää.', 'Montako pähkinää on yhteensä?', 'Paljonko pussi maksoi?', 'Kuka syö pähkinät?'], ['Peli alkaa klo 15.00 ja päättyy klo 15.40.', 'Kuinka kauan peli kestää?', 'Kumpi joukkue voittaa?', 'Montako katsojaa tulee?'], ['Aadalla on 12 tarraa. Hän antaa puolet Leolle.', 'Montako tarraa Leo saa?', 'Mitä tarroissa on?', 'Mistä tarrat ostettiin?']]
  .map(([s, r, ...w]) => ({ kind: 'voi', s, q: 'Mihin kysymykseen voit laskea vastauksen?', right: r, wrong: w, col: 1 }));
const TARINA = [['3 · 4', 'Kolmessa vaasissa on neljä kukkaa kussakin.', 'Vaasissa on kolme kukkaa, ja siihen tulee neljä lisää.', 'Kukkia on neljä, ja niistä kolme kuihtuu.'], ['12 − 5', 'Linnuista viisi lentää pois. Alussa niitä oli 12.', 'Puussa on 12 lintua, ja viisi tulee lisää.', 'Viidessä puussa on 12 lintua kussakin.'], ['8 + 6', 'Leo löytää kahdeksan kiveä ja sitten vielä kuusi.', 'Leolla on kahdeksan kiveä, ja hän antaa kuusi pois.', 'Kahdeksassa kasassa on kuusi kiveä kussakin.'], ['10 : 2', 'Kymmenen pullaa jaetaan tasan kahdelle.', 'Pullia on kymmenen, ja niistä kaksi syödään.', 'Kahdella pellillä on kymmenen pullaa kummallakin.'],
  ['5 · 2', 'Viidellä lapsella on kaksi ilmapalloa kullakin.', 'Viidestä ilmapallosta kaksi puhkeaa.', 'Ilmapalloja on viisi, ja niitä tuodaan kaksi lisää.'], ['15 − 8', 'Oonalla on 15 € ja hän ostaa kirjan, joka maksaa 8 €.', 'Oonalla on 15 €, ja hän saa lisää 8 €.', 'Oona ostaa 15 kirjaa, ja joka kirja maksaa 8 €.'], ['9 + 7', 'Junassa on yhdeksän lasta, ja seitsemän nousee kyytiin.', 'Junassa on yhdeksän lasta, ja seitsemän jää pois.', 'Yhdeksässä junassa on seitsemän lasta kussakin.'], ['12 : 3', 'Kolme ystävää jakaa tasan 12 marjaa.', 'Marjoja on 12, ja kolme niistä syödään.', 'Kolmessa kipossa on 12 marjaa kussakin.']]
  .map(([l, r, ...w]) => ({ kind: 'tarina', q: `Mikä tarina sopii laskuun ${l}?`, right: r, wrong: w, col: 1 }));

/* ---------------------------------------------------------------- parilliset ja parittomat: ensimmäinen numero johtaa harhaan */
const PARI = [...[[36, 63, 71], [58, 85, 29], [14, 41, 67], [70, 35, 93], [92, 29, 51], [50, 75, 83], [38, 83, 49], [76, 67, 25]].map(([r, ...w]) => ({ kind: 'parillinen', q: 'Mikä näistä luvuista on parillinen?', right: String(r), wrong: w.map(String) })),
  ...[[27, 72, 48], [65, 56, 80], [43, 34, 62], [81, 18, 46], [69, 96, 24], [89, 98, 60], [21, 12, 54], [47, 74, 90]].map(([r, ...w]) => ({ kind: 'pariton', q: 'Mikä näistä luvuista on pariton?', right: String(r), wrong: w.map(String) }))];

/* ---------------------------------------------------------------- jakolasku: jaa tasan ja kaksi tarinaa */
const jako = (n, k) => { const c = Math.min(n, 10), r = Math.ceil(n / c), w = 250, bw = Math.min(42, (w - 8 * (k - 1)) / k), x0 = (w - k * bw - 8 * (k - 1)) / 2; let b = '';
  for (let i = 0; i < n; i++) b += `<circle cx="${(w - c * 23) / 2 + 11.5 + (i % c) * 23}" cy="${11 + Math.floor(i / c) * 23}" r="8.5" fill="#F6B73C" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < k; i++) { const x = x0 + i * (bw + 8), y = r * 23 + 8; b += `<path d="M${x} ${y}v40h${bw}v-40" fill="#fff" stroke="${TEAL}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  return fig(`${n} palloa ja ${k} laatikkoa`, () => S(w, r * 23 + 52, b)); };
const JAKO = [[12, 4], [15, 3], [10, 2], [16, 4], [18, 3], [20, 5], [14, 2], [12, 3], [20, 4], [15, 5], [16, 2], [9, 3]]
  .map(([n, k]) => ({ kind: 'jaa', q: 'Jaa pallot tasan laatikoihin. Montako tulee yhteen laatikkoon?', fig: jako(n, k), gap: [`${n} : ${k} =`, n / k, ''] }));
const JAKOT = [...[['12 keksiä jaetaan tasan 3 lapselle. Montako keksiä kukin saa?', 4, 'keksiä'], ['20 kynää jaetaan tasan 4 pöydälle. Montako kynää yhdelle pöydälle tulee?', 5, 'kynää'], ['18 korttia jaetaan tasan 3 pelaajalle. Montako korttia kukin saa?', 6, 'korttia'], ['16 omenaa jaetaan tasan 4 koriin. Montako omenaa yhteen koriin tulee?', 4, 'omenaa'],
  ['14 tarraa jaetaan tasan 2 lapselle. Montako tarraa kukin saa?', 7, 'tarraa'], ['15 palloa jaetaan tasan 5 joukkueelle. Montako palloa yksi joukkue saa?', 3, 'palloa'], ['24 pullaa jaetaan tasan 4 pellille. Montako pullaa yhdelle pellille tulee?', 6, 'pullaa'], ['30 kirjaa jaetaan tasan 5 hyllylle. Montako kirjaa yhdelle hyllylle tulee?', 6, 'kirjaa']].map(([q, a, u]) => ({ kind: 'tasan', q, gap: ['', a, u] })),
  ...[['12 oppilasta menee 3 oppilaan ryhmiin. Montako ryhmää tulee?', 4, 'ryhmää'], ['20 kananmunaa pakataan 5 munan rasioihin. Montako rasiaa tarvitaan?', 4, 'rasiaa'], ['18 sämpylää pakataan 3 sämpylän pusseihin. Montako pussia tarvitaan?', 6, 'pussia'], ['16 pelaajaa jaetaan 4 pelaajan joukkueisiin. Montako joukkuetta tulee?', 4, 'joukkuetta'],
    ['14 lapasesta tehdään 2 lapasen pareja. Montako paria tulee?', 7, 'paria'], ['15 palikasta tehdään 5 palikan torneja. Montako tornia tulee?', 3, 'tornia'], ['24 lasta menee 4 lapsen telttoihin. Montako telttaa tarvitaan?', 6, 'telttaa'], ['30 tuolia laitetaan 5 tuolin riveihin. Montako riviä tulee?', 6, 'riviä'], ['21 munkkia pakataan 3 munkin pusseihin. Montako pussia tarvitaan?', 7, 'pussia']].map(([q, a, u]) => ({ kind: 'ryhmiin', q, gap: ['', a, u] }))];

/* kerto- ja jakolasku samasta ruudukosta: rivit ja sarakkeet kuvassa, valmis kertolasku auttaa */
const pisteet = (r, c) => fig(`${r} riviä ja ${c} saraketta`, () => S(c * 22 + 4, r * 22 + 4, Array.from({ length: r * c }, (_, i) => `<circle cx="${13 + (i % c) * 22}" cy="${13 + Math.floor(i / c) * 22}" r="8" fill="#6FB7A8" stroke="${INK}" stroke-width="1.5"/>`).join('')));
const YHT = [[3, 6], [4, 5], [2, 8], [3, 4], [3, 7], [4, 6], [2, 9], [3, 5]].flatMap(([r, c]) => [
  { kind: 'jako', s: `${r} · ${c} = ${r * c}`, q: 'Kirjoita vastaus.', fig: pisteet(r, c), gap: [`${r * c} : ${r} =`, c, ''] },
  { kind: 'tekija', q: 'Mikä luku puuttuu?', fig: pisteet(r, c), gap: [`${r} ·`, c, `= ${r * c}`] }]);

/* ---------------------------------------------------------------- kalenteri: viikonpäivä ja päivämäärä */
const VPV = ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai', 'sunnuntai'];
const kuu = (nimi, alku, n) => fig(`${nimi} ${alku} ${n}`, () => { const r = []; for (let d = 1 - alku; d <= n; d += 7) r.push([0, 1, 2, 3, 4, 5, 6].map((i) => (d + i > 0 && d + i <= n ? d + i : '')));
  const td = (t, x, h) => `<${t} style="border:1.3px solid #B5A88F;padding:1px 0;width:34px;text-align:center${h ? ';background:#F5EBD7' : ''}">${x}</${t}>`;
  return `<div style="font:800 14px/1.25 Nunito,sans-serif;color:${INK};text-align:center"><div style="margin-bottom:3px">${nimi}</div><table style="border-collapse:collapse;background:#fff"><tr>${['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'].map((x) => td('th', x, 1)).join('')}</tr>${r.map((w) => `<tr>${w.map((x) => td('td', x)).join('')}</tr>`).join('')}</table></div>`; });
const KUUT = [['tammikuu', 3, 31, 14, 4], ['helmikuu', 6, 28, 11, 1], ['maaliskuu', 6, 31, 19, 0], ['huhtikuu', 2, 30, 23, 5], ['toukokuu', 4, 31, 12, 3], ['syyskuu', 1, 30, 25, 2], ['lokakuu', 3, 31, 26, 6], ['marraskuu', 0, 30, 17, 4]];
const JARJ = ['ensimmäinen', 'toinen', 'kolmas', 'neljäs'];
const KALE = [...KUUT.map(([k, a, n, d]) => { const i = (a + d - 1) % 7; return { kind: 'viikonpaiva', q: `Mikä viikonpäivä on ${k}n ${d}. päivä?`, fig: kuu(k, a, n), right: VPV[i], wrong: [VPV[(i + 1) % 7], VPV[(i + 6) % 7]], order: VPV.filter((_, k) => [i, (i + 1) % 7, (i + 6) % 7].includes(k)) }; }),
  ...KUUT.map(([k, a, n, , v], j) => { const m = 1 + (j % 3), ans = ((v - a + 7) % 7) + 1 + 7 * m; return { kind: 'paivays', q: `Monesko päivä on ${k}n ${JARJ[m]} ${VPV[v]}?`, fig: kuu(k, a, n), gap: ['', ans, '.' + NB + 'päivä'] }; })];

/* ---------------------------------------------------------------- ajattelutaidot: erot, vihjeet, jompikumpi */
const KU = { cat: ['animals/cat', 'Kissa'], dog: ['animals/dog', 'Koira'], duck: ['animals/duck', 'Ankka'], rabbit: ['animals/rabbit', 'Kani'], horse: ['animals/horse', 'Hevonen'], fish: ['animals/fish', 'Kala'], pig: ['animals/pig', 'Sika'], fox: ['animals/fox', 'Kettu'], turtle: ['animals/turtle', 'Kilpikonna'], elephant: ['animals/elephant', 'Norsu'] };
const rivi = (l, i, m) => { const DK = require('../de-check-kit.js'); return l.map((n, k) => { const e = k === i ? m : ''; return `<span style="display:inline-flex;width:56px;height:56px;align-items:center;justify-content:center">${e === 'pois' ? '' : `<span style="display:inline-flex;${e === 'kaanto' ? 'transform:scaleX(-1)' : ''}">${DK.picImg(KU[n][0], e === 'pieni' ? 24 : 46)}</span>`}</span>`; }).join(''); };
const TEKO = { pois: 'on kadonnut', kaanto: 'on kääntynyt', pieni: 'on pienentynyt' };
const ERO = [[['dog', 'fish', 'fox', 'duck'], 1, 'pois'], [['cat', 'horse', 'turtle', 'pig'], 1, 'kaanto'], [['rabbit', 'elephant', 'duck', 'fish'], 0, 'pieni'], [['fox', 'pig', 'dog', 'horse'], 3, 'pois'], [['turtle', 'duck', 'cat', 'elephant'], 0, 'kaanto'], [['fish', 'rabbit', 'pig', 'fox'], 2, 'pieni'], [['horse', 'cat', 'rabbit', 'dog'], 2, 'pois'], [['elephant', 'fox', 'fish', 'turtle'], 2, 'kaanto']]
  .map(([l, i, m]) => { const o = Object.keys(TEKO).filter((x) => x !== m), n = KU[l[i]][1], other = KU[l[(i + 1) % 4]][1]; return { kind: 'lause', q: 'Vertaa rivejä. Mikä lause kertoo eron?', col: 1, fig: fig(`ero ${l.join(',')} ${i} ${m}`, () => `<div style="display:inline-block;border:1.6px solid #C8BFAE;border-radius:10px;background:#fff;padding:4px 8px"><div style="display:flex">${rivi(l, -1, '')}</div><div style="border-top:2px dashed #C8BFAE;margin:4px 0"></div><div style="display:flex">${rivi(l, i, m)}</div></div>`), right: `${n} ${TEKO[m]}.`, wrong: [`${n} ${TEKO[o[i % 2]]}.`, `${other} ${TEKO[m]}.`] }; });
const VIHJE = [['Kolmella lapsella on kolme eri lemmikkiä: kissa, koira ja kani.', 'Ainolla ei ole koiraa. Leolla on kissa.', 'Kenellä on koira?', 'Eetulla', 'Ainolla', 'Leolla'], ['Kolmella lapsella on eri harrastus: uinti, tanssi ja hiihto.', 'Helmi ui. Onni ei tanssi.', 'Kuka tanssii?', 'Iida', 'Helmi', 'Onni'], ['Kolmella lapsella on eriväriset pipot: punainen, sininen ja vihreä.', 'Olivian pipo on vihreä. Vilin pipo ei ole punainen.', 'Kenen pipo on punainen?', 'Noan', 'Vilin', 'Olivian'], ['Kolme lasta söi kukin eri hedelmän: omenan, päärynän ja banaanin.', 'Enni söi banaanin. Aatos ei syönyt päärynää.', 'Kuka söi päärynän?', 'Lilja', 'Aatos', 'Enni'],
  ['Kolmella lapsella on eri kulkuneuvo: pyörä, potkulauta ja rullaluistimet.', 'Emmalla ei ole pyörää. Niilolla on potkulauta.', 'Kenellä on pyörä?', 'Oivalla', 'Emmalla', 'Niilolla'], ['Kolme lasta soittaa kukin eri soitinta: pianoa, kitaraa ja viulua.', 'Elias ei soita viulua. Sofia soittaa kitaraa.', 'Kuka soittaa viulua?', 'Venla', 'Elias', 'Sofia'], ['Kolme lasta asuu samassa talossa, mutta eri kerroksissa: 1., 2. ja 3. kerroksessa.', 'Pihla asuu 1. kerroksessa. Eino ei asu 3. kerroksessa.', 'Kuka asuu 3. kerroksessa?', 'Aada', 'Eino', 'Pihla'], ['Kolme lasta tuli maaliin eri aikaan.', 'Toivo ei voittanut. Saga oli viimeinen.', 'Kuka voitti?', 'Hilla', 'Toivo', 'Saga']]
  .map(([a, b, q, r, ...w]) => ({ kind: 'vihje', s: a + ' ' + b, q, right: r, wrong: w }));
const JOMPI = [['Avain on laatikossa, repussa tai taskussa. Se on repussa tai taskussa. Se ei ole taskussa.', 'Missä avain on?', 'repussa', 'laatikossa', 'taskussa'], ['Nappi on punaisen, sinisen tai keltaisen mukin alla. Se on sinisen tai keltaisen alla. Se ei ole sinisen alla.', 'Minkä mukin alla nappi on?', 'keltaisen', 'punaisen', 'sinisen'], ['Kissa on sohvalla, matolla tai tuolilla. Se on matolla tai sohvalla. Se ei ole matolla.', 'Missä kissa on?', 'sohvalla', 'matolla', 'tuolilla'], ['Retki on maanantaina, tiistaina tai torstaina. Se on tiistaina tai maanantaina. Se ei ole maanantaina.', 'Milloin retki on?', 'tiistaina', 'torstaina', 'maanantaina'],
  ['Pallo on pihalla, kaapissa tai autossa. Se on kaapissa tai pihalla. Se ei ole kaapissa.', 'Missä pallo on?', 'pihalla', 'autossa', 'kaapissa'], ['Ruokana on keittoa, puuroa tai pastaa. Se on pastaa tai puuroa. Se ei ole pastaa.', 'Mitä ruokana on?', 'puuroa', 'keittoa', 'pastaa'], ['Siili on kiven, pensaan tai puun alla. Se on puun tai kiven alla. Se ei ole puun alla.', 'Minkä alla siili on?', 'kiven', 'pensaan', 'puun'], ['Kirje on Oonalle, Akselille tai Miskalle. Se on Miskalle tai Oonalle. Se ei ole Oonalle.', 'Kenelle kirje on?', 'Miskalle', 'Akselille', 'Oonalle']]
  .map(([s, q, r, ...w]) => ({ kind: 'jompi', s, q, right: r, wrong: w }));
const POIS = [['Hillalla on ankka tai lammas.', 'kana', ['ankka', 'lammas']], ['Eliaksella on pallo tai kirja.', 'kynä', ['pallo', 'kirja']], ['Sofia juo maitoa tai vettä.', 'mehu', ['maito', 'vesi']], ['Onni valitsee hiihdon tai luistelun.', 'uinti', ['hiihto', 'luistelu']], ['Venla lähtee junalla tai bussilla.', 'auto', ['juna', 'bussi']], ['Leo ottaa omenan tai banaanin.', 'päärynä', ['omena', 'banaani']], ['Aada piirtää kissan tai koiran.', 'hevonen', ['kissa', 'koira']], ['Viljo soittaa rumpua tai kitaraa.', 'piano', ['rumpu', 'kitara']]]
  .map(([s, r, w]) => ({ kind: 'pois', s: `Vihje: ${s}`, q: 'Mikä ei varmasti käy?', right: r, wrong: w }));

/* ---------------------------------------------------------------- kappaleet arjessa: esineestä kappaleeseen ja takaisin */
// (muoto kysyy vain palloa ja lieriötä, esine kuutiota, särmiötä ja kartiota: kortit eivät vihjaa toistensa vastausta)
const MUOTO = [['Herne', 'pallo', 'lieriö', 'kartio'], ['Säilykepurkki', 'lieriö', 'pallo', 'kuutio'], ['Marmorikuula', 'pallo', 'pyramidi', 'lieriö'], ['Talouspaperirulla', 'lieriö', 'kartio', 'suorakulmainen särmiö'], ['Appelsiini', 'pallo', 'kuutio', 'lieriö'], ['Mehutölkki', 'lieriö', 'pyramidi', 'pallo'], ['Lumipallo', 'pallo', 'kartio', 'kuutio'], ['Kynttilä', 'lieriö', 'pallo', 'pyramidi']]
  .filter(([a]) => !/pallo$|^Mehu/.test(a)).map(([a, r, ...w]) => ({ kind: 'muoto', q: `Minkä kappaleen muotoinen on ${a.toLowerCase()}?`, right: r, wrong: w, wide: 11 }));
const ESINE = [['kuution', 'noppa', 'tennispallo', 'lautanen'], ['kartion', 'jäätelötötterö', 'maapallo', 'muropaketti'], ['suorakulmaisen särmiön', 'muropaketti', 'tennispallo', 'juhlahattu'], ['suorakulmaisen särmiön', 'tiiliskivi', 'vesilasi', 'jalkapallo'], ['kartion', 'juhlahattu', 'tiiliskivi', 'jalkapallo'], ['kuution', 'sokeripala', 'vesilasi', 'jäätelötötterö'], ['suorakulmaisen särmiön', 'kenkälaatikko', 'tennispallo', 'kolikko']]
  .map(([m, r, ...w]) => ({ kind: 'esine', q: `Mikä esine on ${m} muotoinen?`, right: r, wrong: w }));

/* ---------------------------------------------------------------- kaksi vaihetta: ensimmäinen vastaus tarvitaan toiseen laskuun */
const KAKSI = [...num('kolme', [['', 26, 'matkustajaa', { s: 'Bussissa on 24 matkustajaa. Pysäkillä 7 jää pois ja 9 nousee kyytiin.', q: 'Montako matkustajaa bussissa on nyt?' }], ['', 33, 'kirjaa', { s: 'Hyllyllä on 35 kirjaa. Niistä 9 lainataan ja 7 palautetaan.', q: 'Montako kirjaa hyllyllä on nyt?' }], ['', 28, 'lasta', { s: 'Pihalla on 26 lasta. Sisään menee 7 lasta, ja pihalle tulee 9 lasta.', q: 'Montako lasta pihalla on nyt?' }], ['', 31, 'autoa', { s: 'Pihassa on 32 autoa. Niistä 6 lähtee pois, ja 5 tulee lisää.', q: 'Montako autoa pihassa on nyt?' }], ['', 25, 'palloa', { s: 'Korissa on 23 palloa. Lapset ottavat 6 ja palauttavat 8.', q: 'Montako palloa korissa on nyt?' }], ['', 27, 'tarraa', { s: 'Oonalla on 28 tarraa. Hän antaa 9 pois ja saa 8 uutta.', q: 'Montako tarraa Oonalla on nyt?' }]]),
  ...num('jaa', [['', 33, 'pullaa', { s: 'Mummo leipoo 26 pullaa ja vielä 15 lisää. Vieraat syövät 8.', q: 'Montako pullaa jää?' }], ['', 23, 'euroa', { s: 'Leolla on 18 euroa. Hän saa 14 euroa lisää ja ostaa kirjan, joka maksaa 9 euroa.', q: 'Paljonko rahaa jää?' }], ['', 26, 'marjaa', { s: 'Aada poimii 17 marjaa ja Eino 16. He syövät 7 marjaa.', q: 'Montako marjaa jää?' }], ['', 24, 'kynää', { s: 'Luokassa on 19 kynää. Opettaja tuo 14 uutta, ja 9 menee rikki.', q: 'Montako ehjää kynää on?' }], ['', 27, 'kukkaa', { s: 'Puutarhassa on 21 kukkaa. Niitä istutetaan 14 lisää, ja 8 kuihtuu.', q: 'Montako kukkaa kukkii vielä?' }], ['', 22, 'korttia', { s: 'Viljolla on 16 korttia. Hän saa 15 lisää ja antaa 9 pois.', q: 'Montako korttia Viljolle jää?' }]])];

module.exports = {
  'G2-243': { items: [...MUOTO, ...ESINE] },
  'G2-511': { items: KAKSI },
  'G2-388': { items: ERO },
  'G2-319': { items: VIHJE },
  'G2-344': { items: [...JOMPI, ...POIS] },
  'G2-277': { items: KALE },
  'G2-216': { items: JAKO },
  'G3-372': { items: JAKOT },
  'G3-311': { items: YHT },
  'G2-352': { items: PARI },
  'G2-967': { items: [...LUKU, ...SOPII] },
  'G2-964': { items: [...PITUUS, ...OHJE] },
  'G2-940': { items: TAULU },
  'G2-971': { items: DIA },
  'G2-962': { items: REITTI },
  'G2-167': { items: [...OHJELMA, ...KOMENTO] },
  'G2-505': { items: [...VIRHE, ...PUUTTUVA] },
  'G2-973': { items: [...SANAT, ...LASKES] },
  'G2-513': { items: [...VAIHDA, ...EIRIITA] },
  'G2-145': { items: [...KERTO, ...PUUT] },
  'G2-146': { items: TAPA },
  'G2-841': { items: [...SUURIN, ...PALAT] },
  'G2-633': { items: [...KESTO, ...LOPPU] },
  'G2-637': { items: [...MITTAA, ...METRI] },
  'G2-632': { items: [...VAAKA, ...KILO] },
  'G2-503': { items: DESI },
  'G2-147': { items: LITRA },
  'G2-477': { items: YKS },
  'G2-293': { items: [...RIITTAA, ...TAKAISIN] },
  'G2-631': { items: [...EUROT, ...VAIHTO] },
  'G2-970': { items: MUUNNA },
  'G2-943': { items: [...TAVAT, ...PARIT] },
  'G2-002': { items: ARVAA },
  'G2-961': { items: [...VOIKO, ...TARINA] },
};
