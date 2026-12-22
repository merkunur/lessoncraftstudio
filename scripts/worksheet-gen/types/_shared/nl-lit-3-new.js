/**
 * nl-lit-3-new.js: the seventeen new Dutch groep 5 spelling and grammar pages of Batch nl-lit-3 (G3-101 to G3-117, Daily Teaching
 * System, 2026-12-22). Words: data/literacy/nl-lit-3-spel.js. The sentence dictation takes its sentences and every printed word from
 * the bank (DICTEE), so another language can use the task with its own bank.
 *   level 1 sees the rule and chooses · level 2 writes · level 3 mixes, repairs and says why
 */
'use strict';
const K = require('./nl-lit-3-kit.js');
const B = require('../../data/literacy/nl-lit-3-spel.js');
const { X, W, deal, nth, up, mix, sec, card, row, col, txt, t, teal, num, regel, pic, lijnen, begin, vraag, maak, kolommen, kies, soort, zoek, gat, gatTekst, vakjes, woordvak, verbind, bank, raster, vinkjes, tabel, lees, note, rich, plain, zonder, vrij, inHaak } = K;

/* ------------------------------------------------------------------ parts used by several pages */
/** a sentence with one wrong word; the child writes the word again */
const punt = (s) => (/[.!?]$/.test(s) ? s : s + '.');
const herstel = (rows, w = 150) => col(rows.map(([s, fout, goed], i) => { const nr = num(i); return card(`${nr}${txt(s)}${X.ans(goed, { w, h: 32, calc: 'herstel:' + fout, keyText: `${fout} → ${goed}` })}`, { pad: '4px 12px' }); }), 5);
/** words from a cue: rows [word, cue]; first = how many letters are given */
const aanwijzing = (rows, o = {}) => { const w = o.w || 190; return col(rows.map(([word, cue], i) => { const nr = num(i), hint = o.first ? word.slice(0, typeof o.first === 'function' ? o.first(word) : o.first) + '…' : ''; return card(`${nr}${txt(punt(cue.replace('…', '___')))}${hint ? teal(hint, 17) : ''}${X.ans(word, { w, h: 32, calc: 'cue:' + cue })}`, { pad: '4px 12px' }); }), o.gap || 5); };
/** a word dictation: rows [word, sentence]; the sentences stand on the teacher's page only */
const dictee = (rows, titel = 'Luister naar de zin. Schrijf het woord op dat je twee keer hoort.', o = {}) => sec(titel, () => { lees(`Woorddictee bij opdracht ${K.PG().sec}`, rows.map(([w, c], i) => `${'abcdefghijkl'[i]}) ${punt(c.replace('…', w)).replace(/^./, (x) => x.toUpperCase())} – ${w}`)); return vakjes(rows, ([w]) => X.ans(w, { w: o.w || 262, h: 34, calc: 'dictee:' + w }), { cols: 2 }); });
/** whole sentences from dictation */
const zinDictee = (rows, titel) => sec(titel, () => { lees(`Zinnen bij opdracht ${K.PG().sec}`, rows.map((s, i) => `${'abcdefghijkl'[i]}) ${s}`)); return col(rows.map((s, i) => { const nr = num(i); return K.geschreven(s, `<div style="display:flex;gap:8px;flex:1 1 auto">${nr}${lijnen(1)}</div>`, 'dicteezin:' + s); }), 3); });
const eigen = (titel, n = 2) => sec(titel, () => lijnen(n));
const uitleg = (l, v, titel = 'Leg uit. Schrijf een hele zin.') => sec(titel, () => vraag([[l[0], l[1], 2]], 'waarom'));
const split2 = (s) => { const [a, b] = s.split('|'); return [a, b]; };

/* ------------------------------------------------------------------ 101 klankgroepen */
const kg = (s) => { const [a, cue] = split2(s), groups = a.replace('*', '').split('-'), i = a.split('-').findIndex((x) => x.includes('*')), g = groups[i]; return { w: groups.join(''), delen: groups.join(' - '), i, g, cue, soort: /(aa|ee|oo|uu|ie|oe|eu|ui|ij|ei|ou|au)$/.test(g) || /[aeiou]$/.test(g) ? 'klinker' : 'mede' }; };
const foutKlank = (s, kort) => { const o = kg(s), l = s.split('|')[0].replace('*', '').split('-'); if (kort) l[o.i + 1] = l[o.i + 1].slice(1); else l[o.i + 1] = l[o.i + 1].charAt(0) + l[o.i + 1]; return l.join(''); };
function klankgroep({ level, v }, rng) {
  const G = zonder(B.KLANKGROEP, /to-ma\*-ten|ka-po\*-tte/), LAB = ['lange klank', 'korte klank', 'medeklinker'];
  if (level === 1) {
    const rows = [...deal(G.lang2, 2, v, 'a').map((x) => [x, 0]), ...deal(G.kort2, 2, v, 'b').map((x) => [x, 1]), ...deal(G.dicht2, 2, v, 'c').map((x) => [x, 2])], l = mix(rng, rows);
    const z = mix(rng, [...deal(G.lang, 2, v, 'd').map((x) => [x, 0]), ...deal(G.kort, 2, v, 'e').map((x) => [x, 1])]);
    return [regel(['Zeg het woord in klankgroepen. Luister naar het eind van de klankgroep.', '**lo**-pen: lange klank, dus één letter · **zi**-tten: korte klank, dus twee letters · **win**-ter: gewoon opschrijven']),
      sec('Wat hoor je aan het eind van de eerste klankgroep? Omcirkel.', () => soort(rng, l.map(([x, k]) => [kg(x).w, k]), LAB, { keep: true, calc: 'klankgroep' })),
      sec('Nu een langer woord. Welk woord is goed geschreven?', () => kies(rng, z.map(([x, k]) => [punt(kg(x).cue.replace('…', '___')), kg(x).w, [foutKlank(x, k === 1)]]), { calc: 'spelling' })),
      eigen('Schrijf een zin met een woord uit opdracht 2.', 1)];
  }
  if (level === 2) {
    const l = mix(rng, [...deal(G.lang, 5, v, 'f').map((x) => [x, 0]), ...deal(G.kort, 5, v, 'g').map((x) => [x, 1])]);
    const rest = (p) => p.filter((x) => !l.some(([y]) => y === x) && !/^(li-mo|pi-lo)/.test(x)), om = (s) => { const d = kg(s).delen.split(' - ').filter((g, i, a) => a[i + 1] && a[i + 1][0] === a[i + 1][1]); return `${kg(s).delen} (${d.length ? 'omcirkeld: ' + d.join(' en ') : 'streepje'})`; }, d = mix(rng, [...deal(rest(G.lang), 2, v, 'f2').map((x) => [x, 0]), ...deal(rest(G.kort), 2, v, 'g2').map((x) => [x, 1])]);
    return [regel(['Lange woorden splits je net zo: to-**ma**-ten · ka-**po**-tte. Je kijkt naar elke klankgroep.', 'Lange klank aan het eind: één letter. Korte klank aan het eind: de medeklinker wordt dubbel.']),
      sec('Schrijf het woord in klankgroepen. Omcirkel elke klankgroep waarna je de medeklinker dubbel schrijft. Staat die er niet in? Zet een streepje achter het woord.', () => vakjes(l, ([x]) => `${t(kg(x).w, 16.5)}<span style="margin-left:auto">${X.ans(kg(x).delen, { w: 156, h: 32, calc: 'splits:' + kg(x).w, keyText: om(x) })}</span>`, { cols: 2 })),
      dictee(d.map(([x]) => [kg(x).w, kg(x).cue])),
      eigen('Schrijf een zin met twee woorden uit opdracht 1.', 1)];
  }
  const f = nth(G.fout, v), w = nth(G.waarom.filter((q) => !f.z.includes('=' + /schrijf je (\S+) met/.exec(q[0])[1])), v), nog = (p) => p.filter((x) => !f.z.includes('=' + kg(x).w) && !w[0].includes(kg(x).w)), l = mix(rng, [...deal(nog(G.lang), 3, v + 1, 'i').map((x) => [x, 0]), ...deal(nog(G.kort), 2, v + 1, 'j').map((x) => [x, 1])]);
  const fouten = [...f.z.matchAll(/\{([^=]+)=([^}]+)\}/g)].map((m) => [m[1], m[2]]), tekst = f.z.replace(/\{([^=]+)=[^}]+\}/g, '$1');
  return [sec('Maak de zin af. De klankgroepen helpen je.', () => aanwijzing(l.slice(0, 5).map(([x]) => [kg(x).w, kg(x).cue]), { first: (w) => (/^sch/.test(w) ? 3 : 2) })),
    sec('In dit stukje staan zes fouten. Onderstreep ze en schrijf de woorden goed op.', () => K.blok(tekst, { t: f.t }) + vakjes(fouten, ([a, b]) => X.ans(b, { w: 170, h: 32, calc: 'fout:' + a, keyText: `${a} → ${b}` }), { cols: 3 })),
    uitleg(w, v)];
}

