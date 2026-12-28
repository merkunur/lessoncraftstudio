/**
 * _da-lit-3-sider-b.js: Danish 3. klasse pages of the units »Bøje navneord og tillægsord« and »Udsagnsord: nutid, datid og førnutid«
 * (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, esc, H2, P, pc } = D;
const G = require('../../../data/literacy/da-lit-3-gram.js');
const EGNE = 'Eleven vælger selv.', EGNEORD = 'Eleven samler egne ord.';
const stor = (s) => s[0].toUpperCase() + s.slice(1), n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
const small = (s, w) => X.small(s, w, `font-weight:800;color:${T.teal}`);

/* ---------------------------------------------------------------- nouns */
const HODE4 = ['en eller et', 'den, det', 'flere', 'de alle'];
function fire({ level, v }, rng) {
  let h = ''; const B = n(G.NAVN.filter((b) => b[1] !== 'bil'), level, v, level === 1 ? 6 : level === 2 ? 5 : 4, 'nv');
  const regel = () => D.regel('*ubestemt* ental: en bil · *bestemt* ental: bilen · *ubestemt* flertal: biler · *bestemt* flertal: bilerne');
  if (level === 1) {
    h += X.sec('Hvilken form passer til billedet?', () => { const mg = (w, k) => X.row(Array.from({ length: k }, () => pc(w, 42)).join(''), 2), M = B.concat(G.NAVN).filter((b, i, a) => P[b[1]] && b[1].length <= 5 && b[1] !== b[3] && a.indexOf(b) === i).slice(0, 4), pos = X.positions(rng, M.length, 2); return X.grid(M.map((b, i) => { const fl = (i + v) % 2; return D.K(X.row(X.num(i) + mg(b[1], fl ? (b[1].length > 4 ? 2 : 3) : 1) + D.wpick(rng, fl ? b[3] : b[1], [fl ? b[1] : b[3]], pos[i], { fs: 17, h: 34, minW: 50, calc: `antal:${b[1]}|${fl}` }), 8, 'width:100%;justify-content:space-between'), H2, 60, 'padding:4px 10px;'); }), 2, 7); });
    h += X.sec('Skriv den form, der mangler.', () => regel() + D.tabell(['ubestemt ental', 'bestemt ental', 'ubestemt flertal', 'bestemt flertal'], B.slice(0, 4).map((b, i) => [`${b[0]} ${b[1]}`, 0, 0, 0].map((x, k) => { const s = [`${b[0]} ${b[1]}`, b[2], b[3], b[4]][k]; return k === ((i + v) % 3) + 1 ? { k: s, c: `form:${b[1]}|${k}`, w: s } : s; })), [1, 1, 1, 1], { fs: 17 }));
    h += X.sec('Skriv en sætning med ordet i bestemt flertal.', () => D.apen(`for eksempel: ${stor(B[0][4])} er væk.`, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv de fire former. Ordet står i én af dem.', () => regel() + D.tabell(['ubestemt ental', 'bestemt ental', 'ubestemt flertal', 'bestemt flertal'], B.map((b, i) => [0, 1, 2, 3].map((k) => { const s = [`${b[0]} ${b[1]}`, b[2], b[3], b[4]][k]; return k === (i + v) % 4 ? s : { k: s, c: `form:${b[1]}|${k}`, w: s }; })), [1, 1, 1, 1], { fs: 17 }));
    h += X.sec('Sig »bilerne« højt. Hvilket bogstav kan du ikke høre?', () => D.apen('r', D.linje('Det er bogstavet', { lw: 150, w: 330 }), 'stumt-r'));
    h += X.sec('Skriv to sætninger: en med ental og en med flertal.', () => D.apen(EGNE, X.lines(2)));
  } else {
    const S = B.slice(0, 4);
    h += X.sec('Der mangler en endelse. Skriv hele ordet i den rigtige form.', () => regel() + D.skrivrad([[`Hvor er (${S[0][1]})? Jeg kan ikke finde dem.`, S[0][4]], [`Jeg kan se to (${S[1][1]}).`, S[1][3]], [`Kan du se (${S[2][1]}) derhenne? Der er kun ${S[2][0] === 'et' ? 'ét' : 'én'}.`, S[2][2]], [`Mange (${S[3][1]}) er væk.`, S[3][3]]], { lw: 190, calc: 'boej' }));
    h += X.sec('Find to navneord i din egen bog. Skriv de fire former.', () => D.tabell(['ubestemt ental', 'bestemt ental', 'ubestemt flertal', 'bestemt flertal'], [1, 2].map(() => [{ k: EGNEORD }, { k: EGNEORD }, { k: EGNEORD }, { k: EGNEORD }]), [1, 1, 1, 1]));
    h += X.sec('Hvorfor er det svært at høre, hvordan »bilerne« staves? Forklar.', () => D.apen('for eksempel: Man kan ikke høre r’et.', X.lines(2)));
  }
  X.note('Sig de fire former i kor. I bestemt flertal er r’et stumt, så ordet skal bygges: biler + ne.');
  return h;
}
const flereB = (b, k, sz = 44) => X.row(Array.from({ length: k }, () => pc(b[1], sz)).join(''), 2);
function skift({ level, v }, rng) {
  let h = ''; const MED = G.SKIFT.filter((b) => P[b[1]]), B = n(level === 1 ? MED : level === 3 ? G.SKIFT.filter((b) => b[1] !== 'bror') : G.SKIFT, level, v, level === 1 ? 6 : 5, 'sk');
  if (level === 1) {
    h += X.sec('Hvad hedder det, når der er flere? Sæt ring om ordet.', () => { const L = B.slice(0, 4), pos = X.positions(rng, 4, 2); return X.grid(L.map((b, i) => D.K(X.row(X.num(i) + pc(b[1], 44) + X.t(`${b[0]} ${b[1]}, to`, 16) + D.wpick(rng, b[3], [b[1]], pos[i] % 2, { fs: 16, h: 34, minW: 42, pad: 7, gap: 5, calc: `flere:${b[1]}` }), 7, 'width:100%;justify-content:space-between'), H2, 62, 'padding:4px 10px;')), 2, 7); });
    h += X.sec('Vokalen skifter. Skriv det bogstav, der er nyt.', () => D.regel('br*o*r → br*ø*dre   d*a*tter → d*ø*tre   n*a*t → n*æ*tter') + D.skrivrad(n(G.SKIFT.filter((b) => !['bror', 'datter', 'nat', 'tå'].includes(b[1]) && !B.slice(0, 4).includes(b)), 1, v, 4, 'sk2').map((b) => [`${b[1]} → ${b[3]}`, [...b[3]].find((c, i) => c !== b[1][i])]), { lw: 90, calc: 'nyvokal' }));
    h += X.sec('Skriv en sætning med et af ordene. Der skal være flere.', () => D.apen(`for eksempel: Jeg ser to ${B[0][3]}.`, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv ordet i flertal.', () => D.skrivrad(B.map((b) => [`en ${b[1]}, to ____`.replace('en barn', 'et barn'), b[3]]), { lw: 190, calc: 'flertal' }));
    h += X.sec('Skriv sætningen, så der er to.', () => D.svar(n([['Jeg har en bog.', 'Jeg har to bøger.'], ['En mand venter på bussen.', 'To mænd venter på bussen.'], ['Hun har mistet en tand.', 'Hun har mistet to tænder.'], ['Et barn leger i sandet.', 'To børn leger i sandet.'], ['En gås går over vejen.', 'To gæs går over vejen.'], ['Vi sov der en nat.', 'Vi sov der to nætter.'], ['Bonden har en ko.', 'Bonden har to køer.'], ['Ræk mig en hånd.', 'Ræk mig to hænder.'], ['Der svømmer en and.', 'Der svømmer to ænder.'], ['Han har en bror.', 'Han har to brødre.']].filter((x) => !B.some((b) => x[0].includes(` ${b[1]}`))), 2, v, 2, 'sf'), 1, { calc: 'toer' }));
    h += X.sec('Find den vokal, der skifter: Skriv to par.', () => D.apen('for eksempel: o–ø (bog, bøger), a–æ (mand, mænd)', X.lines(1)));
  } else {
    h += X.sec('Skriv de tre former, der mangler.', () => D.tabell(['ental', 'bestemt ental', 'flertal', 'bestemt flertal'], B.slice(0, 4).map((b) => [`${b[0]} ${b[1]}`, { k: b[2], c: `form:${b[1]}|1` }, { k: b[3], c: `form:${b[1]}|2` }, { k: b[4], c: `form:${b[1]}|3` }]), [1, 1, 1, 1], { fs: 17 }));
    const F = [['To [bror|brødre] gik på jagt efter tre [gås|gæs]. De havde ømme [fod|fødder], for de havde gået i to [nat|nætter].'], ['Alle [barn|børn] skal vaske [hånd|hænder] før maden. Bagefter børster de [tand|tænder] og læser i to [bog|bøger].'], ['På marken gik fem [ko|køer] og kiggede på nogle [mand|mænd]. Over dem fløj der [and|ænder] mod søen. Deres to [datter|døtre] vinkede.'], ['Mellem træets mange [rod|rødder] boede der [mus|mus]. De bed i [bog|bøger] og talte deres [tå|tæer] i de lange [nat|nætter].'], ['Tre stærke [mand|mænd] løftede båden med deres seks [hånd|hænder]. Deres to [bror|brødre] stod med våde [fod|fødder] og grinede.']][(v - 1) % 5][0];
    h += X.sec('Alle ordene med fejl skal stå i flertal. Find dem, og skriv dem rigtigt.', () => D.fejltekst(F) + D.fejllinjer(F, { cols: 4 }));
    h += X.sec('Skriv en lille historie med mindst tre af ordene i flertal.', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('Der er ingen regel for, hvilke ord der skifter vokal. De skal læres som par. Byg et par op på væggen, hver gang klassen finder et.');
  return h;
}
function flertal({ level, v }, rng) {
  let h = ''; const al = (b, g) => [b[1], b[3], g], R = [...G.NAVN.slice(0, 14).map((b) => al(b, 0)), ...G.SKIFT.map((b) => al(b, 1)), ...G.ENS.map((b) => al(b, 2))];
  const tag = (g, k, s) => n(R.filter((x) => x[2] === g), level, v, k, s);
  if (level === 1) {
    h += X.sec('Hvordan bliver ordet til flere? Sæt ring om A, B eller C.', () => D.par(['A Kun en ny endelse.', 'B Vokalen skifter.', 'C Det samme ord.'].map((s) => D.C(X.p(s, D.third - 24, 16, { lh: 20 }), D.third, 42)), 8) + D.gruppe(rng, X.unpat(rng, [...tag(0, 3, 'a'), ...tag(1, 2, 'b'), ...tag(2, 3, 'c')], (x) => x[2]).map((x) => [`en, to … ${x[0]} → ${x[1]}`.replace('en, to … ', ''), x[2]]), ['A', 'B', 'C'], { calc: 'endelse', fast: true, qs: 18, h: 40 }));
    h += X.sec('Skriv ordet i flertal.', () => D.skrivrad(n(G.ENS, 1, v + 2, 2, 'd').map((b) => [`${b[0]} ${b[1]}, mange ____`, b[3]]), { lw: 180, calc: 'flertal' }));
  } else if (level === 2) {
    const L = [...tag(0, 2, 'a'), ...tag(1, 2, 'b'), ...n(R.filter((x) => x[2] === 2 && x[0] !== 'får'), 2, v, 2, 'c')];
    h += X.sec('Skriv ordene i den rigtige kolonne. Skriv dem i flertal.', () => D.ordrad(D.bland(rng, L).map((x) => x[0]), { fs: 18 }) + D.kolonner([['kun ny endelse', L.filter((x) => x[2] === 0).map((x) => x[1])], ['vokalen skifter', L.filter((x) => x[2] === 1).map((x) => x[1])], ['det samme ord', L.filter((x) => x[2] === 2).map((x) => x[1])]], 2));
    h += X.sec('Er der en eller flere? Se på de små ord.', () => D.gruppe(rng, n([['Mit får er væk.', 0], ['Mine får er væk.', 1], ['Et lille dyr gemmer sig.', 0], ['Mange små dyr gemmer sig.', 1], ['Den fisk er stor.', 0], ['De fisk er store.', 1], ['Der kører et tog.', 0], ['Der kører to tog.', 1], ['Et æg er i stykker.', 0], ['Alle æg er i stykker.', 1]], 2, v, 4, 'e'), ['en', 'flere'], { calc: 'taller' }));
    h += X.sec('Skriv en sætning med »mange får«.', () => D.apen('for eksempel: Der går mange får på marken.', X.lines(1)));
  } else {
    const L = [...tag(0, 2, 'a'), ...tag(1, 2, 'b'), ...tag(2, 2, 'c')];
    h += X.sec('Skriv ordet i flertal. Er der en regel, eller er det specielt?', () => D.skrivrad(D.bland(rng, L).map((x) => [`Jeg tæller tre (${x[0]}).`, x[1]]), { lw: 190, calc: 'flertal' }));
    h += X.sec('Lav en huskeregel for et svært ord. Skriv eller tegn den.', () => D.apen(EGNE, X.lines(1)) + X.draw('', 90));
    h += X.sec('Find tre ord derhjemme eller i klassen, som er ens i ental og flertal.', () => D.apen('for eksempel: får, dyr, tog, år, sko', X.lines(1)));
  }
  X.note('Tallet foran viser det: »et får« og »ti får«. Lad eleverne samle ord til de tre kolonner i en uge.');
  return h;
}
function boejTil({ level, v }, rng) {
  let h = '';
  const TB = n(G.TIL.filter((t) => t[0] !== 'rød'), 2, v, 3, 'tt'), LILLE = D.regel('en *rød* bil    et *rødt* hus    flere *røde* biler', { ph: 'en <b style="color:#1B6B5F">rød</b> bil&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;et <b style="color:#1B6B5F">rødt</b> hus&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;to <b style="color:#1B6B5F">røde</b> biler' });
  if (level === 1) {
    const S = n(G.TILS.filter((s) => s[1] !== 'rød'), 1, v, 6, 'ts');
    h += X.sec('Hvilken form passer? Se på det lille ord foran.', () => LILLE + D.rad(rng, S.map((s) => { const f = G.TIL.find((t) => t[0] === s[1]); return [s[0], s[2], f.filter((x) => x !== s[2])]; }), { calc: 'tilform', fs: 16, qs: 17 }));
    h += X.sec('Beskriv to ting i klassen. Brug en farve.', () => D.apen('for eksempel: en grøn tavle, et hvidt bord', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv ordet i den form, der passer.', () => LILLE + D.skrivrad(n(G.TILS.filter((s) => s[1] !== 'rød' && !TB.some((t, i) => t[(i + v) % 3] === s[2])), 2, v, 5, 'ts').map((s) => [s[0].replace('____', `(${s[1]})`), s[2]]), { lw: 160, calc: 'tilform' }));
    h += X.sec('Lav skemaet færdigt.', () => D.tabell(['en …', 'et …', 'to …'], TB.map((t, i) => t.map((x, k) => (k === (i + v) % 3 ? x : { k: x, c: `til:${t[0]}|${k}` }))), [1, 1, 1]));
  } else {
    const F = G.TILF[(v - 1) % 5];
    h += X.sec('Skriv sætningen, så der er flere.', () => D.svar(n(G.FLERTAL.filter((f) => !/røde/.test(f[0])), 3, v, 3, 'fl'), 1, { calc: 'tilflere' }));
    h += X.sec(`Find ${D.fejl(F).par.length} tillægsord med forkert endelse. Skriv dem rigtigt.`, () => D.fejltekst(F) + D.fejllinjer(F, { cols: D.fejl(F).par.length > 4 ? 3 : 4 }));
    h += X.sec('Beskriv dit værelse eller et andet rum. Brug fire tillægsord.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Prøv med et ord som »sød«: en sød kat, et sødt lam, to søde katte. »Blå« og »grå« får ikke -e, og »lille« bliver til »små«.');
  return h;
}
const LANGE = G.MERE.filter((m) => m !== 'spændende');
function grader({ level, v }, rng) {
  let h = ''; const boks = () => D.regel('høj – højere – højest      *spændende – mere spændende – mest spændende*');
  if (level === 1) {
    const B = [...n(G.GRADE.filter((g) => g[0] !== 'høj'), 1, v, 2, 'g1'), ...n(G.GRAD, 1, v, 2, 'g2')];
    h += X.sec('Skriv det, der mangler.', () => D.tabell(['', 'mere end en anden', 'mest af alle'], B.map((b, i) => [b[0], (i + v) % 2 ? { k: b[1], c: `grad:${b[0]}|1` } : b[1], (i + v) % 2 ? b[2] : { k: b[2], c: `grad:${b[0]}|2` }]), [1, 1.2, 1.2]));
    h += X.sec('Lange ord får »mere« og »mest« foran.', () => boks() + D.rad(rng, n(G.MERE, 1, v, 3, 'm').map((m, i) => [`${G.MERES[m]} er ____ ${m} ${(i + v) % 2 ? 'end min' : 'af alle'}.`, (i + v) % 2 ? 'mere' : 'mest', [(i + v) % 2 ? 'mest' : 'mere']]), { calc: 'mere' }));
    h += X.sec('Vælg den form, der passer.', () => D.rad(rng, n(G.GRADS.filter((s) => !/ /.test(s[1]) && !B.some((b) => b.includes(s[1]))), 1, v, 3, 'gs'), { calc: 'grads', fs: 16, qs: 17 }));
  } else if (level === 2) {
    const S = n(G.GRADS, 2, v, 5, 'gs');
    h += X.sec('Vælg den form, der passer i sætningen.', () => D.rad(rng, S, { calc: 'grads', fs: 16, qs: 17 }));
    h += X.sec('Sammenlign to ting. Brug »end« og »lige så … som«.', () => D.apen('for eksempel: Min taske er tungere end din.', D.linje('… end …', { lw: 130 })) + D.apen('for eksempel: Du er lige så høj som mig.', D.linje('lige så … som …', { lw: 130 })));
    h += X.sec('Skriv de to former, der mangler.', () => D.tabell(['', 'mere end en anden', 'mest af alle'], [n(G.GRAD, 2, v, 1, 'g2')[0], [LANGE[(v + 2) % 7], 'mere ' + LANGE[(v + 2) % 7], 'mest ' + LANGE[(v + 2) % 7]]].map((b) => [b[0], { k: b[1], c: `grad:${b[0]}|1` }, { k: b[2], c: `grad:${b[0]}|2` }]), [1, 1.2, 1.2]));
  } else {
    const t = G.TAL[(v - 1) % 5], R = t.r;
    h += X.sec('Læs tabellen.', () => D.C(X.col(D.over(`${t.t} (omkring)`, { fs: 18 }) + D.bland(rng, R).map((r) => X.row(`<div style="width:220px">${X.t(r[0], 18)}</div>` + X.t(`${String(r[1]).replace(/^(\d)(\d{3})$/, '$1.$2')} ${t.e}`, 18), 10)).join(''), 4), W, 60, 'padding:8px 16px;', ' data-no-text="1"'));
    h += X.sec('Skriv tre sætninger om tallene.', () => D.apen(`for eksempel: ${stor(R[0][0])} er ${t.g[0]} end ${R[1][0]}.`, D.linje('… end …', { lw: 130 }), 'tal') + D.apen(`for eksempel: ${stor(R[0][0])} er ${t.g[1]}.`, D.linje('… af alle', { lw: 130 }), 'tal') + D.apen(`for eksempel: ${stor(R[2][0])} er ikke lige så ${t.ord}${/^et /.test(R[2][0]) ? 't' : ''} som ${R[1][0]}.`, D.linje('ikke lige så …', { lw: 130 }), 'tal'));
    h += X.sec('Skriv de to former, der mangler.', () => D.tabell(['', 'mere end en anden', 'mest af alle'], [n(G.GRAD, 3, v, 1, 'g2')[0], [LANGE[(v + 5) % 7], 'mere ' + LANGE[(v + 5) % 7], 'mest ' + LANGE[(v + 5) % 7]]].map((b) => [b[0], { k: b[1], c: `grad:${b[0]}|1` }, { k: b[2], c: `grad:${b[0]}|2` }]), [1, 1.2, 1.2]));
    h += X.sec('Lav din egen lille tabel med tre ting. Skriv en sætning til den.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Korte ord får -ere og -est, lange ord får mere og mest. God, gammel, lille og få har egne former, som skal læres.');
  return h;
}
function iglig({ level, v }, rng) {
  let h = ''; const regel = () => D.regel('gift + *ig* = giftig      ven + *lig* = venlig');
  if (level === 1) {
    const B = n(G.IGLIG.filter((b) => !['gift', 'ven'].includes(b[0])), 1, v, 6, 'il');
    h += X.sec('Får ordet -ig eller -lig? Sæt ring om endelsen.', () => regel() + D.rad(rng, X.unpat(rng, X.rot(B.slice(0, 5), v), (x) => x[2]).map((b) => [`${b[0]} + ____`, `-${b[2]}`, [b[2] === 'ig' ? '-lig' : '-ig']]), { calc: 'iglig' }));
    h += X.sec('Skriv de hele ord.', () => X.grid(B.slice(0, 4).map((b, i) => D.K(X.row(X.num(i) + X.t(b[0], 18) + X.t('→', 18) + X.open(b[1], X.lines(1, { w: 170, h: 46, write: b[1] }), `ord:${b[0]}`), 8), H2, 54, 'padding:2px 12px;')), 2, 6));
    h += X.sec('Sig ordene højt. Hvilket bogstav til sidst hører du ikke?', () => D.apen('g', D.linje('Bogstavet', { lw: 95, w: 250 }), 'stumt-g'));
  } else if (level === 2) {
    const B = n(G.IGLIG.filter((b) => !['gift', 'ven'].includes(b[0])), 2, v, 6, 'il');
    h += X.sec('Lav ordet i parentes til et tillægsord med -ig eller -lig.', () => regel() + D.skrivrad(B.map((b) => [b[3].replace('____', `(${b[0]})`), b[1]]), { lw: 165, calc: 'dan' }));
    h += X.sec('Find selv et ord på -ig og et ord på -lig.', () => D.apen('for eksempel: dygtig, dejlig', D.linje('-ig:', { lw: 50, w: W / 2 }) + D.linje('-lig:', { lw: 50, w: W / 2 })));
  } else {
    const B = n(G.IGLIG, 3, v, 6, 'il');
    h += X.sec('Skriv det tillægsord, der passer til forklaringen.', () => D.skrivrad(B.slice(0, 4).map((b) => [`${G.IGFORK[b[0]]} (${b[0]})`, b[1]]), { lw: 180, calc: 'dan' }));
    const T3 = ['Vores [årlige|årlige] tur gik til en [roli|rolig] sø. En [venli|venlig] mand lånte os en båd. »Vandet er ikke [farli|farligt],« sagde han. Vi tog redningsveste på, for selv en [modi|modig] sømand skal passe på.', 'Den [heldi|heldige] vinder var en [barnli|barnlig] gammel dame. Hun fik en [kunsti|kunstig] fugl og blev så [lykkeli|lykkelig], at hun dansede. »Det bliver en [festli|festlig] aften!« råbte hun.', 'Pas på den [gifti|giftige] svamp! Den ser [venli|venlig] ud med sin røde hat. Men en [klog|klog] mus går en [dagli|daglig] tur uden om den. Musen er ikke [modi|modig], bare [forsigti|forsigtig].', 'Der blæste en [krafti|kraftig] vind den [sommerli|sommerlige] aften. Katten var [skyldi|skyldig], for dugen lå på jorden. Heldigvis blev farmor [roli|rolig] igen og hentede en ny [festli|festlig] dug.', 'Min [dagli|daglige] vej til skole går over en [farli|farlig] vej. En [venli|venlig] skolepatrulje hjælper os. Jeg er [lykkeli|lykkelig] for den gule vest, og jeg føler mig [modi|modig] hver morgen.'][(v - 1) % 5];
    const t3 = T3.replace(/\[farli\|farligt\]/, '[farlit|farligt]').replace(/\[(\w*i)\|(\w+ige)\]/g, (m, a, b) => `[${a}e|${b}]`);
    h += X.sec('Det stumme g er glemt. Skriv ordene rigtigt.', () => D.fejltekst(t3) + D.fejllinjer(t3, { cols: 3 }));
    h += X.sec('Skriv en sætning med to ord på -ig eller -lig.', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Man siger »farli«, men skriver farlig. Prøv ordet i flertal: farlige. Der er g’et også. I farlig falder e’et væk: fare → farlig.');
  return h;
}
const FARVE = ['navneord', 'udsagnsord', 'tillægsord'];
function jagt({ level, v }, rng) {
  const K = D.tekstNr(G.KLASSE, level, v, [0, 2, 4]); let h = ''; const kort = () => D.par([['navneord', 'en eller et foran'], ['udsagnsord', 'jeg … nu, jeg … i går'], ['tillægsord', 'hvordan er det?']].map(([a, b]) => D.C(X.col(X.t(a, 17, { style: `color:${T.teal}` }) + X.p(b, D.third - 24, 15, { lh: 19 }), 1), D.third, 50)), 8);
  if (level === 1) {
    const L = X.unpat(rng, [...n(K.n, 1, v, 3, 'n').map((w) => [w, 0]), ...n(K.u, 1, v, 3, 'u').map((w) => [w, 1]), ...n(K.x, 1, v, 2, 'x').map((w) => [w, 2])], (x) => x[1]);
    h += X.sec('Læs teksten.', () => kort() + D.avsnitt([K.a], { t: K.t, html: D.strek(L.map((x) => x[0])) }));
    h += X.sec('Hvilken ordklasse hører ordet til?', () => D.gruppe(rng, L, FARVE, { calc: 'klasse', fast: true, h: 38 }));
  } else if (level === 2) {
    h += X.sec('Streg navneord røde, udsagnsord blå og tillægsord grønne.', () => kort() + D.avsnitt([K.a], { t: K.t, fs: 19 }));
    h += X.sec('Skriv tre af hver slags.', () => { return D.kolonner([['navneord', K.n], ['udsagnsord', K.u], ['tillægsord', K.x]], 3); });
    h += X.sec('Lav en sætning med et ord fra hver kolonne.', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Læs teksten, og find alle udsagnsord og tillægsord.', () => D.avsnitt([K.a], { t: K.t, fs: 18 }) + [['udsagnsord', K.u], ['tillægsord', K.x]].map(([s, k]) => D.K(X.row(X.col(X.t(s, 17) + X.small(`der er ${k.length}`, 90), 0) + X.open(k.join(', '), X.lines(k.length > 4 ? 2 : 1, { w: W - 140, h: 44, write: k.join(', ') }), `find:${K.t}|${s}`), 10, 'width:100%;justify-content:space-between'), W, 56, 'padding:3px 12px;')).join(''));
    h += X.sec('Skift alle tillægsordene ud. Skriv teksten igen, så stemningen bliver en anden.', () => D.apen(`Eleven skifter disse ord ud: ${K.x.join(', ')}.`, X.lines(3)));
    h += X.sec('Hvordan kan du vide, at et ord er et udsagnsord? Forklar.', () => D.apen('for eksempel: Man kan sætte det i datid.', X.lines(1)));
  }
  X.note('Tre prøver: Kan man sætte en eller et foran? Kan man skifte mellem nu og i går? Fortæller ordet, hvordan noget er?');
  return h;
}

/* ---------------------------------------------------------------- verbs */
const KL = { e: 0, t: 1, s: 2 };
function datid({ level, v }, rng) {
  let h = '', used = []; const af = (k, m, s) => n(G.UDS.filter((u) => u[5] === k && !(level === 1 && ['hoppe', 'læse', 'løbe'].includes(u[0]))), level, v, m, s), bok = () => D.par(['-ede: hoppede', '-te: læste', 'ny form: løb'].map((s) => D.C(X.t(s, 17), D.third, 38, 'justify-content:center;')), 8);
  if (level === 1) {
    h += X.sec('Hvilken slags datid er det? Sæt ring om svaret.', () => bok() + D.gruppe(rng, X.unpat(rng, used = [...af('e', 3, 'e'), ...af('t', 2, 't'), ...af('s', 3, 's')], (u) => u[5]).map((u) => [`${u[0]} → ${u[2]}`, KL[u[5]]]), ['-ede', '-te', 'ny form'], { calc: 'datid', fast: true, qs: 18, h: 40 }));
    h += X.sec('Skriv ordet i datid: I går …', () => D.skrivrad(n(G.DATS.filter((s) => s[1] !== 'hoppe' && !used.some((u) => u[0] === s[1])), 1, v, 2, 'd').map((s) => [s[0].replace('____', `(${s[1]})`), G.UDS.find((u) => u[0] === s[1])[2]]), { lw: 160, calc: 'datid2' }));
  } else if (level === 2) {
    h += X.sec('Skriv udsagnsordet i datid.', () => D.skrivrad(D.bland(rng, ['e', 't', 's'].flatMap((k) => n(G.DATS.filter((s) => G.UDS.find((u) => u[0] === s[1])[5] === k), 2, v, k === 'e' ? 1 : 2, 'd' + k).map((s) => (used.push([G.UDS.find((u) => u[0] === s[1])[2], k]), s)))).map((s) => [s[0].replace('____', `(${s[1]})`), G.UDS.find((u) => u[0] === s[1])[2]]), { lw: 160, calc: 'datid2' }));
    h += X.sec('Skriv dine svar i den rigtige kolonne, og find ét mere til hver.', () => D.kolonner(['e', 't', 's'].map((k) => [['-ede', '-te', 'ny form'][KL[k]], [...used.filter((s) => s[1] === k).map((s) => s[0]), 'et ord mere']]), 3));
  } else {
    const L = [...af('e', 1, 'e'), ...af('t', 2, 't'), ...af('s', 3, 's')];
    h += X.sec('Skriv de fire former.', () => D.tabell(['navnemåde', 'nutid', 'datid', 'førnutid'], L.slice(0, 4).map((u) => [`at ${u[0]}`, { k: u[1], c: `ud:${u[0]}|1` }, { k: u[2], c: `ud:${u[0]}|2` }, { k: `${u[4]} ${u[3]}`, c: `ud:${u[0]}|3` }]), [1, 1, 1, 1.2], { fs: 17 }));
    h += X.sec('Skriv om noget, du gjorde i går. Brug mindst fire udsagnsord i datid.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec('Hvilken datid var sværest at skrive? Skriv ordet, og øv det.', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Sig »i går« før ordet. Hører man »-ede« eller »-te«, eller er der kommet et helt nyt ord? Ved ord som gå og rejse kan både har og er være rigtigt i førnutid.');
  return h;
}
function foernutid({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('*har* med de fleste ord: har hørt      *er*, når noget flytter sig eller bliver anderledes: er startet');
  if (level === 1) {
    h += X.sec('Skal der stå »har« eller »er«?', () => bok() + D.rad(rng, X.unpat(rng, n(G.FORS, 1, v, 7, 'f'), (s) => s[1]).map((s) => [s[0], s[1], [s[1] === 'har' ? 'er' : 'har']]), { calc: 'harer' }));
    h += X.sec('Skriv noget, du har gjort i dag.', () => D.apen('for eksempel: Jeg har spist en bolle.', D.start('Jeg har', 0)));
  } else if (level === 2) {
    h += X.sec('Skriv »har« eller »er« og udsagnsordet i førnutid.', () => bok() + D.skrivrad(n(G.FORS, 2, v, 5, 'f').map((s) => [s[0].replace(/____ (.*?)(\S*)\b/, '____ $1$2').replace(` ${s[2]}`, ` (${G.UDS.find((u) => u[3] === s[2])[0]})`), `${s[1]} ${s[2]}`]), { lw: 210, calc: 'foernu' }));
    h += X.sec('Skriv to sætninger: en med »har« og en med »er«.', () => D.apen('for eksempel: Jeg har malet. Bussen er kørt.', X.lines(2)));
  } else {
    const L = n(G.UDS.filter((u) => !['gå', 'rejse', 'flytte', 'vokse'].includes(u[0])), 3, v, 4, 'u');
    h += X.sec('Skriv sætningen i førnutid.', () => D.svar(n([['Vi bager en kage.', 'Vi har bagt en kage.'], ['Far køber ind.', 'Far har købt ind.'], ['Toget kommer.', 'Toget er kommet.'], ['Jeg skriver et brev.', 'Jeg har skrevet et brev.'], ['Gæsterne går.', 'Gæsterne er gået.'], ['Hun finder en sten.', 'Hun har fundet en sten.'], ['Bladene falder.', 'Bladene er faldet.'], ['De synger en sang.', 'De har sunget en sang.'], ['Isen bliver blød.', 'Isen er blevet blød.'], ['Du glemmer din hue.', 'Du har glemt din hue.']], 3, v, 3, 'o'), 1, { calc: 'tilfoernu' }));
    h += X.sec('Lav skemaet færdigt.', () => D.tabell(['nutid', 'datid', 'førnutid'], L.slice(0, 2).map((u) => [u[1], { k: u[2], c: `ud:${u[0]}|2` }, { k: `${u[4]} ${u[3]}`, c: `ud:${u[0]}|3` }]), [1, 1, 1.2]));
    h += X.sec('Skriv en besked: Hvad har du allerede gjort i dag?', () => D.apen('for eksempel: Hej far. Jeg har fodret katten …', X.lines(3)));
  }
  X.note('Førnutid har altid to ord: et hjælpeord og en form, der ender på -t eller -et. Nogle ord kan få både har og er; de står ikke på arket.');
  return h;
}
function fremtid({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = X.unpat(rng, [0, 1, 2].flatMap((k) => n(G.TID.filter((t) => t[1] === k), 1, v, k === 2 ? 3 : 2, 't' + k)), (x) => x[1]);
    h += X.sec('Hvornår sker det? Sæt ring om svaret.', () => D.gruppe(rng, L, ['før', 'nu', 'senere'], { calc: 'tid', fast: true }));
    h += X.sec('Hvilke ord viser, at det sker senere? Skriv dem.', () => D.regel('I morgen skal vi bage.      Jeg vil være kok, når jeg bliver stor.      I morgen rejser vi.') + D.apen('for eksempel: i morgen, skal, vil, når jeg bliver stor', X.lines(1)));
    h += X.sec('Hvad skal du i morgen? Skriv.', () => D.apen(EGNE, D.start('I morgen skal jeg', 1)));
  } else if (level === 2) {
    h += X.sec('Skriv sætningen, så det sker senere. Brug »skal«.', () => D.svar(n(G.FREM, 2, v, 6, 'fr').map((f) => [f[0], `for eksempel: ${f[1]}`]), 1, { calc: 'frem' }));
    h += X.sec('Hvad vil du, når du bliver voksen? Skriv tre ting.', () => D.apen(EGNE, D.start('Når jeg bliver voksen, vil jeg', 3)));
  } else {
    h += X.sec('Lav en plan for klassens tur. Skriv, hvad I skal.', () => D.tabell(['Hvornår', 'Det skal vi'], ['Først', 'Efter frokost', 'Til sidst'].map((s) => [s, { k: 'for eksempel: Først skal vi …', c: 'plan' }]), [1, 4]));
    h += X.sec('Skriv det samme på to måder: med »skal« og uden »skal«.', () => D.svar(n(G.FREM, 3, v, 2, 'fr').map((f) => [f[1], `for eksempel: ${uden(f)}`]), 1, { calc: 'uden-skal' }));
    h += X.sec('Skriv en spådom om år 2050. Hvad vil der ske?', () => D.apen(EGNE, D.start('I år 2050 vil', 2)));
  }
  X.note('Dansk har ingen særlig form for det, der ikke er sket endnu. Vi bruger skal, vil eller nutid sammen med et ord for tiden.');
  return h;
}
const uden = (f) => { const m = /^(.*?) skal (vi|jeg|holdet|Ida|bandet|Malthe|Storm|Zara) /.exec(f[1]), a = f[0].match(/^I dag (\S+) (.*)$/); return `${m[1]} ${a[1]} ${a[2]}`; };
const medUds = (t) => (s) => { const f = [...new Set(D.former(t).map((x) => x[0]))]; return D.strek(f)(s); };
function tilIgaar({ level, v }, rng) {
  let h = '';
  if (level < 3) {
    const t = G.NUTID[(v - 1 + (level - 1) * 2) % 5], F = D.former(t.a), U = F.filter((x, i) => F.findIndex((y) => y[0] === x[0]) === i);
    h += X.sec('Læs historien. Den sker nu.', () => D.avsnitt([D.vaelgForm(t.a, 0)], { t: t.t, html: medUds(t.a) }));
    if (level === 1) {
      const L = X.rot(U, v).slice(0, 5);
      h += X.sec('Find ordet i datid. Skriv bogstavet.', () => D.koble(rng, L, {}));
      h += X.sec('Flyt de to første sætninger til i går.', () => D.apen(D.vaelgForm(t.a, 1).match(/^(?:[^.!?]*[.!?]){2}/)[0], X.lines(3), 'igaar'));
    } else {
      h += X.sec('Skriv hele historien, som om den skete i går.', () => D.apen(D.vaelgForm(t.a, 1), X.lines(7), 'igaar'));
      h += X.sec('Hvilket udsagnsord var sværest at flytte? Hvad skete der med det?', () => D.apen('for eksempel: Går bliver til gik.', X.lines(1)));
    }
  } else {
    const t = G.PERSON[(v - 1) % 5];
    h += X.sec(`Læs historien. Det er »jeg«, der fortæller.`, () => D.avsnitt([D.vaelgForm(t.a, 0)], { t: t.t }));
    h += X.sec(`Fortæl den om en anden. Skriv ${t.hvem} i stedet for jeg.`, () => D.regel(t.hvem === 'hun' ? 'jeg → *hun*      mig → *hende*      min → *sin* eller *hendes*' : 'jeg → *han*      mig → *ham*      min → *sin* eller *hans*') + D.apen(D.vaelgForm(t.a, 1), X.lines(6), 'person'));
    h += X.sec('Skriv to ord, du skiftede ud, og hvorfor.', () => D.apen(`for eksempel: Jeg skiftede »jeg« ud med »${t.hvem}« og »min« ud med »sin«, fordi historien nu handler om en anden.`, X.lines(1)));
  }
  X.note('Læs begge udgaver højt. Hvad gør det ved historien, at den er sket, eller at en anden fortæller den?');
  return h;
}
function ellerR({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Prøv med *hoppe* og *hopper*. Kan man sige »hopper«, skal der *r* på. Kan man sige »hoppe«, skal der *ikke* r på.'), I = G.RIN.filter((x) => x[3] === 'i'), R = G.RIN.filter((x) => x[3] === 'p');
  if (level === 1) {
    const L = X.unpat(rng, [...n(I, 1, v, 3, 'i'), ...n(R, 1, v, 4, 'p')], (x) => x[3]);
    h += X.sec('Hvilket ord passer?', () => bok() + D.rad(rng, L.map((x) => { const w = G.RIN.find((y) => y[1] === x[1] && y[3] === 'p')[2]; return [x[0], x[2], [x[2] === w ? x[1] : w]]; }), { calc: 'medr' }));
    h += X.sec('Skriv den samme sætning med »kan«.', () => D.svar([[`Han ${['kører', 'svarer', 'bærer', 'sparer', 'lærer'][v % 5]} hurtigt.`.replace('bærer hurtigt', 'bærer kassen').replace('sparer hurtigt', 'sparer på strømmen'), `Han kan ${['køre hurtigt', 'svare hurtigt', 'bære kassen', 'spare på strømmen', 'lære hurtigt'][v % 5]}.`]], 1, { calc: 'medkan' }));
  } else if (level === 2) {
    const L = X.unpat(rng, [...n(I, 2, v, 4, 'i'), ...n(R, 2, v, 4, 'p')], (x) => x[3]);
    h += X.sec('Skriv ordet med eller uden r. Sæt streg under det, der hjælper.', () => bok() + D.skrivrad(L.map((x) => [x[0].replace('____', `(${x[1]})`), x[2]]), { lw: 140, calc: 'medr', lh: 42, h: 46 }));
    h += X.sec('Vælg en af sætningerne. Forklar en makker, hvorfor ordet staves sådan.', () => D.apen('for eksempel: Der står at foran, så der skal ikke r på.', X.lines(1)));
  } else {
    const t = G.RINF[(v - 1) % 5], f = D.fejl(t.a);
    h += X.sec(`Der er ${f.par.length} fejl med r i teksten. Find dem.`, () => D.fejltekst(t.a, { t: t.t }));
    h += X.sec('Skriv ordene rigtigt.', () => D.fejllinjer(t.a, { cols: 4 }));
    h += X.sec('Skriv to sætninger med det samme ord: en med r og en uden r.', () => D.apen('for eksempel: Jeg kører bil. Jeg kan køre bil.', X.lines(2)));
    h += X.sec('Hvilke ord fortæller dig, at der ikke skal r på?', () => D.apen('at, kan, vil, skal, må', X.lines(1), 'hjaelp'));
  }
  X.note('Man kan ikke høre forskel på køre og kører. Derfor skal øret have hjælp af et andet ord: hoppe eller hopper.');
  return h;
}
const PAGES = {
  'G3-151': { fn: fire, mode: 'fire-former', short: 'navneordets fire former', aim: 'Eleven bøjer navneord i ental og flertal, ubestemt og bestemt, og husker det stumme r i bilerne.', hint: 'Lav fire hjørner i klassen, et til hver form, og lad eleverne gå hen til den form, du siger.' },
  'G3-533': { fn: skift, mode: 'vokalen-skifter', short: 'når vokalen skifter', aim: 'Eleven skriver navneord, der skifter vokal i flertal, for eksempel bog og bøger.', hint: 'Spil huskespil med ental på det ene kort og flertal på det andet.' },
  'G3-532': { fn: flertal, mode: 'flertal', short: 'tre slags flertal', aim: 'Eleven sorterer navneord efter, hvordan de danner flertal, og kender dem, der er ens.', hint: 'Lad eleverne finde ti ord i et reklameblad og sætte dem i de tre kolonner.' },
  'G3-452': { fn: boejTil, mode: 'tillaegsord', short: 'rød, rødt, røde', aim: 'Eleven bøjer tillægsord, så de passer til navneordets køn og tal.', hint: 'Lad eleverne bytte navneordet ud og høre, om tillægsordet også skal skifte.' },
  'G3-657': { fn: grader, mode: 'gradboejning', short: 'mere og mest', aim: 'Eleven sammenligner med -ere og -est, med mere og mest og med ord, der har egne former.', hint: 'Lad tre elever sammenligne deres sko, skridt eller blyanter med hele sætninger.' },
  'G3-984': { fn: iglig, mode: 'ig-lig', short: 'ord på -ig og -lig', aim: 'Eleven danner tillægsord på -ig og -lig og husker det stumme g.', hint: 'Skriv ordet i flertal på tavlen (farlige), så g’et bliver synligt.' },
  'G3-743': { fn: jagt, mode: 'ordklasser', short: 'jagt på ordklasser', aim: 'Eleven finder navneord, udsagnsord og tillægsord i en tekst og bruger en prøve til hver.', hint: 'Lad tre grupper lede efter hver sin ordklasse i den samme side af en bog.' },
  'G3-152': { fn: datid, mode: 'datid', short: 'tre slags datid', aim: 'Eleven skriver datid med -ede og -te og kender udsagnsord, der får en ny form.', hint: 'Lad eleverne fortælle en makker, hvad de gjorde i går, mens makkeren skriver udsagnsordene.' },
  'G3-656': { fn: foernutid, mode: 'foernutid', short: 'har læst, er rejst', aim: 'Eleven danner førnutid med har eller er og den rigtige form af udsagnsordet.', hint: 'Leg »Hvad har jeg gjort?«: En elev ændrer noget i rummet, de andre gætter med har.' },
  'G3-742': { fn: fremtid, mode: 'fremtid', short: 'skal og vil', aim: 'Eleven skriver om det, der ikke er sket endnu, med skal, vil eller nutid og et ord for tiden.', hint: 'Skriv ugens plan på tavlen med hele sætninger: På torsdag skal vi …' },
  'G3-060': { fn: tilIgaar, mode: 'flyt-historien', short: 'flyt historien', aim: 'Eleven skriver en tekst om fra nutid til datid eller fra jeg til hun eller han.', hint: 'Lad to elever læse hver sin udgave højt, sætning for sætning på skift.' },
  'G3-246': { fn: ellerR, mode: 'med-uden-r', short: 'køre eller kører?', aim: 'Eleven bruger prøven med hoppe og hopper og skriver navnemåde uden r og nutid med r.', hint: 'Lad eleverne hoppe, når der skal r på, og stå stille, når der ikke skal.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
