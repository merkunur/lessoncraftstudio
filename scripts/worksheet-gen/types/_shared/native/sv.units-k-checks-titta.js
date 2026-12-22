/** Kontrollkort till «Titta och klura», «Bokstavslekar» och «Skrift och symboler» (förskoleklass, 2026-12-22). Typernas egna blad är hela
 *  sidor (labyrint, rutnät, finn felen, spåra) och har inga kort att klippa. Läraren läser frågan högt men aldrig bokstäverna eller orden
 *  i svarsrutorna: de står som bilder med namnet bara i facit. */
'use strict';
const { batch, Y, P, KIT } = require('./_sv-noso-check-kit.js');
const INK = '#3A3530';
const svg = (inner, w) => ({ w: `(${w})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>` });
const p = (d, f = 'none', sw = 3) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const c = (x, y, R, f, sw = 3) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" stroke="${INK}" stroke-width="${sw}"/>`;

/* ---- figurer att jämföra: ett litet monster med ögon, mun, hatt och prickar */
const mon = (o, w) => svg((o.horn ? p('M34 30 L24 8 L44 24 Z', '#F6D365') + p('M66 30 L76 8 L56 24 Z', '#F6D365') : '') + `<rect x="18" y="24" width="64" height="66" rx="24" fill="${o.f || '#8FC3E8'}" stroke="${INK}" stroke-width="3"/>`
  + (o.eyes === 1 ? c(50, 46, 10, '#FFFFFF') + `<circle cx="50" cy="46" r="4" fill="${INK}"/>` : [38, 62].map((x) => c(x, 46, 8, '#FFFFFF') + `<circle cx="${x}" cy="46" r="3.4" fill="${INK}"/>`).join(''))
  + (o.sad ? p('M36 74 Q50 60 64 74', 'none', 4) : p('M36 66 Q50 82 64 66', 'none', 4)), w);
const M = { a: mon({ eyes: 2 }, 'två ögon, glad'), b: mon({ eyes: 1 }, 'ett öga, glad'), c: mon({ eyes: 2, sad: 1 }, 'två ögon, ledsen'), d: mon({ eyes: 2, horn: 1 }, 'horn, två ögon, glad'), e: mon({ eyes: 1, horn: 1 }, 'horn, ett öga, glad'), f: mon({ eyes: 2, horn: 1, sad: 1 }, 'horn, två ögon, ledsen') };
/* ---- två rader: en bild är utbytt, borta eller ny */
const row2 = (up, down, w) => ({ w: `(${w})`, wide: 224, top: true, html: () => `<div style="border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;padding:4px 8px;line-height:0">${[up, down].map((R, i) => `<div style="display:flex;gap:10px;${i ? 'border-top:2px dashed #C8BFAE;padding-top:4px;margin-top:4px' : ''}">${R.map((x) => (x ? KIT.picImg(x, 42) : '<span style="width:42px;height:42px;display:inline-block"></span>')).join('')}</div>`).join('')}</div>` });
const A = { katt: 'animals/cat', hund: 'animals/dog', fisk: 'animals/fish', gris: 'animals/pig', boll: 'toys/ball', bil: 'toys/car', robot: 'toys/robot', tag: 'toys/train', lampa: 'around the house/lamp', nyckel: 'around the house/key', sax: 'around the house/scissors', apple: 'At the Supermarket/apple', citron: 'At the Supermarket/lemon', ost: 'At the Supermarket/cheese', agg: 'At the Supermarket/egg', svamp: 'At the Supermarket/mushroom', sol: 'beach/sun', bat: 'beach/boat', mane: 'camping/moon', bok: 'classroom/book', sko: 'clothing/shoe', bi: 'farm animals/bee', ko: 'farm animals/cow', ros: 'flowers/rose', igel: 'forest creatures/hedgehog', mus: 'forest creatures/mouse', hus: 'miscellaneous/house', sal: 'ocean life/seal', is: 'winter/ice', lejon: 'zoo animals/lion', tiger: 'animals/tiger', asna: 'animals/donkey', rav: 'animals/fox', hast: 'animals/horse', alg: 'animals/moose', uggla: 'animals/owl', bjorn: 'camping/bear', groda: 'camping/frog', orm: null };
const NAMN = { apple: 'äpple', agg: 'ägg', tag: 'tåg', bat: 'båt', mane: 'måne', igel: 'igelkott', sal: 'säl', asna: 'åsna', rav: 'räv', hast: 'häst', alg: 'älg', bjorn: 'björn' };
const b = (k) => { if (!A[k]) throw new Error('titta: ' + k); return `${A[k]}=(${NAMN[k] || k})`; };
const two = (u, d, w) => row2(u.map((k) => A[k]), d.map((k) => (k ? A[k] : null)), w);
/* ---- stigar: en är öppen hela vägen (från musen till osten: rött och grönt som enda ledtråd ser inte alla barn) */
const MUS_OST = '<g stroke="#3A3530" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 21 Q-1 26 3 30" fill="none"/><path d="M2 21 Q2 9 12 9 Q19 10 24 18 Q20 23 12 23 Q4 24 2 21 Z" fill="#B9BEC4"/><circle cx="10" cy="8" r="5" fill="#F0B8C0"/><circle cx="17.5" cy="15" r="1.2" fill="#3A3530"/><path d="M76 92 L99 92 L99 82 L82 76 L76 84 Z" fill="#F6C945"/><path d="M76 84 L99 82" fill="none"/><circle cx="84" cy="88" r="1.8" fill="#E0A21B"/><circle cx="93" cy="87.4" r="2.2" fill="#E0A21B"/></g>';
const stig = (d, block, w) => svg(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="21" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F3DFB0" stroke-width="16" stroke-linejoin="round"/>`
  + (block ? `<g transform="translate(${block[0]} ${block[1]}) rotate(${block[2]})"><rect x="-4" y="-12" width="8" height="24" fill="#8A8F94" stroke="${INK}" stroke-width="2.4"/></g>` : '') + MUS_OST, w);