/* ------------------------------------------------------------------ 102 duif, duiven */
function wissel({ level, v }, rng) {
  const Z = zonder(B.WISSEL, /\b(duif|huis|duifen|huisen|kous|schrijven|wijzen)\b/), met = (l) => l.filter((x) => K.P[x[0]]);
  if (level === 1) {
    const l = mix(rng, [...deal(met(Z.f), 3, v, 'a').map((x) => [x, 0]), ...deal(met(Z.s), 3, v, 'b').map((x) => [x, 1])]), k = mix(rng, [...deal(Z.f.filter((x) => x[0] !== 'golf' && !l.some((y) => y[0] === x)), 2, v, 'c').map((x) => [x, 0]), ...deal(Z.s.filter((x) => !l.some((y) => y[0] === x)), 2, v, 'd').map((x) => [x, 1])]);
    K.names(l.map(([x]) => x[0]));
    return [regel(['Zeg het lange woord hardop. Wat hoor je?', 'dui**f** → dui**v**en · hui**s** → hui**z**en']),
      sec('Schrijf het woord voor meer dan één.', () => woordvak(l.map(([x]) => [x[0], x[1], x[0]]), { w: 128, calc: 'meervoud' })),
      sec('Welk woord is goed? Omcirkel.', () => kies(rng, k.map(([x, i]) => [`één ${x[0]}, twee ___`, x[1], [i ? x[1].replace(/z(?=en$)/, 's') : x[1].replace(/v(?=en$)/, 'f')]]), { calc: 'spelling' })),
      eigen('Kies twee woorden met v of z. Schrijf er een zin mee.', 2)];
  }
  if (level === 2) {
    const l = [...deal(Z.f, 4, v, 'e').map((x) => [x, 0]), ...deal(Z.s, 4, v, 'f').map((x) => [x, 1]), ...deal(Z.blijft, 4, v, 'g').map((x) => [x, 2])], z = deal(vrij(Z.zin, l.map(([x]) => x[0]), (s) => /\{([^=]+)=/.exec(s)[1]), 3, v, 'h');
    return [regel('Soms verandert de letter en soms niet: huis – huizen, maar **kous – kousen**. Zeg het lange woord hardop.'),
      sec('Schrijf het woord voor meer dan één.', () => woordvak(mix(rng, l).map(([x]) => x), { w: 140, calc: 'meervoud' })),
      sec('Maak de zin af. Gebruik het woord achteraan.', () => gat(z.map((s) => s.replace(/\{([^=]+)=([^}]+)\}/, '[$2]') + '|' + /\{([^=]+)=/.exec(s)[1]))),
      eigen('Schrijf een zin met een woord waarin de letter niet verandert.', 1)];
  }
  const f = deal(Z.fout, 3, v, 'k'), w = deal(vrij(Z.werk, f.map((x) => x[2]), (x) => x[1]), 6, v, 'i'), b = deal(vrij(Z.bij, ['losse', 'paarse', ...f.map((x) => x[2])], (x) => x[1]), 4, v, 'j');
  return [regel('Aan het eind van een woord schrijf je geen v of z: ik bee**f**, ik bloo**s**. Wordt het woord langer? Dan hoor je vaak v of z: be**v**en, blo**z**en. Soms blijft het f of s: los – lo**ss**e, paars – paar**s**e. Zeg het lange woord dus altijd hardop.'),
    sec('Schrijf de ik-vorm.', () => woordvak(w.map((x) => [`${x[0]} → ik`, x[1]]), { w: 120, calc: 'ikvorm' })),
    sec('Schrijf het woord met een e erachter.', () => gat(b.map(([a, k, z]) => z.replace(k, `[${k}]`).replace(/^een/, 'Dat is een') + '.|' + a), { w: 120 })),
    sec('In elke zin staat een fout. Schrijf het woord goed op.', () => herstel(f))];
}

/* ------------------------------------------------------------------ 103 sentence dictation: every printed word comes from the bank */
function zinnendictee({ level, v }, rng, D) {
  const u = D.tekst;
  if (level === 1) {
    const z = deal(D.gat, 5, v, 'a');
    return [sec(u.luister, () => { lees(u.leesGat, z.map((s, i) => `${'abcdef'[i]}) ${s.replace(/[[\]]/g, '')}`)); return gat(z, { w: 124 }); }), regel(u.stappen), sec(u.kijk1, () => vinkjes(D.kijk)), sec(u.eigen1, () => lijnen(2))];
  }
  if (level === 2) {
    const z = deal(D.kort, 6, v, 'b');
    return [zinDictee(z, u.schrijf), sec(u.kijk2, () => raster(D.soort, [u.kop1, u.kop2], { cw: 110 })), sec(u.beter, () => lijnen(2))];
  }
  const z = deal(D.lang, 6, v, 'c');
  return [sec(u.doel, () => vinkjes(D.doel)), zinDictee(z, u.schrijf), sec(u.maak, () => lijnen(3)), sec(u.terug, () => vinkjes(u.terugLijst))];
}

/* ------------------------------------------------------------------ 104 the ik-vorm */
function ikvorm({ level, v }, rng) {
  const Z = zonder(B.WERKWOORD, /\b(loop|loopp|lopen|werken|schrijven|schrijf|schrijv|maken|maak)\b/), hw = (s) => s.split('|')[1], keus = deal(Z.ikkeus, 5, v, 'b');
  if (level === 1) return [regel(['Zet **ik** voor het werkwoord. Dan hoor je de ik-vorm.', 'werken → ik **werk**']),
    sec('Schrijf de ik-vorm.', () => woordvak(deal(vrij(Z.gewoon, keus.map((x) => x[1]), (x) => x[1]), 8, v, 'a').map(([a, b]) => [`${a} → ik`, b]), { w: 124, calc: 'ikvorm' })),
    sec('Welk woord past in de zin?', () => kies(rng, keus.map(([s, a, b]) => [s, a, [b]]), { calc: 'ikvorm' })),
    eigen('Wat doe jij na school? Schrijf twee zinnen met ik.', 2)];
  if (level === 2) {
    const z = deal(Z.ikzin, 4, v, 'f'), p = (l) => vrij(l, z.map(hw)), l = mix(rng, [...deal(p(Z.lang), 4, v, 'c').map((x) => [x, 0]), ...deal(p(Z.dubbel), 4, v, 'd').map((x) => [x, 1]), ...deal(p(Z.vz), 4, v, 'e').map((x) => [x, 2])]);
    return [regel(['Schrijf wat je hoort: lopen → ik l**oo**p · winnen → ik wi**n** · zweven → ik zwee**f**.', 'Aan het eind staat nooit een dubbele medeklinker en ook geen v of z.']),
      sec('Schrijf de ik-vorm.', () => woordvak(l.map(([[a, b]]) => [`${a} → ik`, b]), { w: 118, calc: 'ikvorm' })),
      sec('Maak de zin af met het werkwoord achteraan.', () => gat(z))];
  }
  const f = deal(Z.ikfout, 3, v, 'k'), fw = f.map((x) => x[2]), z = deal(vrij(Z.ikzin, fw, inHaak), 3, v + 1, 'j'), p = (l) => vrij(l, [...fw, ...z.flatMap(inHaak)], (x) => x[1]), l = mix(rng, [...deal(p(Z.lang), 2, v + 1, 'g').map((x) => [x, 0]), ...deal(p(Z.dubbel), 2, v + 1, 'h').map((x) => [x, 1]), ...deal(p(Z.vz), 2, v + 1, 'i').map((x) => [x, 2])]);
  return [sec('Andersom: schrijf het hele werkwoord.', () => woordvak(l.map(([[a, b]]) => [`ik ${b} →`, a]), { w: 132, calc: 'heel' })),
    sec('Maak de zin af met het werkwoord achteraan.', () => gat(z)),
    sec('In elke zin is de ik-vorm fout. Schrijf hem goed op.', () => herstel(f, 120)),
    eigen('Schrijf twee zinnen over je lievelingsdag. Begin met ik.', 2)];
}

/* ------------------------------------------------------------------ the present tense */
const IK = {}; for (const l of [B.WERKWOORD.gewoon, B.WERKWOORD.lang, B.WERKWOORD.dubbel, B.WERKWOORD.vz]) for (const [a, b] of l) IK[a] = b;
Object.assign(IK, { wandelen: 'wandel', blaffen: 'blaf', vliegen: 'vlieg', wonen: 'woon', springen: 'spring', regenen: 'regen', zetten: 'zet', weten: 'weet', groeten: 'groet', bijten: 'bijt', sluiten: 'sluit', fluiten: 'fluit', schaatsen: 'schaats', worden: 'word', vinden: 'vind', branden: 'brand', landen: 'land', melden: 'meld', rijden: 'rijd', snijden: 'snijd', antwoorden: 'antwoord', raden: 'raad', redden: 'red', schudden: 'schud', glijden: 'glijd', dekken: 'dek', openen: 'open', lachen: 'lach', beginnen: 'begin' });
const metT = (w) => { const s = IK[w]; if (!s) throw new Error('geen ik-vorm: ' + w); return /t$/.test(s) ? s : s + 't'; };
const PERS = [['ik', 'ik'], ['jij', 't'], ['hij, zij (één), het', 't'], ['u', 't'], ['wij, jullie, zij (meer)', 'heel']];
const vorm = (w, k) => (k === 'ik' ? IK[w] : k === 't' ? metT(w) : w);
/** the scheme: a row for every person, a column for every verb */
const schema = (ws, given = []) => tabel(['', ...ws], PERS.map(([p, k], i) => { const nr = num(i); return [`${nr}${t(p, 17)}`, ...ws.map((w) => (given.includes(w) ? t(vorm(w, k), 17.5) : X.ans(vorm(w, k), { w: ws.length > 2 ? 138 : 150, h: 32, calc: `schema:${w}|${p}` })))]; }), [228, ...ws.map(() => Math.floor((W - 228 - ws.length * 6) / ws.length))]);
const anders = (w, f) => (f === w ? metT(w) : f === IK[w] ? metT(w) : IK[w]);
function tt({ level, v }, rng) {
  const Z = zonder(B.TT, /\b(werken|maken|schrijven)\b|naast het raam|hij zit met/), R = regel(['ik: de **ik-vorm** · jij, hij, zij (één), het, u: **+ t** · wij, jullie, zij (meer): het **hele werkwoord**', 'ik werk · jij werkt · hij werkt · wij werken']), s = nth(Z.schema, v), zin = vrij(Z.zin, level === 1 ? [s[0]] : s, (x) => x[3]);
  if (level === 1) return [R, sec('Vul het schema in.', () => schema([s[0]])), sec('Welk woord past in de zin?', () => kies(rng, deal(zin, 6, v, 'a').map(([a, f, r, w]) => [`${a} ___ ${r}`, f, [anders(w, f)]]), { calc: 'tt' }))];
  if (level === 2) return [R, sec('Vul het schema in. Zeg het hardop.', () => schema(s)), sec('Maak de zin af. Wie doet het? Kijk in het schema.', () => gat(deal(zin, 6, v, 'b').map(([a, f, r, w]) => `${a} [${f}] ${r}|${w}`), { w: 124 }))];
  const w0 = nth(Z.waarom, v), los = (p) => p.filter((x) => !w0.join(' ').split(/[^\p{L}]+/u).includes(x[1])), l = mix(rng, [...deal(los(Z.zin), 5, v, 'c').map((x) => [x, 0]), ...deal(los(Z.t), 5, v, 'd').map((x) => [x, 1])]);
  return [regel('Eindigt de ik-vorm al op een t? Dan komt er geen tweede t bij: ik zit, hij **zit**.'), sec('Maak de zin af met het werkwoord achteraan.', () => gat(l.map(([[a, f, r, w]]) => `${a} [${f}] ${r}|${w}`), { w: 124 })), uitleg(w0, v)];
}

/* ------------------------------------------------------------------ 106 loop jij */
function jij({ level, v }, rng) {
  const Z = zonder(B.JIJ, /\b(lopen|loopt?|Loopt?)\b|\[[Mm]aakt?\]|\[[Ss]chrijft?\]/);
  if (level === 1) return [regel(['Jij **loopt** naar huis. Maar: **loop** jij naar huis?', 'Staat jij achter het werkwoord? Dan valt de t weg.']),
    sec('Maak van de zin een vraag. Begin met het werkwoord.', () => maak(deal(Z.draai, 6, v, 'a'), 'draai', { beside: false })),
    eigen('Schrijf zelf een vraag met jij achter het werkwoord.', 1)];
  if (level === 2) return [regel(['Staat **jij** of **je** erachter? Geen t: loop jij, loop je. Bij hij, zij en u blijft de t: loopt hij, loopt u.']),
    sec('Welk woord past in de zin?', () => kies(rng, deal(Z.kies, 7, v, 'b').map(([s, a, b]) => [s, a, [b]]), { calc: 'jij' })),
    sec('Maak de zin af met het werkwoord achteraan.', () => gat(deal(Z.gat, 5, v, 'c'), { w: 118 }))];
  const stam = (s) => s.toLowerCase().replace(/t$/, ''), g = deal(Z.jegat, 4, v, 'f'), gs = g.flatMap(inHaak).map(stam), f = deal(vrij(Z.fout, gs, (x) => stam(x[2])), 2, v, 'g'), pp = vrij(Z.proef, [...gs, ...f.map((x) => stam(x[2]))], (x) => stam(x[0].split(' ')[0])), p = mix(rng, [...deal(pp.filter((x) => !x[1]), 2, v, 'd'), ...deal(pp.filter((x) => x[1]), 2, v, 'e')]);
  return [regel(['De proef: kun je **jij** zeggen in plaats van je? Dan valt de t weg: loop je (loop jij).', 'Betekent je **jouw**? Dan blijft de t: loopt je broer (loopt jouw broer).']),
    sec('Wat betekent je in deze zin?', () => soort(rng, p, ['jij', 'jouw'], { keep: true, calc: 'proef' })),
    sec('Maak de zin af met het werkwoord achteraan.', () => gat(g, { w: 118 })),
    sec('In elke zin staat een fout. Schrijf het werkwoord goed op.', () => herstel(f, 120))];
}

/* ------------------------------------------------------------------ 107 ik word, hij wordt */
function stamd({ level, v }, rng) {
  const Z = zonder(B.STAMD, /"wordt"|"Ik","word"|"zit"/), R = 'Je hoort geen verschil tussen word en wordt. Vul daarom eerst **lopen** in: ik loop → ik wor**d** · hij loopt → hij wor**dt**.', half = (n, salt, weg = []) => mix(rng, [...deal(vrij(Z.zin, weg, (x) => x[3]).filter((x) => x[0] === 'Ik'), Math.floor(n / 2), v, salt).map((x) => [x, 0]), ...deal(vrij(Z.zin, weg, (x) => x[3]).filter((x) => x[0] !== 'Ik' && x[1] !== x[3]), Math.ceil(n / 2), v, salt).map((x) => [x, 1])]).map((x) => x[0]);
  if (level === 1) { const w = nth(['vinden', 'branden', 'melden', 'landen', 'redden'], v), w2 = nth(['rijden', 'snijden', 'raden', 'schudden', 'glijden'], v);
    return [regel(R), sec('Vul het schema in. Lopen helpt je.', () => schema(['lopen', w, w2], ['lopen'])),
      sec('Zeg de zin eerst met lopen. Kies dan het goede woord.', () => kies(rng, half(6, 'a', [w, w2]).map(([a, f, r, w3]) => [`${a} ___ ${r}`, f, [f === IK[w3] ? metT(w3) : IK[w3]]]), { calc: 'tt' }))]; }
  if (level === 2) return [regel(R), sec('Maak de zin af met het werkwoord achteraan. Denk aan lopen.', () => gat(half(9, 'b').concat(deal(Z.zin.filter((x) => x[1] === x[3]), 1, v, 'c')).map(([a, f, r, w]) => `${a} [${f}] ${r}|${w}`), { w: 130 })), eigen('Schrijf een zin met wordt en een zin met word.', 2)];
  const f = deal(Z.fout, 2, v, 'g'), fw = Object.keys(IK).filter((w) => f.some((x) => [x[1], x[2]].includes(IK[w]))), l = K.X.unpat(rng, [...half(3, 'd', [...fw, 'worden']).map((x) => [x, 0]), ...deal(vrij(Z.extra, [...fw, 'worden'], (x) => x[3]), 3, v, 'e').map((x) => [x, 1]), ...deal(Z.t, 2, v, 'f').map((x) => [x, 2])], (x) => x[1] === 1);
  return [regel('Denk steeds aan lopen: loop jij → **houd** jij · loopt je broer → **houdt** je broer. Staat er al een t (hij zit)? Dan komt er geen tweede bij.'),
    sec('Maak de zin af met het werkwoord achteraan.', () => gat(l.map(([[a, f, r, w]]) => `${a} [${f}] ${r}|${w}`), { w: 130 })),
    sec('In elke zin staat een fout. Schrijf het woord goed op en zeg waarom.', () => maak(f.map(([s, a, b, r]) => [s, `${a} → ${b}: ${r}`]), 'waaromd', { beside: false }))];
}

/* ------------------------------------------------------------------ 108 te or de */
const mv = (e) => e + 'n';
function vt({ level, v }, rng) {
  const Z = zonder(B.VT, /\b(maken|spelen)\b/);
  if (level === 1) return [regel(['Gisteren: ik maak**te**, wij maak**ten** · ik speel**de**, wij speel**den**. Zeg het woord hardop.', 'Twijfel je? Haal -en van het hele werkwoord af. Is de laatste letter een t, k, f, s, ch of p (’t kofschip)? Dan te.']),
    sec('Welk woord is goed? Zeg de zin hardop.', () => kies(rng, deal(Z.zin1, 8, v, 'a').map(([s, a, b]) => [s, a, [b]]), { calc: 'vt' })),
    eigen('Wat deed jij gisteren? Schrijf twee zinnen.', 2)];
  if (level === 2) { const z = deal(Z.zin2, 6, v, 'd'), zw = z.map((s) => s.split('|')[1]), l = mix(rng, [...deal(vrij(Z.te, zw), 3, v, 'b').map((x) => [x, 0]), ...deal(vrij(Z.de, zw), 3, v, 'c').map((x) => [x, 1])]);
    return [regel('maken: laatste letter voor -en is k, die zit in **’t kofschip** → maak**te** · spelen: de l zit er niet in → speel**de**'),
      sec('Schrijf de verleden tijd.', () => tabel(['hele werkwoord', 'ik (gisteren)', 'wij (gisteren)'], l.map(([[a, b]], i) => { const nr = num(i); return [nr + t(a, 17.5), X.ans(b, { w: 180, h: 32, calc: 'vt1:' + a }), X.ans(mv(b), { w: 180, h: 32, calc: 'vt2:' + a })]; }), [205, 226, 226])),
      sec('Maak de zin af in de verleden tijd.', () => gat(z, { w: 130 }))]; }
  const z = deal(Z.zin3, 5, v, 'f'), l = deal(vrij(Z.lastig, z.map((s) => s.split('|')[1])), 6, v, 'e');
  return [regel(['Kijk altijd naar het hele werkwoord: zwe**v**en → zweef**de** · blo**z**en → bloos**de** (v en z zitten niet in ’t kofschip).', 'hoesten → hoest**te** · redden → red**de**: de letter staat er dan twee keer.']),
    sec('Schrijf de verleden tijd met ik.', () => woordvak(l.map(([a, b]) => [`${a} → ik`, b]), { w: 132, calc: 'vt1' })),
    sec('Maak de zin af in de verleden tijd.', () => gat(z, { w: 140 })),
    eigen('Schrijf drie zinnen over vroeger. Gebruik speelde, woonde en werkte.', 3)];
}

/* ------------------------------------------------------------------ 109 diminutives */
function klein({ level, v }, rng) {
  const Z = zonder(B.KLEIN, level === 1 ? /\b(bal|bloem|ketting|bezem)\b/ : level === 2 ? /\b(bal|bloem|ketting|tekening|blad|glas|pad)\b/ : /\b(bal|bloem|ketting)\b/, ['waarom']), met = (l) => l.filter((x) => K.P[x[0]]);
  if (level === 1) { const l = mix(rng, [...deal(met(Z.etje), 3, v, 'a').map((x) => [x, 0]), ...deal(met(Z.pje), 3, v, 'b').map((x) => [x, 1])]); K.names(l.map((x) => x[0][0]));
    return [regel(['bal → ball**etje**: een korte klank met l, m, n, r of ng', 'bloem → bloem**pje**: een m na een lange klank, na ‘uh’ (bezem) of na l of r']),
      sec('Welk woord is goed? Zeg het hardop.', () => kies(rng, l.map(([[a, b], k]) => [a, b, [k ? a + 'etje' : a + 'tje'], a]), { calc: 'klein', mode: 'naast' })),
      sec('Schrijf het kleine woord.', () => woordvak(mix(rng, [...deal(Z.etje.filter((x) => !l.some((y) => y[0] === x)), 2, v, 'c').map((x) => [x, 0]), ...deal(Z.pje.filter((x) => !l.some((y) => y[0] === x)), 2, v, 'd').map((x) => [x, 1])]).map((x) => x[0]), { w: 150, calc: 'klein' })),
      eigen('Schrijf een zin met twee kleine dingen.', 1)]; }
  if (level === 2) { const z = deal(Z.zin, 4, v, 'h'), zw = z.map((s) => s.split('|')[1]), g = [deal(vrij(Z.etje, zw), 5, v, 'e'), deal(vrij(Z.pje, zw), 4, v, 'f'), deal(vrij(Z.kje, zw), 3, v, 'g')], all = rng.shuffle(g.flat());
    return [regel('Je hoort drie uitgangen: ball**etje** · bloem**pje** · kettin**kje** (de g van ketting verandert in een k).'), bank(all.map((x) => x[0]), { head: 'Woorden:' }),
      sec('Maak elk woord klein en schrijf het in het goede vak.', () => kolommen(['etje', 'pje', 'kje'], g.map((l) => l.map((x) => x[1])), 5)),
      sec('Maak de zin af met een verkleinwoord.', () => gat(z, { w: 150 }))]; }
  const w = nth(Z.waarom, v), eigen3 = (p) => p.filter((x) => !w.join(' ').includes(x[1])), l = [...deal(eigen3(Z.anders), 4, v, 'i').map((x) => [x, 0]), ...deal(eigen3([...Z.kje, ...Z.pje]), 2, v, 'j').map((x) => [x, 1])];
  return [regel('Let op, deze zijn anders: oefening → oefening**etje** · dag → d**aa**gje · slot → sl**oo**tje. Zeg elk klein woord hardop en luister.'),
    sec('Schrijf het kleine woord.', () => woordvak(mix(rng, l).map((x) => x[0]), { w: 158, calc: 'klein' })),
    sec('Maak de zin af met een verkleinwoord.', () => gat(deal(vrij(Z.zin, l.map(([x]) => x[0]), (s) => s.split('|')[1]), 6, v, 'k'), { w: 150 })),
    uitleg(w, v)];
}

/* ------------------------------------------------------------------ 110 wandelen, tekenen, luisteren */
function elen({ level, v }, rng) {
  const Z = zonder(B.ELEN, level === 3 ? /wandelen|tekenen|luisteren|knuffelen|vertellen/ : /wandelen|tekenen|luisteren/), R = 'Je hoort ‘uh’ voor de laatste klankgroep: wan-d**e**-len. Daarna schrijf je nooit een dubbele letter.', dub = (w) => w.replace(/([lnr])en$/, '$1$1en'), drie = (a, b, c, s, weg) => mix(rng, [...deal(vrij(Z.elen, weg, (x) => x), a, v, s + 'a').map((x) => [x, 0]), ...deal(vrij(Z.enen, weg, (x) => x), b, v, s + 'b').map((x) => [x, 1]), ...deal(vrij(Z.eren, weg, (x) => x), c, v, s + 'c').map((x) => [x, 2])]).map((x) => x[0]);
  if (level === 1) { const z = deal(Z.zin, 4, v, 'b'), l = drie(2, 2, 2, 'a', z.flatMap(inHaak));
    return [regel(R), sec('Maak het woord af en schrijf het helemaal op.', () => woordvak(l.map((w) => [w.slice(0, -3) + '…en', w]), { w: 150, calc: 'elen' })),
      sec('Welk woord is goed geschreven?', () => kies(rng, z.map((s) => [s.replace(/\[[^\]]+\]/, '___'), /\[([^\]]+)\]/.exec(s)[1], [dub(/\[([^\]]+)\]/.exec(s)[1])]]), { calc: 'spelling' })),
      eigen('Schrijf twee zinnen met een woord uit opdracht 1.', 2)]; }
  if (level === 2) { const z = deal(Z.zin, 4, v, 'd'), l = drie(5, 2, 5, 'c', z.flatMap(inHaak));
    return [regel(R), bank(rng.shuffle(l.map((w) => w.slice(0, -2) + '…')), { head: 'Maak de woorden af:' }),
      sec('Schrijf de woorden in het goede vak.', () => kolommen(['elen', 'enen', 'eren'], [/elen$/, /enen$/, /eren$/].map((r) => l.filter((w) => r.test(w))), 5)),
      dictee(z.map((s) => [/\[([^\]]+)\]/.exec(s)[1], s.replace(/\[[^\]]+\]/, '…')]))]; }
  const m = mix(rng, [...deal(Z.dub, 2, v, 'e').map((x) => [x, 0]), ...deal(Z.zin, 3, v, 'f').map((x) => [x, 1])]), mw = m.flatMap(([s]) => inHaak(s)), kl = mix(rng, [...deal(vrij(Z.dubbel, ['ballonnen', ...mw]), 2, v, 'g').map((x) => [x[0], 1]), ...deal(vrij([...Z.elen, ...Z.enen], mw, (x) => x), 2, v, 'h').map((x) => [x, 0])]);
  const ontdub = (w) => (/(ll|nn)en$/.test(w) ? w.replace(/(.)\1en$/, '$1en') : dub(w));
  return [regel(['Waar ligt de **klemtoon**? voor-**SPE**-llen: op de korte klank, dus twee letters.', '**WAN**-de-len: de klemtoon ligt vooraan, je hoort ‘uh’, dus één letter.']),
    sec('Zeg het woord. Waar ligt de klemtoon?', () => soort(rng, kl, ['vooraan', 'in het midden'], { keep: true, calc: 'klemtoon' })),
    sec('Welk woord is goed geschreven?', () => kies(rng, m.map(([s]) => { const w = /\[([^\]]+)\]/.exec(s)[1]; return [s.replace(/\[[^\]]+\]/, '___'), w, [ontdub(w)]]; }), { calc: 'spelling' })),
    sec('Leg uit waarom je knuffelen met één l schrijft en vertellen met twee.', () => vraag([['Schrijf het in je eigen woorden.', 'Bij knuffelen hoor je ‘uh’ voor de l en ligt de klemtoon vooraan. Bij vertellen ligt de klemtoon op de korte klank te.', 2]], 'waarom'))];
}

/* ------------------------------------------------------------------ 111 the finite verb */
function pv({ level, v }, rng) {
  const Z = zonder(B.PV, /Morgen gaat de klas/), blokje = (rows, f) => col(rows.map((r, i) => { const nr = num(i), s = r[0], cells = plain(s).replace(/[.?!]$/, '').split(' ').map((w) => ({ text: w, right: w === r[1] })); if (cells.filter((c) => c.right).length !== 1) throw new Error('persoonsvorm: ' + s); K.say(s); const m = X.multi(cells, { h: 32, minW: 26, pad: 6, gap: 5, fs: 17, justify: 'flex-start', calc: 'pv:' + s, keyText: r[1] }); return card(`<div style="display:flex;flex-direction:column;flex:1 1 auto;gap:2px"><div style="display:flex;gap:8px;align-items:center">${nr}${m}</div>${f ? K.geschreven(r[2], lijnen(1), f + ':' + s) : ''}</div>`, { pad: '4px 12px 8px' }); }), 5);
  if (level === 1) return [regel(['De **persoonsvorm** is een werkwoord. Maak van de zin een vraag: het woord dat vooraan komt, is de persoonsvorm.', 'Sem **speelt** buiten. → **Speelt** Sem buiten?']),
    sec('Schrijf de zin als vraag. Omcirkel daarna de persoonsvorm in de zin.', () => blokje(deal(Z.een, 6, v, 'a'), 'vraagzin'))];
  if (level === 2) { const l = deal(Z.voor, 8, v, 'b');
    return [regel(['**Vraagproef**: maak er een vraag van. De persoonsvorm komt vooraan.', '**Tijdproef**: zet de zin in een andere tijd. Het woord dat verandert, is de persoonsvorm.']),
      sec('Doe de vraagproef in je hoofd. Omcirkel de persoonsvorm.', () => blokje(l.slice(0, 5))),
      sec('Doe de tijdproef: schrijf de zin over vroeger. Omcirkel de persoonsvorm.', () => blokje(l.slice(5), 'vroeger'))]; }
  const g = deal(Z.getal, 3, v, 'd');
  return [regel('In deze zinnen staan **twee werkwoorden**. Maak een vraag: alleen de persoonsvorm komt vooraan. Morgen **gaat** de klas zwemmen. → **Gaat** de klas morgen zwemmen?'),
    sec('Omcirkel de persoonsvorm.', () => blokje(deal(Z.twee, 7, v, 'c'))),
    sec('De getalproef: schrijf de zin voor meer dan één. Welk woord verandert mee?', () => maak(g.map(([a, b]) => [a, b]), 'getal', { beside: false }))];
}