const S1 = 'M10 14 H72 V50 H28 V86 H90', S2 = 'M10 14 V60 H50 V26 H90 V86', S3 = 'M10 14 H50 V50 H90 V86', S4 = 'M10 14 V86 H54 V40 H90 V86';
/* ---- rutnät */
const nat = (on, n, w) => svg(Array.from({ length: n * n }, (_, i) => { const s = 84 / n; return `<rect x="${8 + (i % n) * s}" y="${8 + Math.floor(i / n) * s}" width="${s}" height="${s}" fill="${on.includes(i) ? '#2F9E8F' : '#FFFFFF'}" stroke="${INK}" stroke-width="2.4"/>`; }).join(''), w);
/* ---- vad passar i luckan: storlek och färg */
const FORM = { ring: (s, f) => c(50, 50, s, f), kva: (s, f) => `<rect x="${50 - s}" y="${50 - s}" width="${2 * s}" height="${2 * s}" fill="${f}" stroke="${INK}" stroke-width="3"/>`, tri: (s, f) => p(`M50 ${50 - s} L${50 + s} ${50 + s * 0.85} L${50 - s} ${50 + s * 0.85} Z`, f) };
const R = '#E5533D', B = '#2F6FD0', G = '#F6C945', FN = { [R]: 'röd', [B]: 'blå', [G]: 'gul' }, NN = { ring: 'cirkel', kva: 'kvadrat', tri: 'triangel' };
const bit = (k, stor, f) => svg(FORM[k](stor ? 38 : 19, f), `${stor ? 'stor' : 'liten'} ${FN[f]} ${NN[k]}`);
const lucka = (cells, w) => ({ w: `(${w})`, html: (px) => { const s = Math.floor(px / 2) + 10; return `<svg width="${2 * s}" height="${2 * s}" viewBox="0 0 200 200" aria-hidden="true"><rect x="2" y="2" width="196" height="196" rx="10" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="4"/><path d="M100 6 V194 M6 100 H194" stroke="#C8BFAE" stroke-width="4"/>${cells.map((x, i) => `<g transform="translate(${(i % 2) * 100} ${Math.floor(i / 2) * 100})">${x ? FORM[x[0]](x[1] ? 38 : 19, x[2]) : '<text x="50" y="68" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="54" fill="#0E6B5E">?</text>'}</g>`).join('')}</svg>`; } });
/* ---- bokstäver och ord som bilder */
const bok = (t) => ({ w: `(${t === t.toLowerCase() ? 'lilla' : 'stora'} ${t})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="72" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="70" fill="${INK}">${t}</text></svg>` });
const ord = (t) => ({ w: `(${t})`, wide: Math.max(58, 15 * t.length + 12), html: (px) => `<svg width="${px}" height="38" viewBox="0 0 ${px} 38" aria-hidden="true"><text x="${px / 2}" y="28" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="24" letter-spacing="1" fill="${INK}">${t}</text></svg>` });
const antal = (n) => ({ w: `(${['', 'en', 'två', 'tre', 'fyra'][n]})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="72" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="66" fill="${INK}">${n}</text></svg>` });
/* ---- hemligt meddelande: bilderna i rad, första ljudet i varje bild */
const kod = (...ks) => ({ w: `(${ks.map((k) => NAMN[k] || k).join(', ')})`, wide: ks.length * 58 + 12, top: true, html: () => `<div style="display:flex;gap:8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;padding:4px 8px;line-height:0">${ks.map((k) => KIT.picImg(A[k], 48)).join('')}</div>` });