/* ------------------------------------------------------------------ 112 adjectives */
function bijv({ level, v }, rng) {
  const Z = zonder(B.BIJV, /"(huis|tuin|groot)"|grote huis|\|groot/), R = regel(['een kleine tuin · de kleine tuin · het kleine huis: met **e**', 'Maar bij een het-woord met **een** ervoor valt de e weg: een **klein** huis.']), ws = (n, s, weg = []) => mix(rng, [...deal(vrij(Z.woord, weg, (x) => x[2]).filter((x) => x[0] === 'het'), Math.ceil(n / 2), v, s).map((x) => [x, 0]), ...deal(vrij(Z.woord, weg, (x) => x[2]).filter((x) => x[0] === 'de'), Math.floor(n / 2), v, s).map((x) => [x, 1])]);
  if (level === 1) { const l = ws(8, 'a'); return [R,
    sec('Welk woord past erbij? Denk aan de of het.', () => kies(rng, l.map(([[a, n, k, e], i], j) => (j % 4 === (v % 4) ? [`${a} ___ ${n}`, e, [k]] : [`een ___ ${n}`, a === 'het' ? k : e, [a === 'het' ? e : k]])), { calc: 'bijv' })),
    eigen('Beschrijf iets in de klas. Gebruik een, het of de en een woord erbij.', 2)]; }
  if (level === 2) { const z = deal(Z.zin.filter((s) => !/\|klein$/.test(s)), 3, v, 'c'), l = ws(10, 'b', ['klein', ...z.map((s) => s.split('|')[1])]); return [R, regel('Het woord wordt langer. Denk aan de klankgroep: kaal – k**a**le · nat – na**tt**e · scheef – sche**v**e · wijs – wij**z**e.'),
    sec('Vul in. Gebruik het woord achteraan.', () => gat(l.map(([[a, n, k, e]]) => (a === 'het' ? `een [${k}] ${n}, het [${e}] ${n}|${k}` : `een [${e}] ${n}, de [${e}] ${n}|${k}`)).slice(0, 7), { w: 104 })),
    sec('Maak de zin af.', () => gat(z, { w: 104 }))]; }
  const T = nth(Z.tekst, v), blank = T.z.map((s) => s.split('|')[0]), hints = T.z.flatMap((s) => s.split('|')[1].split(', '));
  return [bank(rng.shuffle(hints), { head: 'Kies en schrijf goed:' }), sec('Maak de beschrijving af. Gebruik elk woord één keer. Soms komt er een e bij.', () => gatTekst(blank, { t: T.t, w: 96 })),
    sec('In elke zin staat een fout. Schrijf het woord goed op.', () => herstel(deal(vrij(Z.fout, [...hints, ...blank.flatMap(inHaak)], (x) => [x[1], x[2]]), 3, v, 'd'), 120)),
    eigen('Beschrijf een dier. Gebruik zes bijvoeglijke naamwoorden en onderstreep ze.', 4)];
}

/* ------------------------------------------------------------------ 113 old and new words */
function oudnieuw({ level, v }, rng) {
  const Z = B.OUDNIEUW, toen = deal(Z.zin, 3, v, 'b');
  if (level === 1) return [regel('Een taal verandert. Oma’s oma zei **automobiel**, wij zeggen **auto**. Het ding is gebleven, het woord is anders.'),
    sec('Welk oud woord hoort bij welk woord van nu? Trek een lijn.', () => verbind(rng, deal(vrij(Z.paar, toen.map((x) => x[1]), (x) => x[0].split(' ')[1]), 5, v, 'a'), { lw: 290 })),
    sec('Wat zeggen wij nu? Schrijf het woord.', () => gat(toen.map(([s, o, n]) => { void o; return [`${s} Nu: [${n}]`]; }), { w: 130 })),
    eigen('Vraag thuis naar een woord van vroeger. Schrijf het op en wat het betekent.', 2)];
  if (level === 2) { const o = deal(Z.oud, 3, v, 'c'), n = deal(Z.nieuw, 3, v, 'd'), b = rng.shuffle([...deal(vrij(Z.oud, ['rijwiel', 'autoped', ...o.map((x) => x[0])]), 2, v, 'e'), ...deal(vrij(Z.nieuw, n.map((x) => x[0])), 2, v, 'f')]);
    return [regel('Woorden **komen** (drone) en woorden **gaan** (trekschuit). Nieuwe woorden komen vaak uit het Engels.'),
      sec('Is het een oud woord of een nieuw woord?', () => soort(rng, [...o.map((x) => [x[0], 0]), ...n.map((x) => [x[0], 1])], ['oud woord', 'nieuw woord'], { calc: 'oudnieuw' })),
      sec('Wat betekent het woord? Trek een lijn.', () => verbind(rng, b, { lw: 170, mid: 60 })),
      eigen('Kies een nieuw woord en schrijf er een zin mee.', 1)]; }
  const r = mix(rng, [0, 1, 2].flatMap((k) => deal(Z.reden.filter((x) => x[1] === k), k ? 1 : 2, v, 'g' + k)));
  return [regel(['A: ' + Z.waarom[0], 'B: ' + Z.waarom[1], 'C: ' + Z.waarom[2]]), sec('Waarom is het woord gekomen of verdwenen? Kies A, B of C.', () => soort(rng, r, ['A', 'B', 'C'], { keep: true, calc: 'reden' })),
    sec('Interview iemand die ouder is dan jij. Vraag naar drie woorden van vroeger.', () => tabel(['woord van vroeger', 'wat betekent het?', 'wat zeg jij nu?'], [0, 1, 2].map(() => [205, 260, 190].map((w) => `<div style="width:${w - 8}px">${lijnen(1)}</div>`)), [208, 263, 192])),
    sec('Bedenk een nieuw woord voor iets wat nog geen naam heeft.', () => col([begin('Mijn woord:', 1), begin('Het betekent:', 1), begin('Een zin:', 1)], 3))];
}