module.exports = batch('units-k-titta', 'f', {
  /* ------------------------------------------------ Titta och klura */
  'K-039': { items: [
    P('Vilken bild är precis likadan?', [M.a, M.b, M.c], M.a),
    P('Vilken bild är precis likadan?', [M.d, M.a, M.f], M.d),
    P('Vilken bild är precis likadan?', [M.e, M.d, M.b], M.e),
    P('Vilken bild är precis likadan?', [M.c, M.a, M.f], M.c),
    P('Vilken bild har bara ett öga?', [M.b, M.a, M.d]),
    P('Vilken bild har horn?', [M.d, M.a, M.c]),
    P('Vilken bild är ledsen?', [M.c, M.d, M.a]),
    Y('Den här figuren har två ögon.', true, M.f),
    Y('Den här figuren har horn.', false, M.a),
    Y('Den här figuren är glad.', true, M.b),
    Y('Den här figuren har två ögon.', false, M.e),
    Y('Två bilder är ett par när allt är lika.', true),
  ] },
  'K-397': { items: [
    P('Titta på raden överst och raden längst ner. Vilken bild är ny?', [b('hund'), b('fisk'), b('boll')], two(['katt', 'fisk', 'boll', 'bil'], ['hund', 'fisk', 'boll', 'bil'], 'katten är utbytt mot en hund')),
    P('Titta på raden överst och raden längst ner. Vilken bild är ny?', [b('citron'), b('sol'), b('hus')], two(['sol', 'hus', 'bat', 'apple'], ['sol', 'hus', 'bat', 'citron'], 'äpplet är utbytt mot en citron')),
    P('Titta på raden överst och raden längst ner. Vilken bild är ny?', [b('robot'), b('tag'), b('nyckel')], two(['tag', 'lampa', 'nyckel', 'ost'], ['tag', 'robot', 'nyckel', 'ost'], 'lampan är utbytt mot en robot')),
    P('Titta på raden överst och raden längst ner. Vilken bild är borta?', [b('gris'), b('ko'), b('hast')], two(['ko', 'hast', 'gris', 'mus'], ['ko', 'hast', null, 'mus'], 'grisen är borta')),
    P('Titta på raden överst och raden längst ner. Vilken bild är borta?', [b('bok'), b('sko'), b('sax')], two(['bok', 'sax', 'sko', 'boll'], [null, 'sax', 'sko', 'boll'], 'boken är borta')),
    P('Titta på raden överst och raden längst ner. Vilken bild är borta?', [b('svamp'), b('ros'), b('igel')], two(['ros', 'svamp', 'igel', 'mane'], ['ros', null, 'igel', 'mane'], 'svampen är borta')),
    Y('De två raderna är precis lika.', true, two(['katt', 'boll', 'sol', 'bil'], ['katt', 'boll', 'sol', 'bil'], 'två lika rader')),
    Y('De två raderna är precis lika.', false, two(['hund', 'bok', 'agg', 'tag'], ['hund', 'bok', 'ost', 'tag'], 'ägget är utbytt mot en ost')),
    Y('De två raderna är precis lika.', false, two(['lejon', 'tiger', 'ko', 'gris'], ['lejon', 'tiger', 'hast', 'gris'], 'kon är utbytt mot en häst')),
    Y('Något är borta i raden längst ner.', true, two(['sax', 'lampa', 'nyckel', 'bok'], ['sax', 'lampa', null, 'bok'], 'nyckeln är borta')),
  ] },
  'K-405': { items: [
    P('Vilken väg är öppen hela vägen från musen till osten?', [stig(S1, null, 'öppen väg, stig 1'), stig(S1, [50, 50, 0], 'vägg i mitten, stig 1'), stig(S1, [60, 86, 0], 'vägg nära slutet, stig 1')]),
    P('Vilken väg är öppen hela vägen från musen till osten?', [stig(S2, null, 'öppen väg, stig 2'), stig(S2, [30, 60, 0], 'vägg i mitten, stig 2'), stig(S2, [90, 56, 90], 'vägg nära slutet, stig 2')]),
    P('Vilken väg är öppen hela vägen från musen till osten?', [stig(S3, null, 'öppen väg, stig 3'), stig(S3, [32, 14, 0], 'vägg nära början, stig 3'), stig(S3, [70, 50, 0], 'vägg i mitten, stig 3')]),
    P('Vilken väg är öppen hela vägen från musen till osten?', [stig(S4, null, 'öppen väg, stig 4'), stig(S4, [10, 50, 90], 'vägg nära början, stig 4'), stig(S4, [54, 62, 90], 'vägg i mitten, stig 4')]),
    P('På vilken väg tar det stopp?', [stig(S1, [72, 33, 90], 'vägg på vägen, stig 1'), stig(S1, null, 'öppen väg, stig 1'), stig(S3, null, 'öppen väg, en annan, stig 3')]),
    P('På vilken väg tar det stopp?', [stig(S4, [72, 40, 0], 'vägg på vägen, stig 4'), stig(S4, null, 'öppen väg, stig 4'), stig(S2, null, 'öppen väg, en annan, stig 2')]),
    Y('Vägen är öppen från musen till osten.', true, stig(S3, null, 'öppen väg, stig 3')),
    Y('Vägen är öppen från musen till osten.', false, stig(S2, [70, 26, 0], 'vägg på vägen, stig 2')),
    Y('Vägen är öppen från musen till osten.', true, stig(S1, null, 'öppen väg, stig 1')),
    Y('Vägen är öppen från musen till osten.', false, stig(S4, [32, 86, 0], 'vägg på vägen, stig 4')),
    Y('Om det tar stopp i en labyrint kan man gå tillbaka och prova en annan väg.', true),
    Y('I en labyrint får man gå rakt igenom väggarna.', false),
  ] },
  'K-286': { items: [
    P('Vilket rutnät är precis likadant?', [nat([0, 4, 8], 3, 'snett från hörn till hörn'), nat([2, 4, 6], 3, 'snett åt andra hållet'), nat([1, 4, 7], 3, 'mitten uppifrån och ner')], nat([0, 4, 8], 3, 'snett från hörn till hörn, förlaga')),
    P('Vilket rutnät är precis likadant?', [nat([0, 1, 2], 3, 'raden överst'), nat([6, 7, 8], 3, 'raden längst ner'), nat([0, 3, 6], 3, 'vänstra raden')], nat([0, 1, 2], 3, 'raden överst, förlaga')),
    P('Vilket rutnät är precis likadant?', [nat([1, 3, 4, 5, 7], 3, 'ett plus'), nat([0, 2, 4, 6, 8], 3, 'ett kryss'), nat([1, 3, 5, 7], 3, 'ett plus utan mitten')], nat([1, 3, 4, 5, 7], 3, 'ett plus, förlaga')),
    P('Vilket rutnät är precis likadant?', [nat([0, 3, 6, 7, 8], 3, 'ett L'), nat([2, 5, 6, 7, 8], 3, 'ett L åt andra hållet'), nat([0, 1, 2, 3, 6], 3, 'ett L upp och ner')], nat([0, 3, 6, 7, 8], 3, 'ett L, förlaga')),
    P('Vilket rutnät är precis likadant?', [nat([0, 3], 2, 'övre vänstra och nedre högra'), nat([1, 2], 2, 'övre högra och nedre vänstra'), nat([0, 1], 2, 'de två översta')], nat([0, 3], 2, 'övre vänstra och nedre högra, förlaga')),
    P('I vilket rutnät är rutan i mitten färgad?', [nat([4], 3, 'mitten'), nat([1], 3, 'överst i mitten'), nat([8], 3, 'hörnet längst ner')]),
    P('I vilket rutnät är hela raden överst färgad?', [nat([0, 1, 2], 3, 'raden överst'), nat([3, 4, 5], 3, 'raden i mitten'), nat([0, 3, 6], 3, 'vänstra raden')]),
    Y('Tre rutor är färgade.', true, nat([2, 4, 6], 3, 'snett, tre rutor')),
    Y('Fyra rutor är färgade.', false, nat([0, 1, 4], 3, 'tre rutor')),
    Y('Rutan i mitten är färgad.', true, nat([3, 4, 5], 3, 'raden i mitten')),
    Y('Rutan i mitten är färgad.', false, nat([0, 2, 6, 8], 3, 'de fyra hörnen')),
  ] },
  'K-068': { items: [
    P('Vilken bit passar i luckan?', [bit('kva', 0, B), bit('kva', 1, B), bit('ring', 0, R)], lucka([['ring', 1, R], ['ring', 0, R], ['kva', 1, B], null], 'stor och liten röd cirkel, stor blå kvadrat och en lucka')),
    P('Vilken bit passar i luckan?', [bit('tri', 1, B), bit('tri', 1, G), bit('ring', 1, B)], lucka([['ring', 1, G], ['ring', 1, B], ['tri', 1, G], null], 'gul och blå cirkel, gul triangel och en lucka')),
    P('Vilken bit passar i luckan?', [bit('ring', 1, R), bit('ring', 1, G), bit('kva', 1, R)], lucka([['kva', 1, G], ['kva', 1, R], ['ring', 1, G], null], 'gul och röd kvadrat, gul cirkel och en lucka')),
    P('Vilken bit passar i luckan?', [bit('tri', 0, G), bit('tri', 1, G), bit('kva', 0, G)], lucka([['kva', 1, G], ['kva', 0, G], ['tri', 1, G], null], 'stor och liten gul kvadrat, stor gul triangel och en lucka')),
    P('Vilken bit passar i luckan?', [bit('kva', 0, R), bit('ring', 0, R), bit('kva', 1, R)], lucka([['kva', 1, B], ['kva', 0, B], ['kva', 1, R], null], 'stor och liten blå kvadrat, stor röd kvadrat och en lucka')),
    P('Vilken bit är liten och blå?', [bit('ring', 0, B), bit('ring', 1, B), bit('ring', 0, R)]),
    P('Vilken bit är stor och röd?', [bit('tri', 1, R), bit('tri', 0, R), bit('tri', 1, B)]),
    Y('Biten är en gul triangel.', false, bit('kva', 1, G)),
    Y('Biten är en blå cirkel.', false, bit('kva', 1, B)),
    Y('Biten är en röd cirkel.', true, bit('ring', 1, R)),
  ] },

  /* ------------------------------------------------ Bokstavslekar */
  'K-317': { items: [
    P('Vilken liten bokstav hör ihop med den stora?', [bok('m'), bok('s'), bok('r')], bok('M')),
    P('Vilken liten bokstav hör ihop med den stora?', [bok('a'), bok('e'), bok('k')], bok('A')),
    P('Vilken liten bokstav hör ihop med den stora?', [bok('r'), bok('t'), bok('m')], bok('R')),
    P('Vilken liten bokstav hör ihop med den stora?', [bok('b'), bok('s'), bok('k')], bok('B')),
    P('Vilken bild börjar på ljudet m?', [b('mus'), b('sol'), b('bok')]),
    P('Vilken bild börjar på ljudet l?', [b('lampa'), b('katt'), b('fisk')]),
    P('Vilken bild börjar på ljudet s?', [b('sax'), b('bil'), b('robot')]),
    Y('Den stora och den lilla bokstaven hör ihop.', true, ord('S s')),
    Y('Den stora och den lilla bokstaven hör ihop.', false, ord('L m')),
    Y('Ordet boll börjar på ljudet b.', true, b('boll')),
    Y('Ordet katt börjar på ljudet s.', false, b('katt')),
  ] },
  'K-327': { items: [
    P('Titta på bokstaven. I vilket ord finns den?', [ord('mus'), ord('katt'), ord('sol')], bok('m')),
    P('Titta på bokstaven. I vilket ord finns den?', [ord('sol'), ord('hus'), ord('fisk')], bok('o')),
    P('Titta på bokstaven. I vilket ord finns den?', [ord('fisk'), ord('tåg'), ord('mus')], bok('k')),
    P('Titta på bokstaven. I vilket ord finns den?', [ord('tåg'), ord('sax'), ord('ros')], bok('å')),
    P('Hur många gånger står bokstaven a i ordet?', [antal(2), antal(1), antal(3)], ord('lampa')),
    P('Hur många gånger står bokstaven l i ordet?', [antal(2), antal(3), antal(1)], ord('boll')),
    P('Hur många gånger står bokstaven s i ordet?', [antal(1), antal(2), antal(3)], ord('sko')),
    Y('Bokstaven g finns i ordet.', true, ord('tiger')),
    Y('Bokstaven k finns i ordet.', false, ord('sol')),
    Y('Bokstaven r finns i ordet.', true, ord('ros')),
    Y('Bokstaven m finns i ordet.', false, ord('katt')),
  ] },
  'K-328': { items: [
    P('Sol. Vilken bokstav börjar ordet på?', [bok('S'), bok('M'), bok('L')], b('sol')),
    P('Mus. Vilken bokstav börjar ordet på?', [bok('M'), bok('R'), bok('B')], b('mus')),
    P('Räv. Vilken bokstav börjar ordet på?', [bok('R'), bok('L'), bok('A')], b('rav')),
    P('Lejon. Vilken bokstav börjar ordet på?', [bok('L'), bok('T'), bok('I')], b('lejon')),
    P('Fisk. Vilken bokstav börjar ordet på?', [bok('F'), bok('S'), bok('O')], b('fisk')),
    P('Tåg. Vilken bokstav börjar ordet på?', [bok('T'), bok('K'), bok('U')], b('tag')),
    P('Älg. Vilken bokstav börjar ordet på?', [bok('Ä'), bok('L'), bok('M')], b('alg')),
    Y('Häst. Ordet börjar på den här bokstaven.', true, bok('H')),
    Y('Boll. Ordet börjar på den här bokstaven.', false, bok('S')),
    Y('Uggla. Ordet börjar på den här bokstaven.', true, bok('U')),
    Y('Nyckel. Ordet börjar på den här bokstaven.', false, bok('F')),
  ] },
  'K-325': { items: [
    P('Räv, mus, boll. Vilket ord slutar på ljudet s?', [b('mus'), b('rav'), b('boll')]),
    P('Katt, räv, sol. Vilket ord slutar på ljudet l?', [b('sol'), b('katt'), b('rav')]),
    P('Citron, mus, katt. Vilket ord slutar på ljudet n?', [b('citron'), b('mus'), b('katt')]),
    P('Lejon, katt, hus. Vilket ord slutar på ljudet t?', [b('katt'), b('lejon'), b('hus')]),
    P('Sol, bok, räv. Vilket ord slutar på ljudet k?', [b('bok'), b('sol'), b('rav')]),
    P('Bil, katt, räv. Vilket ord slutar på ljudet v?', [b('rav'), b('bil'), b('katt')]),
    P('Mus, igelkott, räv. I vilket ord hör du ljudet l?', [b('igel'), b('mus'), b('rav')]),
    P('Tiger, sol, katt. I vilket ord hör du ljudet g?', [b('tiger'), b('sol'), b('katt')]),
    Y('Sol. Ordet slutar på ljudet l.', true, b('sol')),
    Y('Hus. Ordet slutar på ljudet t.', false, b('hus')),
    Y('Lampa. Vi hör ljudet m inne i ordet.', true, b('lampa')),
    Y('Fisk. Vi hör ljudet o inne i ordet.', false, b('fisk')),
  ] },
  'K-310': { items: [
    P('Säg ordet och lyssna på ljuden. Vilket ord hör till bilden?', [ord('SOL'), ord('BIL'), ord('KATT')], b('sol')),
    P('Säg ordet och lyssna på ljuden. Vilket ord hör till bilden?', [ord('BIL'), ord('MUS'), ord('KO')], b('bil')),
    P('Säg ordet och lyssna på ljuden. Vilket ord hör till bilden?', [ord('MUS'), ord('SOL'), ord('RÄV')], b('mus')),
    P('Säg ordet och lyssna på ljuden. Vilket ord hör till bilden?', [ord('RÄV'), ord('HUS'), ord('BOLL')], b('rav')),
    P('Säg ordet och lyssna på ljuden. Vilket ord hör till bilden?', [ord('FISK'), ord('BOK'), ord('TÅG')], b('fisk')),
    P('Vilken bild hör till ordet?', [b('ko'), b('sol'), b('bat')], ord('KO')),
    P('Vilken bild hör till ordet?', [b('hus'), b('bil'), b('katt')], ord('HUS')),
    Y('Ordet på lappen är SOL.', true, ord('SOL')),
    Y('Ordet på lappen är BIL.', false, ord('KATT')),
    Y('Ordet på lappen har tre bokstäver.', true, ord('BOK')),
    Y('Ordet på lappen har fem bokstäver.', false, ord('SOL')),
  ] },

  /* ------------------------------------------------ Skrift och symboler */
  'G1-539': { items: [
    P('Säg första ljudet i varje bild: sol, älg, lampa. Vilket ord blir det?', [b('sal'), b('sol'), b('hast')], kod('sol', 'alg', 'lampa')),
    P('Säg första ljudet i varje bild: boll, is, lejon. Vilket ord blir det?', [b('bil'), b('boll'), b('sol')], kod('boll', 'is', 'lejon')),
    P('Säg första ljudet i varje bild: måne, uggla, sol. Vilket ord blir det?', [b('mus'), b('mane'), b('hus')], kod('mane', 'uggla', 'sol')),
    P('Säg första ljudet i varje bild: häst, uggla, sax. Vilket ord blir det?', [b('hus'), b('hast'), b('mus')], kod('hast', 'uggla', 'sax')),
    P('Säg första ljudet i varje bild: tiger, åsna, gris. Vilket ord blir det?', [b('tag'), b('bat'), b('tiger')], kod('tiger', 'asna', 'gris')),
    P('Säg första ljudet i varje bild: boll, åsna, tåg. Vilket ord blir det?', [b('bat'), b('tag'), b('bok')], kod('boll', 'asna', 'tag')),
    P('Säg första ljudet i varje bild: robot, äpple, vante. Vilket ord blir det?', [b('rav'), b('robot'), b('alg')], { ...kod('robot', 'apple'), w: '(robot, äpple, vante)', wide: 186, html: () => kod('robot', 'apple').html().replace(/<\/div>$/, KIT.picImg('clothing/mitten', 48) + '</div>') }),
    P('Säg första ljudet i varje bild: boll, igelkott. Vilket ord blir det?', [b('bi'), b('is'), b('ko')], kod('boll', 'igel')),
    Y('Bilderna säger S, O och L. Det blir ordet sol.', true),
    Y('Man kan läsa bokstäverna i vilken ordning som helst och få samma ord.', false),
    Y('I en hemlig kod kan en bild betyda en bokstav.', true),
  ] },
});