/* ------------------------------------------------------------------ 114 i that sounds like ie */
/** a word search: the words run across and down */
function zoeker(rng, words, n = 10) {
  const L = 'aeionrstlkmdbgpuhwz'; let g, plek;
  for (let go = 0; go < 500; go++) { g = Array.from({ length: n }, () => Array(n).fill('')); plek = []; let ok = true;
    for (const w of words.slice().sort((a, b) => b.length - a.length)) { let gezet = false; for (let k = 0; k < 90 && !gezet; k++) { const d = rng.int(0, 1), x = rng.int(0, d ? n - 1 : n - w.length), y = rng.int(0, d ? n - w.length : n - 1); if ([...w].every((c, i) => { const q = g[y + (d ? i : 0)][x + (d ? 0 : i)]; return !q || q === c; })) { [...w].forEach((c, i) => { g[y + (d ? i : 0)][x + (d ? 0 : i)] = c; }); plek.push([w, d]); gezet = true; } } if (!gezet) { ok = false; break; } }
    if (ok && plek.some((p) => p[1]) && plek.some((p) => !p[1])) break; }
  return g.map((r) => r.map((c) => c || L[rng.int(0, L.length - 1)]));
}
function iwoord({ level, v }, rng) {
  const Z = zonder(B.IWOORD, /\b(piloot|liter|kilo|benzine|dieren|brieven|muziek)\b/), R = 'Je hoort **ie**, maar je schrijft **i**: p**i**loot, l**i**ter, k**i**lo. Zulke woorden onthoud je.', pr = Z.i.filter((x) => K.P[x[0]]), kaalI = Z.i.filter((x) => !K.P[x[0]] && x[0] !== 'idee');
  if (level === 1) { const l = deal(pr, 4, v, 'a'); K.names(l.map((x) => x[0]));
    return [regel(R), sec('Zeg het woord bij het plaatje. Schrijf het op.', () => woordvak(l.map((x) => ['', x[0], x[0]]), { w: 200, calc: 'plaat' })),
      sec('Lees de zin. Welk woord past? Kijk goed hoe het geschreven is.', () => kies(rng, deal(kaalI, 5, v, 'b').map(([w, c]) => [punt(c.replace('…', '___')), w, [w.replace('i', 'ie')]]), { calc: 'spelling' })),
      eigen('Schrijf een zin met twee woorden uit opdracht 1 of 2.', 1)]; }
  if (level === 2) { const l = mix(rng, [...deal(Z.i.filter((x) => (x[0].match(/i/g) || []).length === 1), 5, v, 'c').map((x) => [x, 0]), ...deal(Z.ie, 3, v, 'd').map((x) => [x, 1])]);
    return [regel([R, 'Maar in **dieren**, **brieven** en **muziek** schrijf je ie.']), sec('Schrijf je i of ie? Vul in.', () => kies(rng, l.map(([[w, c], k]) => [`${c.replace('…', k ? w.replace('ie', '___') : w.replace('i', '___'))}${c.endsWith('…') ? '.' : ''}`, k ? 'ie' : 'i', [k ? 'i' : 'ie']]), { calc: 'iofie' })),
      dictee(deal(vrij(Z.i, l.map(([x]) => x[0])), 6, v, 'e'))]; }
  const z0 = deal(Z.zin, 4, v, 'g'), z = z0.map((s) => s.replace(/[[\]]/g, '')), w = deal(vrij(Z.i, ['idee', 'iglo', ...z0.flatMap(inHaak)]).filter((x) => x[0].length < 9).map((x) => x[0]), 6, v, 'f'), g = zoeker(rng, w);
  return [zinDictee(z, 'Luister naar de zin en schrijf hem op.'),
    sec('Zoek zes woorden met een i die klinkt als ie. Schrijf ze op.', () => row([`<div data-dk-box style="flex-shrink:0;align-self:flex-start;border:2px solid ${K.T.teal};border-radius:10px;padding:6px;background:#fff" data-n3-zoeker="${w.join(',')}">${g.map((r) => `<div style="display:flex">${r.map((c) => `<span style="width:28px;height:25px;display:flex;align-items:center;justify-content:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;color:${K.T.ink}">${c}</span>`).join('')}</div>`).join('')}</div>`, K.geschreven(w.slice().sort().join(', '), lijnen(6), 'zoeker:' + w.slice().sort().join(','))], 22)),
    sec('Fabriek en muziek hebben wel ie. Waar in het woord hoor je die ie?', () => vraag([['Schrijf een regel die je helpt.', 'In fabriek en muziek hoor je de ie in de laatste klankgroep, met een letter erachter. Dan schrijf je ie.', 2]], 'waarom'))];
}

/* ------------------------------------------------------------------ 115 the letter c */
function cwoord({ level, v }, rng) {
  const Z = zonder(B.CWOORD, /\b(cent|cola)\b/), R = regel(['Kijk naar de letter na de c.', 'c + **e, i**: je hoort s (cent) · c + **a, o, u** of een **medeklinker**: je hoort k (cola)']);
  const s1 = deal(Z.s, 2, v + 1, 'c'), k1 = deal(Z.k, 2, v + 1, 'd'), over = (p) => vrij(p, ['insect', ...[...s1, ...k1].map((x) => x[0])]);
  if (level === 1) return [R, sec('Hoe klinkt de c? Zeg het woord en omcirkel.', () => soort(rng, [...deal(over(Z.s), 3, v, 'a').map((x) => [x[0], 0]), ...deal(over(Z.k), 3, v, 'b').map((x) => [x[0], 1])], ['s', 'k'], { calc: 'c' })),
    sec('Welk woord past in de zin?', () => { const l = [s1[0], k1[0], s1[1], k1[1]]; return kies(rng, l.map(([w, c], i) => [punt(c.replace('…', '___')), w, [l[(i + 1) % 4][0], l[(i + 2) % 4][0]]]), { calc: 'woordenschat' }); }), eigen('Schrijf een zin met een woord met c.', 1)];
  if (level === 2) { const l = mix(rng, [...deal(Z.s, 4, v, 'e').map((x) => [x, 0]), ...deal(Z.k.filter((x) => x[0] !== 'insect'), 5, v, 'f').map((x) => [x, 1])]);
    return [R, sec('Maak de zin af. In elk woord zit een c.', () => aanwijzing(l.map((x) => x[0]), { first: (w) => (w === 'café' ? 2 : 1), w: 170 })),
      sec('Kies twee woorden waarin de c klinkt als s en twee waarin hij klinkt als k.', () => row(['c klinkt als s', 'c klinkt als k'].map((h) => K.veld(h, 2)), 16))]; }
  const z = deal(Z.zin, 4, v, 'h'), zw = z.flatMap(inHaak);
  return [sec('In deze woorden staat twee keer een c. Hoe klinken ze?', () => soort(rng, deal(vrij(Z.twee, zw), 3, v, 'g').map((x) => [x[0], ['sk', 'ks', 'kk'].indexOf(x[1])]), ['eerst s, dan k', 'eerst k, dan s', 'twee keer k'], { keep: true, calc: 'tweec', cfs: 15.5 })),
    sec('Schrijf de regel van de c in je eigen woorden.', () => vraag([['Wanneer hoor je s en wanneer hoor je k?', 'Na de c staat een e of i: je hoort s. Na de c staat een a, o, u of medeklinker: je hoort k.', 2]], 'waarom')),
    zinDictee(z.map((s) => s.replace(/[[\]]/g, '')), 'Luister naar de zin en schrijf hem op.'),
    sec('Test je regel met deze woorden. Klopt hij?', () => { const l = mix(rng, [...deal([['centimeter', 0], ['cilinder', 0], ['centraal', 0], ['citrus', 0], ['cement', 0], ['celsius', 0]], 2, v, 'i'), ...deal([['carnaval', 1], ['camper', 1], ['club', 1], ['couscous', 1], ['cabine', 1], ['cowboy', 1]], 2, v, 'j')]); return soort(rng, l, ['s', 'k'], { keep: true, calc: 'c' }); })];
}

/* ------------------------------------------------------------------ 116 -tie */
function tie({ level, v }, rng) {
  const Z = zonder(B.TIE, /politie|vakantie|spinazie|discussie/), R = regel('Je hoort **tsie** of **sie**, maar je schrijft **tie**: poli**tie**, vakan**tie**.');
  if (level === 1) return [R, sec('Maak het woord af. Schrijf het helemaal op.', () => aanwijzing(deal(Z.tie, 6, v, 'a'), { first: (w) => w.length - 3, w: 180 })),
    sec('Welk woord is goed geschreven?', () => kies(rng, deal(Z.tie.filter((x) => !deal(Z.tie, 6, v, 'a').includes(x)), 4, v, 'a2').map(([w, c]) => [punt(c.replace('…', '___')), w, [w.replace(/tie$/, 'sie')]]), { calc: 'spelling' })),
    eigen('Schrijf een zin met een woord uit opdracht 1.', 1)];
  const z = deal(Z.zin, 4, v, 'c'), zw = z.flatMap(inHaak);
  if (level === 2) return [R, sec('Maak de zin af. De eerste letters helpen je.', () => aanwijzing(deal(vrij(Z.tie, zw), 8, v, 'b'), { first: 2, w: 180 })),
    dictee(z.map((s) => [/\[([^\]]+)\]/.exec(s)[1], s.replace(/\[[^\]]+\]/, '…')]))];
  const z3 = deal(vrij(Z.zin, zw, inHaak), 4, v, 'c3'), z3w = z3.flatMap(inHaak), l = mix(rng, [...deal(Z.anders, 2, v, 'd').map((x) => [x, 0]), ...deal(vrij(Z.tie, [...z3w, ...deal(vrij(Z.tie, zw), 8, v, 'b').map((x) => x[0])]), 4, v, 'e').map((x) => [x, 1])]);
  return [regel('De meeste woorden eindigen op tie. Een paar woorden zijn anders, zoals **spinazie** en **discussie**. Die moet je onthouden.'), sec('Maak de zin af. Let op het eind van het woord.', () => aanwijzing(l.map((x) => x[0]), { first: 3, w: 180 })),
    dictee(z3.map((s) => [/\[([^\]]+)\]/.exec(s)[1], s.replace(/\[[^\]]+\]/, '…')])),
    eigen('Schrijf een krantenberichtje met vier woorden op tie. Bedenk ook een kop.', 5)];
}

/* ------------------------------------------------------------------ 117 the apostrophe */
function apostrof({ level, v }, rng) {
  const Z = zonder(B.APOSTROF, /\b(foto|baby|foto,s|babys)\b/), R = regel(['Eindigt een woord op één **a, i, o, u** of **y**? Dan komt er **’s** achter: foto’s, baby’s.', 'Zonder apostrof lees je de laatste klank kort: ‘fotos’ rijmt dan op bos.']);
  if (level === 1) { const za = deal(Z.zin.filter((s) => /’/.test(s)), 3, v, 'c'), zw = za.flatMap(inHaak), l = deal(vrij(Z.met.filter((x) => K.P[x[0]]), zw, (x) => x[1]), 4, v, 'a'); K.names(l.map((x) => x[0]));
    return [R, sec('Schrijf het woord voor meer dan één.', () => woordvak([...l.map((x) => [x[0], x[1], x[0]]), ...deal(vrij(Z.met.filter((x) => !K.P[x[0]]), zw, (x) => x[1]), 4, v, 'b')], { w: 140, calc: 'meervoud' })),
      sec('Welk woord is goed geschreven?', () => kies(rng, mix(rng, [...za.map((s) => [s, 0]), ...deal(Z.zin.filter((s) => /tafels|jongens|sleutels|kamers/.test(s)), 2, v, 'c2').map((s) => [s, 1])]).map(([s, k]) => { const w = /\[([^\]]+)\]/.exec(s)[1]; return [s.split('|')[0].replace(/\[[^\]]+\]/, '___'), w, [k ? w.replace(/s$/, '’s') : w.replace('’', '')]]; }), { calc: 'spelling' })),
      eigen('Schrijf een zin met twee woorden met ’s.', 1)]; }
  if (level === 2) return [regel(['Op één a, i, o, u of y: **’s**. Hoor je het ook goed zonder apostrof? Dan plak je de s eraan vast: lampje**s**, coupé**s**, plateau**s**.']),
    sec('Schrijf het woord voor meer dan één. Met of zonder apostrof?', () => woordvak(mix(rng, [...deal(Z.met, 5, v, 'd').map((x) => [x, 0]), ...deal(Z.zonder, 5, v, 'e').map((x) => [x, 1])]).map((x) => x[0]), { w: 142, calc: 'meervoud' })),
    regel('Ook met een apostrof: **’s ochtends**. Zo schrijf je ook de andere delen van de dag.'),
    sec('Wanneer is dat? Schrijf ’s en het deel van de dag.', () => gat(K.X.rot(Z.tijd.filter((x) => x[0] !== 'ochtends'), v).map((x) => x[1]), { w: 180 }))];
  const f = deal(Z.fout, 3, v, 'g');
  return [regel('Staat ’s ochtends vooraan in de zin? Dan krijgt **ochtends** de hoofdletter: **’s Ochtends** eet ik brood.'), sec('Maak de zin af. Schrijf het woord voor meer dan één.', () => gat(deal(vrij(Z.zin, f.map((x) => x[2]), inHaak), 3, v, 'f'), { w: 130 })),
    sec('Begin de zin met ’s en het dagdeel achteraan.', () => gat(K.X.rot(Z.begin.filter((s) => !/Ochtends/.test(s)), v).slice(0, 2), { w: 150 })),
    sec('In elke zin staat een fout. Schrijf het woord goed op.', () => herstel(f, 130)),
    eigen('Schrijf een verslagje van je dag. Gebruik drie keer een deel van de dag met ’s.', 3)];
}

/* ------------------------------------------------------------------ the pages */
const NIEUW = {
  klankgroep: { title: 'Klankgroepen in lange woorden: tomaten en kapotte', aim: 'Het kind verdeelt lange woorden in klankgroepen en past de regel toe: één letter na een lange klank, een dubbele medeklinker na een korte klank.', hint: { 1: 'Klap de klankgroepen. Zeg ka-po-tte zoals je het hoort: je houdt de korte klank kort en de t gaat naar de volgende groep.', 2: 'Bij sommige methodes heet dit ‘lettergreep’. Op dit blad verdelen we zoals je het hoort: ka-po-tte. Aan het eind van een regel breek je het woord anders af: ka-pot-te.', 3: 'Laat het kind bij elke fout de klankgroep hardop zeggen. Het woord overschrijven zonder te luisteren helpt minder.' }, fn: klankgroep },
  wissel: { title: 'Duif en duiven, huis en huizen', aim: 'Het kind hoort in het lange woord v of z en schrijft die ook, en weet dat de letter in sommige woorden niet verandert.', hint: { 1: 'In veel streken klinken v en f en ook z en s bijna hetzelfde. Zeg het woord duidelijk voor en laat het woordbeeld onthouden.', 2: 'Kousen, mensen en dansen hebben een s, ook in het lange woord. Laat het kind er een klein rijtje van bijhouden.', 3: 'Bij werkwoorden werkt het andersom: van leven naar ik leef. Laat het kind steeds beide vormen hardop zeggen.' }, fn: wissel },
  dictee: { title: 'Zinnendictee: luister, schrijf en kijk na', aim: 'Het kind onthoudt een hele zin, schrijft hem op, leest hem na en benoemt welk soort fout het maakte.', hint: { 1: 'Lees de zin één keer helemaal voor. Het kind zegt hem na en schrijft dan pas. Lees daarna nog één keer.', 2: 'Geef de zinnen na afloop op het bord of op papier, zodat het kind zelf kan nakijken. Geef geen cijfer: het gaat om het soort fout.', 3: 'Laat het kind het doel voor het dictee kiezen en er na afloop iets over zeggen. Het eigen dictee geeft het aan een klasgenoot.' }, fn: (a, r) => zinnendictee(a, r, B.DICTEE) },
  ikvorm: { title: 'Van lopen naar loop: de ik-vorm', aim: 'Het kind vindt de ik-vorm van een werkwoord en schrijft hem goed: één klinker of twee, geen dubbele medeklinker en geen v of z aan het eind.', hint: { 1: 'Laat het kind ‘ik’ hardop voor het werkwoord zeggen: ik werk. De ik-vorm is de basis van alle werkwoordspelling.', 2: 'Vergelijk lopen – loop met zitten – zit: het kind kan de klank zelf horen en past de klankgroepregel omgekeerd toe.', 3: 'Bij de weg terug heeft het kind de klankgroep nodig: ik zit wordt zitten, ik loop wordt lopen.' }, fn: ikvorm },
  tt: { title: 'Ik werk, jij werkt, hij werkt: ik-vorm plus t', aim: 'Het kind schrijft de tegenwoordige tijd met het schema: ik-vorm, ik-vorm plus t of het hele werkwoord.', hint: { 1: 'Vraag steeds eerst: wie doet het? Zoek die persoon in het schema en kijk dan pas naar het werkwoord.', 2: 'Bij een naam of een dier helpt vervangen: Sam is hij, de vogels zijn zij (meer).', 3: 'Hij zit, hij eet: het kind mag zeggen dat de t er al staat. Zo onthoudt het dat er nooit twee t’s achteraan komen.' }, fn: tt },
  jij: { title: 'Loop jij of loopt hij? Als jij achter het werkwoord staat', aim: 'Het kind laat de t weg als jij of je achter het werkwoord staat, en houdt de t bij hij, zij, u en bij je in de betekenis jouw.', hint: { 1: 'Laat de vraag eerst hardop zeggen. Je hoort dat de t verdwijnt: jij loopt, loop jij.', 2: 'De regel geldt ook in een gewone zin: Vandaag dek jij de tafel. Het gaat erom dat jij achter het werkwoord staat.', 3: 'De proef met jij werkt altijd: ‘loop jij mee’ kan, ‘loop jij broer mee’ kan niet.' }, fn: jij },
  stamd: { title: 'Ik word, hij wordt: werkwoorden met een d', aim: 'Het kind schrijft d of dt door eerst een vorm van lopen in te vullen: hij loopt, dus hij wordt.', hint: { 1: 'Laat het kind de zin echt hardop met lopen zeggen, ook als dat gek klinkt: ‘Ik loop later piloot.’', 2: 'Dt is geen moeilijke uitzondering maar gewoon ik-vorm plus t. Noem het ook zo.', 3: 'Bij word jij en vindt je moeder komen twee regels samen. Laat het kind zeggen welke regel het gebruikt.' }, fn: stamd },
  vt: { title: 'Maakte of speelde? Verleden tijd met te of de', aim: 'Het kind schrijft de verleden tijd van regelmatige werkwoorden met te of de, eerst op het gehoor en daarna met ’t kofschip.', hint: { 1: 'De meeste kinderen horen het goed. De ezelsbrug is er voor de twijfel, niet als eerste stap.', 2: 'Meer dan één persoon? Dan komt er een n achter: wij maakten, zij speelden.', 3: 'Leven en reizen gaan vaak fout, omdat je leefde en reisde schrijft met f en s. Kijk naar de letter voor -en in het hele werkwoord.' }, fn: vt },
  klein: { title: 'Balletje, bloempje, kettinkje: verkleinwoorden', aim: 'Het kind maakt verkleinwoorden met etje, pje en kje en kent een paar uitzonderingen.', hint: { 1: 'Zeg het grote en het kleine woord na elkaar. De uitgang hoor je bijna altijd.', 2: 'Voor elk verkleinwoord staat het: de bal, maar het balletje. In Vlaanderen hoor je ook balleke; op school schrijf je balletje.', 3: 'Tekeningetje en leerlingetje zijn anders dan kettinkje. Het kind onthoudt ze als uitzondering.' }, fn: klein },
  elen: { title: 'Wandelen, tekenen, luisteren: geen dubbele letter', aim: 'Het kind schrijft elen, enen en eren met één medeklinker en hoort het verschil met woorden als vertellen en beginnen.', hint: { 1: 'De klank ‘uh’ is niet kort zoals in zitten. Daarom geldt de regel van de dubbele letter hier niet.', 2: 'Sleutel wordt sleutelen, schommel wordt schommelen: het kleinere woord helpt.', 3: 'Laat het kind het woord overdreven zeggen en klappen op het deel dat het hardst klinkt.' }, fn: elen },
  pv: { title: 'De persoonsvorm vinden: maak er een vraag van', aim: 'Het kind vindt de persoonsvorm met de vraagproef, de tijdproef en de getalproef.', hint: { 1: 'Vraagwoorden als wie of waar tellen niet mee: het gaat om een vraag waarop je ja of nee zegt.', 2: 'Laat de vraagproef hardop doen. Bij ‘Elke dag fietst Emma’ wordt het: Fietst Emma elke dag naar school?', 3: 'Bij twee werkwoorden wijst een kind vaak het laatste aan. De vraagproef laat zien welk werkwoord verhuist.' }, fn: pv },
  bijv: { title: 'Een groot huis, een grote tuin: het bijvoeglijk naamwoord', aim: 'Het kind kiest tussen groot en grote en schrijft de lange vorm goed: grote, dikke, lieve.', hint: { 1: 'Zet eerst de of het voor het woord. Alleen bij een het-woord met een ervoor valt de e weg.', 2: 'Een kind dat thuis een andere taal spreekt, heeft hier vaak een lijstje met de- en het-woorden bij nodig.', 3: 'Lees de beschrijving van het dier samen terug: ziet een ander kind het dier voor zich? Bij opdracht 1 past soms ook een ander woord. Het is goed als het klopt met of zonder e.' }, fn: bijv },
  oudnieuw: { title: 'Oude en nieuwe woorden', aim: 'Het kind merkt dat een taal verandert: woorden verdwijnen, woorden komen erbij.', hint: { 1: 'Vraag wie thuis nog een van de oude woorden hoort. Een oud woord is niet fout.', 2: 'De gulden, het kwartje en het dubbeltje waren geld tot de euro kwam, in 2002.', 3: 'Bij A bestaat er iets nieuws, bij B is het ding verdwenen, bij C is alleen het woord veranderd. Een klasgenoot of een buurvrouw interviewen mag ook.' }, fn: oudnieuw },
  iwoord: { title: 'Liter, kilo, benzine: je hoort ie en schrijft i', aim: 'Het kind onthoudt woorden waarin je ie hoort en i schrijft.', hint: { 1: 'Dit zijn weetwoorden: lezen, goed kijken, bedekken, opschrijven, controleren.', 2: 'Laat de woorden in twee rijtjes op een muurblad zetten: i en ie.', 3: 'De regel helpt niet altijd. Het kind mag bij twijfel in het woordenboek kijken.' }, fn: iwoord },
  cwoord: { title: 'Cent of cola? De c klinkt als s of k', aim: 'Het kind leest en schrijft woorden met een c en gebruikt de letter erna om de klank te kiezen.', hint: { 1: 'Lees de woorden eerst samen. Een cavia, een camping of een clown kennen de meeste kinderen wel van horen, niet van lezen.', 2: 'De ch van school en lach is een andere klank. Die doet op dit blad niet mee.', 3: 'De regel klopt bijna altijd. Kinderen vinden zelf een uitzondering als cello, dat uit het Italiaans komt.' }, fn: cwoord },
  tie: { title: 'Politie en vakantie: woorden op tie', aim: 'Het kind schrijft woorden met tie aan het eind en kent een paar woorden die anders eindigen.', hint: { 1: 'In Vlaanderen en in een deel van Nederland hoor je sie, elders tsie. De spelling is overal tie.', 2: 'Laat het kind bij elk woord het lange deel ervoor in klankgroepen zeggen: in-for-ma-tie.', 3: 'Bij het krantenberichtje telt eerst wat er gebeurt. De spelling van de tie-woorden kijkt het kind daarna na.' }, fn: tie },
  apostrof: { title: 'Foto’s, baby’s en ’s ochtends: de apostrof', aim: 'Het kind schrijft een apostrof waar die nodig is om het woord goed te lezen, en in ’s ochtends en ’s avonds.', hint: { 1: 'Opa’s en oma’s ook: het gaat om de laatste letter. De apostrof is een komma boven aan de regel.', 2: 'Bij cadeaus en cafés lees je de laatste klank al goed. Daarom staat daar geen apostrof.', 3: '’s Ochtends vooraan: de hoofdletter staat op het woord erna, niet op de s.' }, fn: apostrof },
};
for (const [k, d] of Object.entries(NIEUW)) d.mode = k;
const makeType = (d) => K.makeType(NIEUW[d.mode], { ...d, B });
module.exports = { NIEUW, makeType, IK, metT, kg, foutKlank, zinnendictee, zoeker };
