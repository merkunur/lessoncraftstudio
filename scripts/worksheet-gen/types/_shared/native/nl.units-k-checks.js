/**
 * nl.units-k-checks.js: the cards and the observation tasks of the checks for groep 2 language (Daily Teaching System, batch nl-units-k, 2026-12-22).
 * A check of this age is a look at what a child can do already: two or three small parts with pictures (the adult reads the question,
 * the child circles a picture) and one part in which the child tells, plays, draws or makes something while the teacher watches
 * (checkWrite; what to look for stands in scripts/assessments/rubrics/nl.json). No card asks a child of five to read.
 * Every card leaves room for the picture mark the adult names (scripts/assessments/lib/listen-marks.js).
 * Words, riddles and situations are the reviewed ones of the pages (data/literacy/nl-lit-k.js, nl-lit-k-teksten.js), dealt anew.
 * `in: 'blok'` is a card of the check of the unit only, `in: 'jaar'` of the checks of the year only (they are built at another level than 2).
 * No page is touched: the cards come in by `chain` (lib/native-pages.js). Loads without the picture cache: a picture is read when its card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const K = require('./_nl-lit-k-kit.js');
const D = require('../../../data/literacy/nl-lit-k.js');
const X = require('../../../data/literacy/nl-lit-k-teksten.js');
const { NA } = K, { esc, INK, TEAL } = KIT;
require('./_nl-lit-k-modes-a.js');   // the drawn books

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .nkc-lead{align-self:flex-start;padding:4px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .nkc-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:32px;color:${INK};white-space:nowrap}
[data-dec] .nkc-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;text-align:center;color:${INK}}
[data-dec] .nkc-opts .dec-o{padding:4px 9px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const tag = (s) => `<span class="nkc-tag">${esc(s)}</span>`;
/** a picture of the library, a scene "s:…" or a drawing "d:…" */
const draw = (p, px) => (p.startsWith('s:') ? NA.scene(p.slice(2), Math.round(px * 2.1), Math.round(px * 1.4)) : K.pic(p, px));
const PX = 52;
const optOf = (o) => (Array.isArray(o) ? { choice: o[0], html: draw(o[1], PX), key: o[0] } : { choice: o.w, html: o.html + (o.under ? `<span class="nkc-w">${esc(o.under)}</span>` : ''), key: o.w });
const nameOf = (r) => (Array.isArray(r) ? r[0] : r.w || r);
const PLACE = { 'streep opzij': 2, schoen: 0, schelp: 0, muts: 2, 'de bibliothecaris': 2, 'een nest': 0, 'rij met bogen': 2, 'op de tafel': 0, 'in de kist': 0, 'onder de stoel': 1, 'achter de boom': 2 };
/** item: { q, lead?: picture | { html, key }, r, x: [wrong, …], n?: how many wrong ones, signs?: [all, in their fixed order], part? } */
function card(rng, it, wide) {
  const opts = it.signs
    ? it.signs.map((o) => { const s = optOf(o); return { ...s, html: s.html.replace(/\.(webp|png|svg)"/g, '.$1#teken"'), ok: o.w === it.r }; })
    : rng.shuffle([{ ...optOf(it.r), ok: true }].concat(rng.shuffle(it.x.slice()).slice(0, it.n || 2).map((o) => ({ ...optOf(o), ok: false }))));
  // a place given by hand (PLACE below): form B of a short part would else have every right answer at one place
  const at = PLACE[nameOf(it.r)]; if (at != null && !it.signs) { const i = opts.findIndex((o) => o.ok), [o] = opts.splice(i, 1); opts.splice(at, 0, o); }
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('nl.units-k-checks: ‘' + it.q + '’ needs one right answer among different ones');
  const names = opts.map((o) => o.choice), ask = it.q.replace('{N}', names.slice(0, -1).join(', ') + ' of ' + names[names.length - 1]);
  const lead = it.lead ? `<div class="nkc-lead"${wide ? ' style="align-self:center"' : ''}>${typeof it.lead === 'string' ? draw(it.lead, 56) : it.lead.html}</div>` : '';
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${esc(ask)}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 22 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead}<div class="dec-opts nkc-opts"${wide ? '' : ' style="width:288px"'}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-fc-item="${hash([it.q, typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '', nameOf(it.r)].join('|'))}"${it.part ? ` data-lcs-part="${it.part}"` : ''}`);
}
const pics = (a) => a.map((o) => [o.w, o.pic]);
const svg = (inner, w) => ({ w, html: `<svg width="${PX + 4}" height="${PX + 4}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>` });
const lijn = (d, w) => svg(`<path d="${d}" fill="none" stroke="#2F6FD0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, w);
const L = {
  neer: lijn('M50 10 V90', 'streep omlaag'), opzij: lijn('M10 50 H90', 'streep opzij'), schuin: lijn('M22 86 L78 14', 'schuine streep'),
  kruis: lijn('M18 18 L82 82 M82 18 L18 82', 'kruis'), trap: lijn('M10 24 H34 V48 H58 V72 H82 V90', 'trap'),
  bergen: lijn('M8 70 L22 30 L36 70 L50 30 L64 70 L78 30 L92 70', 'bergen'), golf: lijn('M8 50 Q18 24 29 50 T50 50 T71 50 T92 50', 'golf'),
  boogjes: lijn('M8 66 Q22 18 36 66 Q50 18 64 66 Q78 18 92 66', 'boogjes'),
  rondje: lijn('M50 14 A36 36 0 1 0 50.1 14', 'rondje'), vierkant: lijn('M18 18 H82 V82 H18 Z', 'vierkant'), driehoek: lijn('M50 14 L88 84 H12 Z', 'driehoek'),
  krul: lijn('M50 50 C50 44 58 44 59 51 C60 61 44 63 41 51 C38 36 62 32 68 49 C73 69 38 76 31 52 C25 26 68 18 78 47 C84 74 52 90 34 82', 'slakkenhuis'),
  lussen: lijn('M6 66 C22 66 36 56 34 38 C32 24 18 26 19 40 C20 58 40 66 54 62 C66 58 68 46 66 36 C64 24 50 26 51 40 C52 58 76 68 94 64', 'lussen'),
  acht: lijn('M50 50 C38 30 12 28 12 50 C12 72 38 70 50 50 C62 30 88 28 88 50 C88 72 62 70 50 50', 'liggende acht'),
};

/* ---------------------------------------------------------------- the items of each type */
const T = {}, WRITE = {};
const P = (w) => D.wp(w);

// 1. ik en mijn groep
const NODIG = { 'Tuinkers zaaien': [['kom'], 'schaar,hamer'], 'Een sok wordt een pop': [['sok'], 'emmer,trommel'], 'Een hut bouwen': [['stoel'], 'vork,fiets'], 'Wormen zoeken': [['schep'], 'kussen,trompet'], 'Bananen met yoghurt': [['banaan'], 'potlood,ladder'] };
T['K-185'] = { items: X.UITLEG.map((u) => ({ q: u.kort + ' Wat heb je nodig?', r: P(NODIG[u.t][0][0]), x: D.wps(NODIG[u.t][1]) })).concat([
  { q: 'We gaan een brief op de post doen. Doe hem in een envelop en plak er een postzegel op. Wat heb je nodig?', r: ['envelop', 'post office/letter'], x: D.wps('muts,bezem') },
  { q: 'We gaan de planten water geven. Vul de gieter bij de kraan. Geef elke plant een beetje. Wat heb je nodig?', r: P('gieter'), x: D.wps('trein,kroon') },
  { q: 'We gaan een kamer vegen. Schuif de stoelen aan de kant en pak dan de bezem. Wat heb je nodig?', r: P('bezem'), x: D.wps('trommel,peer') }]).concat([
  ['We maken muziek. Sla zacht op de trommel en tel tot tien.', 'trommel', 'vleermuis,laarzen'], ['We gaan een vlieger oplaten. Zoek een plek zonder bomen en houd het touw goed vast.', 'vlieger', 'schelp,kerk'],
  ['We hangen de tekening op. Sla met de hamer een spijker in de muur.', 'hamer', 'haas,sjaal'], ['We gaan soep eten. Leg bij elk bord een lepel.', 'lepel', 'wolf,wiel'],
  ['We gaan in de sneeuw spelen. Doe je muts op en je jas dicht.', 'muts', 'bes,mier'], ['We maken licht in de tent. Knip de zaklamp aan en hang hem op.', 'zaklamp', 'gans,aardbei'],
  ['We maken een poes van papier. Teken hem en knip hem uit met de schaar.', 'schaar', 'rups,haai'], ['We tekenen iets moois voor oma. Pak een potlood en begin met haar huis.', 'potlood', 'zeehond,fluit'],
  ['We gaan een boterham maken. Pak het brood, smeer er boter op en snijd hem door.', 'brood', 'spiegel,hert'], ['We gaan in de regen lopen. Steek de paraplu op en blijf eronder.', 'paraplu', 'slak,leeuw'],
  ['We gaan voorlezen aan de beer. Zoek een boek uit en ga naast hem zitten.', 'boek', 'zebra,ham'], ['We maken een kasteel van zand. Vul de emmer met nat zand en keer hem om.', 'emmer', 'ring,uil'],
  ['We brengen de pop naar bed. Leg een kussen onder haar hoofd en doe zachtjes de deur dicht.', 'kussen', 'kever,prei']].map(([q, a, x]) => ({ q: q + ' Wat heb je nodig?', r: P(a), x: D.wps(x) }))) };
const JANEE = [{ w: 'ja', get html() { return K.thumb(true, 46); }, under: 'ja' }, { w: 'nee', get html() { return K.thumb(false, 46); }, under: 'nee' }];
const KRING = { doigt: 'Een kind wil iets vertellen. Doen we dat zo in de kring?', ecoute: 'Een kind vertelt. Luisteren we zo in de kring?', attend: 'Een kind is nog niet aan de beurt. Doen we dat zo in de kring?', regarde: 'Een kind praat. Kijken we zo in de kring?',
  coupe: 'Twee kinderen willen vertellen. Doen we dat zo in de kring?', crie: 'Een kind weet het antwoord. Zeggen we het zo in de kring?', dos: 'Een kind praat tegen een ander. Luisteren we zo?', jouet: 'Een kind vertelt iets. Kijk naar de ander. Doen we dat zo in de kring?' };
T['K-923'] = { items: [['ja', Object.keys(D.REGEL)], ['nee', Object.keys(D.MIS)]].flatMap(([r, l]) => l.map((id) => ({ q: KRING[id], lead: 's:' + id, r, signs: JANEE, part: r }))) };

// 2. eerste schrijfpatronen (the hand is watched in the observation; the cards ask whether the child sees the line)
T['K-422'] = { items: [
  { q: 'Welke lijn gaat recht naar beneden, als een regendruppel?', r: L.neer, x: [L.opzij, L.schuin] },
  { q: 'Welke lijn ligt plat, als een weg?', r: L.opzij, x: [L.neer, L.schuin] },
  { q: 'Welke lijn gaat schuin omhoog, als een glijbaan?', r: L.schuin, x: [L.neer, L.opzij] },
  { q: 'Welke tekening is een kruis?', r: L.kruis, x: [L.neer, L.trap] },
  { q: 'Welke tekening is een trap?', r: L.trap, x: [L.kruis, L.opzij] },
  { q: 'Welke lijn staat rechtop, als een vlaggenmast?', r: L.neer, x: [L.opzij, L.kruis] },
  { q: 'Welke lijn ligt plat, als een slapende slang?', r: L.opzij, x: [L.neer, L.trap] }] };
T['K-423'] = { items: [
  { q: 'Welke lijn heeft scherpe punten, als bergen?', r: L.bergen, x: [L.golf, L.opzij] },
  { q: 'Welke lijn heeft punten, als de tanden van een krokodil?', r: L.bergen, x: [L.boogjes, L.neer] },
  { q: 'Welke lijn heeft punten, als de bliksem?', r: L.bergen, x: [L.golf, L.schuin] }] };
T['K-245'] = { items: [
  { q: 'Welke lijn golft, als de zee?', r: L.golf, x: [L.bergen, L.opzij] },
  { q: 'Welke lijn maakt sprongetjes, als een konijn?', r: L.boogjes, x: [L.bergen, L.opzij] },
  { q: 'Welke lijn heeft geen punten en geen bochten?', r: L.opzij, x: [L.golf, L.bergen] },
  { q: 'Welke lijn is zacht en rond, als golven in bad?', r: L.golf, x: [L.trap, L.bergen] },
  { q: 'Welke lijn heeft ronde bogen, als een brug?', r: L.boogjes, x: [L.trap, L.neer] },
  { q: 'Welke lijn heeft scherpe punten, als een kroon?', r: L.bergen, x: [L.golf, L.boogjes] }] };

// 3. luisteren en rijmen
T['K-903'] = { items: D.GELUID.filter((b) => !/\(/.test(b.say) && !['kraan', 'bel', 'bij'].includes(b.w)).map((b) => ({ q: `Doe je ogen dicht en luister: ‘${b.say}’ Wat maakt dat geluid?`, r: [b.w, b.pic], ...(['hamer', 'uil', 'slang', 'klok', 'wekker', 'haan'].includes(b.w) ? { in: 'blok' } : {}), x: pics(D.GELUID.filter((o) => o.g !== b.g && o.kind === b.kind && !['bij', 'kraan', 'leeuw'].includes(o.w))) })) };
T['K-914'] = { items: D.DRIE.flatMap((t) => t.slice(0, 2).map((a) => ({ q: `Luister goed en zeg na: ‘${a[0]}’. Zet een kring om dat plaatje.`, r: a, x: t.filter((o) => o !== a) }))) };
const RL = D.RIJM.filter(([a, b]) => !['bij', 'net', 'kip', 'hand', 'taart', 'vos'].includes(a));
T['K-352'] = { items: RL.concat([['kam', 'lam'], ['boot', 'noot'], ['slot', 'pot'], ['bus', 'mus'], ['kwast', 'kast'], ['kok', 'klok'], ['nest', 'vest'], ['duim', 'pruim'], ['slak', 'zak'], ['golf', 'wolf']]).map(([a, b]) => ({ q: `Welk woord rijmt op ‘${a}’: {N}?`, lead: D.P(a), r: P(b), x: D.rijmX(a).filter((w) => D.klank(w)[0][1] !== D.klank(a)[0][1] && w !== a && w !== b && !['jurk', 'oog', 'knie', 'spook', 'kerk', 'raam', 'bal'].includes(w)).map(P) })) };

// 4. prentenboeken
const BLOK_WOORD = ['knabbelen', 'sjouwen', 'doorzichtig', 'bibberen', 'kletsnat', 'glibberig', 'je verstoppen'];
T['K-926'] = { items: X.NIEUW.filter((n) => !['mopperen', 'uitrusten', 'dapper', 'gluren'].includes(n.w)).map((n) => ({ q: 'In het boek staat een nieuw woord: ' + n.say, r: n.r, x: n.x, in: BLOK_WOORD.includes(n.w) ? 'blok' : 'jaar' })).concat([
  ['breekbaar. Breekbaar is: het gaat snel stuk als het valt. Wat is breekbaar?', 'ei', 'trui,kussen'], ['spinnen. Een dier dat spint, bromt zacht omdat het zich fijn voelt. Welk dier spint?', 'kat', 'koe,kikker'],
  ['zinken. Zinken is: naar de bodem van het water gaan. Wat zinkt?', 'sleutel', 'veer,ballon']].map(([q, r, x]) => ({ q: 'In het boek staat een nieuw woord: ' + q, r: P(r), x: D.wps(x), in: 'jaar' }))) };
const TITELX = { koe: 'boot,ei', schoen: 'uil,trein', boot: 'slak,koe', ei: 'raket,draak', raket: 'muis,egel', muis: 'schoen,zandkasteel', uil: 'boot,trein', zandkasteel: 'koe,slak', slak: 'raket,uil', egel: 'boot,schoen', trein: 'muis,ei', draak: 'egel,koe' };
T['K-940'] = { items: X.BOEKEN.map((b) => ({ q: `Een boek heet ‘${b.title}’. Wat staat er voor op de kaft?`, r: P(b.w), x: D.wps(TITELX[b.w]) })) };

// 5. woorden sorteren
const GROEP = [['de appel, de peer en de druiven', 'fruit', 'banaan', 'riem,schelp'], ['de hond, de koe en het schaap', 'dieren', 'paard', 'harp,jurk'], ['de bus, de trein en de fiets', 'iets waar je mee reist', 'auto', 'kers,kwal'],
  ['de jas, de sok en de muts', 'kleren', 'trui', 'worst,molen'], ['de hamer, de zaag en de tang', 'gereedschap', 'ladder', 'jam,haas'], ['de lepel, het mes en de vork', 'iets om mee te eten', 'lepel', ''],
  ['de tafel, de stoel en de kast', 'meubels', 'bed', 'bes,gans'], ['de bal, de pop en de blokken', 'speelgoed', 'puzzel', 'spek,kever'], ['de trommel, de fluit en de trompet', 'iets om muziek mee te maken', 'bel', 'hut,zeehond'], ['de roos en de tulp', 'bloemen', 'bloem', ''],
  ['de zon, de regen en de sneeuw', 'het weer', 'wolk', 'aardbei,eekhoorn'], ['de kaars, de lantaarn en de zon', 'iets wat licht geeft', 'lamp', 'kompas,leeuw'], ['de soep, het brood en de kaas', 'eten', 'pannenkoek', 'ring,hert'], ['de eend, de kip en de zwaan', 'vogels', 'uil', 'ketting,druiven'], ['de schaar, de lijm en het papier', 'iets om mee te knutselen', 'kwast', 'tulp,mug'], ['de emmer, de doos en de tas', 'iets om dingen in te doen', 'mand', 'haai,boter'], ['het oog, het oor en de neus', 'een deel van je gezicht', 'mond', 'spijker,ham'],
  ['de wortel, de tomaat en de aardappel', 'groente', 'prei', 'schort,kwal'], ['de spin, de mier en de kever', 'kleine beestjes', 'vlinder', 'rugzak,tulp'], ['de haai, de kwal en de zeehond', 'dieren in de zee', 'dolfijn', 'harp,jurk'],
  ['de bal, de step en de schommel', 'iets om buiten mee te spelen', 'vlieger', 'worst,tand'], ['de leeuw, de zebra en de beer', 'wilde dieren', 'wolf', 'riem,jam'], ['de bloem, de struik en het gras', 'iets wat in de tuin groeit', 'boom', 'spook,eekhoorn']].filter((g) => g[3]);
T['K-235'] = { items: GROEP.map(([l, naam, r, x]) => ({ q: `Luister: ${l}. Dat ${/(dieren|dieren in de zee|kleren|meubels|vogels|bloemen|beestjes)$/.test(naam) ? 'zijn ' + naam : (/^iets|^een deel/.test(naam) ? 'is steeds ' : 'is ') + naam}. Wat hoort er ook bij?`, r: P(r), x: D.wps(x) })) };
const TWEEX = { bank: 'boom', muis: 'fiets', kraan: 'vork', slang: 'hoed', noot: 'schoen', blad: 'lamp', bord: 'tent', kaart: 'peer', veer: 'bus', das: 'kom', bloem: 'raam' };
T['K-909'] = { items: X.TWEE.filter((t) => t.w !== 'noot').flatMap((t) => [[t.za, t.a, t.b], [t.zb, t.b, t.a]].filter(([, r]) => !/^d:bis-(bank|bloem)$/.test(r[1])).map(([z, r, o]) => ({ q: `Luister: ‘${z}’ Welke ${t.w} is dat?`.replace('Welke blad', 'Welk blad').replace('Welke bord', 'Welk bord'), r, x: [o, P(TWEEX[t.w])] }))) };

// 6. rondjes en lussen
T['K-421'] = { items: [
  { q: 'Welke lijn draait steeds rond, als een slakkenhuis?', r: L.krul, x: [L.rondje, L.golf] },
  { q: 'Welke lijn is helemaal dicht en rond, als een ring?', r: L.rondje, x: [L.krul, L.boogjes] },
  { q: 'Welke lijn is rond en gaat naar binnen toe, als een opgerolde dropveter?', r: L.krul, x: [L.lussen, L.rondje] },
  { q: 'Welke lijn is een rondje, als de zon?', r: L.rondje, x: [L.acht, L.krul] },
  { q: 'Welke lijn begint in het midden en wordt steeds groter?', r: L.krul, x: [L.acht, L.rondje] },
  { q: 'Welke lijn komt precies uit waar hij begon, als een hoepel?', r: L.rondje, x: [L.krul, L.lussen] }] };
T['K-246'] = { items: [
  { q: 'Welke lijn maakt lussen, als een vlieg die door de kamer vliegt?', r: L.lussen, x: [L.golf, L.krul] },
  { q: 'Welke lijn lijkt op een liggende acht, als een racebaan?', r: L.acht, x: [L.rondje, L.lussen] },
  { q: 'Welke lijn maakt lussen, als krullend haar?', r: L.lussen, x: [L.bergen, L.acht] },
  { q: 'Welke lijn heeft twee rondjes die aan elkaar vastzitten?', r: L.acht, x: [L.krul, L.lussen] },
  { q: 'Welke lijn heeft lussen, als een touw op de vloer?', r: L.lussen, x: [L.opzij, L.acht] },
  { q: 'Welke lijn kruist in het midden, als een strik?', r: L.acht, x: [L.golf, L.krul] }] };
T['K-386'] = { items: [
  { q: 'Welke vorm heeft drie punten, als een dak?', r: L.driehoek, x: [L.vierkant, L.rondje] },
  { q: 'Welke vorm heeft geen punten, als een wiel?', r: L.rondje, x: [L.vierkant, L.driehoek] },
  { q: 'Welke vorm heeft vier punten, als een raam?', r: L.vierkant, x: [L.driehoek, L.rondje] },
  { q: 'Welke vorm lijkt op een stuk pizza?', r: L.driehoek, x: [L.rondje, L.vierkant] },
  { q: 'Welke vorm lijkt op een bord?', r: L.rondje, x: [L.driehoek, L.vierkant] },
  { q: 'Welke vorm lijkt op een dobbelsteen?', r: L.vierkant, x: [L.rondje, L.driehoek] }] };

// 7. briefjes en lijstjes
const OPX = { bakker: 'lift,stop', bibliotheek: 'melk,fietspad', uit: 'bakker,brievenbus', straat: 'wc,melk', melk: 'stop,lift', stop: 'bakker,wc', wc: 'melk,fietspad', lift: 'stop,bibliotheek', fietspad: 'wc,uit', zebrapad: 'bakker,lift', prullenbak: 'straat,wc', apotheek: 'fietspad,stop', brievenbus: 'lift,melk', bushalte: 'wc,melk' };
const BORDW = { uit: 'uitgang', straat: 'straatnaambord', melk: 'pak melk', stop: 'stopbord' }, bordo = (id) => [BORDW[id] || id, 'd:bord-' + id];
T['K-905'] = { items: X.OPSCHRIFT.map(([id, say]) => ({ q: say, r: bordo(id), x: OPX[id].split(',').map(bordo) })) };
const LJ = [['Noor gaat soep maken', 'wortel', 'spook,harp'], ['Sem gaat naar het strand', 'emmer', 'spijker,wieg'], ['Mila gaat bij opa logeren', 'tandenborstel', 'haai,molen'], ['Omar dekt de tafel voor het ontbijt', 'brood', 'riem,kompas'], ['Joy viert een feestje', 'ballon', 'hert,tand'],
  ['Bram gaat kamperen', 'tent', 'wieg,harp'], ['Elif gaat in de tuin werken', 'schep', 'ketting,haai'], ['Liam gaat een sneeuwpop maken', 'handschoen', 'worst,molen'],
  ['Tim gaat een schilderij maken', 'kwast', 'spek,hert'], ['Noor loopt in de regen naar school', 'regenjas', 'duif,ham'], ['Sem bakt pannenkoeken', 'ei', 'riem,kwal'], ['Omar gaat een vogelhuisje timmeren', 'hamer', 'aardbei,ketting'], ['Bram gaat zijn kamer vegen', 'bezem', 'jam,zeehond'], ['Liam maakt fruitsalade', 'banaan', 'spook,kompas']];
T['K-189'] = { items: LJ.map(([z, r, x]) => ({ q: `${z}. Wat hoort er op het lijstje?`, r: P(r), x: D.wps(x) })) };

// 8. zinnen, woorden en klankgroepen
T['K-904'] = { items: D.LANG.filter((l) => !['stofzuiger'].includes(l.w)).map((l, i) => ({ q: 'Zeg en klap de woorden: {N}. Welk woord duurt het langst?', r: [l.w, l.pic], x: pics([D.KORT[i % D.KORT.length], D.MIDDEL[(i * 3) % D.MIDDEL.length]]) }))
  .concat(D.KORT.map((l, i) => ({ q: 'Zeg en klap de woorden: {N}. Welk woord is het kortst?', r: [l.w, l.pic], x: pics([D.LANG[(i * 2 + 1) % D.LANG.length], D.MIDDEL[(i * 3 + 1) % D.MIDDEL.length]]) }))) };
const TEL = [1, 2, 3].map((n) => ({ w: ['één', 'twee', 'drie'][n - 1], html: `<svg width="${16 + n * 20}" height="36" viewBox="0 0 ${16 + n * 20} 36" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<circle cx="${18 + i * 20}" cy="18" r="7.5" fill="#E8743B"/>`).join('')}</svg>` }));
T['K-234'] = { items: [D.KORT.slice(0, 9), D.MIDDEL.slice(0, 9), D.LANG.filter((l) => l.n === 3).slice(0, 9)].flatMap((l, n) => l.map((w) => ({ q: `Zeg ‘${w.w}’ en klap mee. Hoeveel klappen hoor je?`, lead: w.pic, r: TEL[n].w, signs: TEL, part: ['een', 'twee', 'drie'][n] }))) };
T['K-915'] = { items: X.SAMEN || D.SAMEN.map((s, i, l) => { const o = l.filter((z) => z !== s && z.a[0] !== s.a[0] && z.b[0] !== s.b[0] && z.s[1] !== s.s[1]); return { q: `Plak de woorden aan elkaar: ${s.a[0]} … ${s.b[0]}. Welk woord hoor je?`, r: s.s, x: [o[i % o.length].s, o[(i + 3) % o.length].s] }; }) };

// 9. verhalen en poppenkast
const ECHT = [{ w: 'kan echt', get html() { return NA.echtKind(48); }, under: 'kan echt' }, { w: 'bedacht', get html() { return K.pic('Things That Fly/dragon', 48); }, under: 'bedacht' }];
// no scene shows a child or a dragon: those are the pictures of the two answers
T['K-192'] = { items: [['kan echt', X.ECHT.zien.filter(([w]) => !/kind/.test(w))], ['bedacht', X.BEDACHT.zien.filter(([w]) => !/draak/.test(w))]].flatMap(([r, l]) => l.map(([w, s]) => ({ q: w[0].toUpperCase() + w.slice(1) + '. Kan dat echt, of is het bedacht?', lead: 's:' + s, r, signs: ECHT, part: r === 'bedacht' ? 'bedacht' : 'echt' }))) };
const BLOK_HULP = ['handschoen', 'bezem', 'zaklamp', 'sleutel', 'gieter', 'schaar'];
T['K-942'] = { items: X.PROBLEEM.filter((p) => p.r[0] !== 'ladder').map((p) => ({ q: p.say + ' Wat helpt?', r: p.r, x: p.x, in: BLOK_HULP.includes(p.r[0]) ? 'blok' : 'jaar' })).concat([
  ['De bal van Omar ligt op het dak van de schuur. De buurman wil hem pakken. Wat heeft de buurman nodig?', 'ladder', 'lepel,muts'], ['Noor fietst in de zon. Het licht prikt in haar ogen. Wat helpt?', 'zonnebril', 'vork,trommel'],
  ['Joy is gevallen. Er zit een schram op haar knie. Wat helpt?', 'pleister', 'klok,brood'], ['Mila heeft gegeten en gaat zo naar bed. Haar tanden zijn nog niet schoon. Wat helpt?', 'tandenborstel', 'schelp,kroon'],
  ['Mama moet morgen heel vroeg opstaan. Wat helpt?', 'wekker', 'appel,sok'], ['Tim wil soep eten, maar naast zijn bord ligt alleen een vork. Wat heeft Tim nodig?', 'lepel', 'fiets,veer']].map(([q, r, x]) => ({ q, r: P(r), x: D.wps(x), in: 'jaar' }))) };

// 10. klanken horen
const BEG = { maan: ['muis', 'kip,boot'], vis: ['voet', 'boom,sok'], kat: ['kip', 'roos,mes'], bal: ['bus', 'neus,vis'], zon: ['zaag', 'kam,doos'], tent: ['tas', 'raam,koe'], roos: ['raam', 'peer,zon'], peer: ['pen', 'sok,maan'], sok: ['soep', 'huis,boek'], neus: ['net', 'vork,tas'], hond: ['huis', 'lamp,roos'], lamp: ['lepel', 'vis,hoed'], koe: ['kaas', 'tent,neus'], boot: ['beer', 'zaag,peer'], mes: ['maan', 'kip,hond'], vos: ['vis', 'deur,kam'], deur: ['doos', 'lamp,sok'], raam: ['roos', 'kat,boot'],
  hut: ['haas', 'worst,tulp'], worst: ['wieg', 'ham,jurk'], leeuw: ['lijm', 'bever,ring'], riem: ['ring', 'duif,kwal'], bever: ['bes', 'leeuw,tulp'], haai: ['ham', 'bes,riem'], tand: ['tulp', 'riem,haas'] };
T['K-535'] = { items: Object.entries(BEG).map(([a, [r, x]]) => ({ q: `Zeg ‘${a}’ langzaam. Welk woord begint met dezelfde klank: {N}?`, lead: D.P(a), r: P(r), x: D.wps(x) })) };
const PLEK = [{ w: 'vooraan', get html() { return NA.plek('begin', 74); }, under: 'vooraan' }, { w: 'achteraan', get html() { return NA.plek('eind', 74); }, under: 'achteraan' }];
const waar = (w, s, r) => ({ q: `Zeg ‘${w}’ langzaam. Waar hoor je de ${D.LANGK[s] || s}?`, lead: D.P(w), r, signs: PLEK, part: r });
T['K-326'] = { items: [['maan', 'm'], ['mes', 'm'], ['sok', 's'], ['fiets', 'f'], ['neus', 'n'], ['roos', 'r'], ['lamp', 'l']].map(([w, s]) => waar(w, s, 'vooraan')).concat([['boom', 'm'], ['raam', 'm'], ['huis', 's'], ['bus', 's'], ['trein', 'n'], ['beer', 'r'], ['bal', 'l']].map(([w, s]) => waar(w, s, 'achteraan'))) };
const PLAK = { vis: 'huis,bus', maan: 'raam,mes', zon: 'zaag,sok', roos: 'raam,doos', muis: 'huis,mes', kip: 'kam,pen', bal: 'bus,beer', boot: 'boom,voet', sok: 'rok,soep', raam: 'boom,roos', pet: 'pen,bed', huis: 'muis,haan', kat: 'kam,bel', mes: 'muis,fles', boom: 'boot,raam', bus: 'bos,muis', doos: 'deur,roos',
  boek: 'kok,peer', tas: 'jas,tent', pan: 'pen,wolk', pop: 'pot,kip', neus: 'nest,muis', voet: 'hond,hoed', haan: 'maan,hand', duim: 'lam,deur', kaas: 'vaas,kaars', kom: 'kam,koe', wiel: 'wolk,ei', bel: 'pet,bed' };
T['K-916'] = { items: Object.entries(PLAK).map(([w, x]) => ({ q: `Ik praat als een robot: ${D.klank(w).map((k) => D.LANGK[k[1]] && /^[msvzlnrf]$/.test(k[1]) ? D.LANGK[k[1]] : k[0]).join(' … ')}. Welk woord is dat?`, r: P(w), x: D.wps(x) })) };

// 11. vertellen
T['K-928'] = { items: X.RAADSEL.map((r) => ({ q: r.say, r: r.r, x: r.x })) };
const NOEM = { 'Ik ging naar het strand.': 'over het strand', 'Wij bakten een taart.': 'over taart bakken', 'Ik was op de boerderij.': 'over de boerderij', 'Ik was ziek.': 'over ziek zijn', 'Het had gesneeuwd.': 'over de sneeuw', 'Wij gingen kamperen.': 'over kamperen', 'Ik was jarig.': 'over je verjaardag', 'Wij werkten in de tuin.': 'over de tuin' };
T['K-194'] = { items: X.TOPIC.flatMap((t) => [0, 1].map((k) => ({ q: `Je vertelt ${NOEM[t.t]}. Wat hoort er bij je verhaal?`, r: t.in[k], x: t.uit }))) };

// 12. letters ontdekken
const LET = [['s', 'm,k', 'sok'], ['m', 'r,t', 'maan'], ['r', 's,b', 'roos'], ['k', 'v,o', 'kat'], ['t', 's,m', 'tas'], ['v', 'r,z', 'vis'], ['p', 'k,s', 'pen'], ['b', 'v,m', 'bal'], ['z', 'm,t', 'zon'], ['l', 'o,s', 'lamp'], ['n', 'k,s', 'neus'], ['h', 'o,t', 'hond'], ['f', 'm,o', 'fiets'], ['d', 's,k', 'doos'], ['w', 'i,s', 'wiel'],
  ['s', 't,w', 'soep'], ['m', 'b,l', 'muis'], ['r', 'k,o', 'ring'], ['k', 'h,p', 'kip'], ['t', 'd,z', 'tent'], ['v', 's,b', 'voet'], ['p', 'm,t', 'pop'], ['b', 'z,k', 'boom'], ['z', 'l,o', 'zaag'], ['l', 'k,w', 'lepel'], ['n', 'v,s', 'nest'], ['h', 's,w', 'huis']];
const let1 = (l) => ({ w: l, html: tag(l) });
T['K-229'] = { items: LET.map(([l, x, w]) => ({ q: `In het vak staat de eerste letter van ‘${w}’. Waar staat hij nog een keer?`, lead: { html: `<span style="display:block;padding:2px 10px">${tag(l)}</span>`, key: l }, r: let1(l), x: x.split(',').map(let1) })) };
const WL = [['bal', 'm,s'], ['pop', 'k,t'], ['vis', 'b,r'], ['maan', 'p,i'], ['kip', 'o,v'], ['zon', 'l,f'], ['tas', 'd,n']];
T['K-918'] = { items: WL.map(([w, x]) => ({ q: `Hier staan twee losse letters en het woord ‘${w}’. Waar staat het woord?`, r: let1(w), x: x.split(',').map(let1), part: 'woord' })).concat([['m', 'bal,roos', 'maan'], ['s', 'pop,kip', 'sok'], ['k', 'maan,tas', 'kat'], ['t', 'kip,boom', 'tent'], ['r', 'zon,mes', 'roos'], ['b', 'hut,neus', 'boom']].map(([l, x, w]) => ({ q: `Hier staan twee woorden en de eerste letter van ‘${w}’. Waar staat de letter?`, r: let1(l), x: x.split(',').map(let1), part: 'letter' }))) };

// 13. in gesprek
const VS = { chuchoter: 'fluisteren', parler: 'praten', crier: 'roepen' }, STEM = Object.keys(VS).map((id) => ({ w: VS[id], get html() { return K.pic('d:stem-' + id, 50); }, under: VS[id] }));
T['K-930'] = { items: Object.keys(VS).flatMap((id) => X.STEM[id].map((s) => ({ q: s + ' Welke stem past erbij?', r: VS[id], signs: STEM, part: VS[id] }))) };
T['K-932'] = { items: X.WIE.map((w) => ({ q: w.say.replace('en ziet papa niet meer', 'en ziet niemand die je kent') + ' Wie kan helpen?', r: w.r, x: w.x.filter((o) => o[0] !== 'een kind') })) };

// 14. precies zeggen
const veel = (p) => { const i = (n, s) => `<span style="display:inline-block">${K.pic(p, s)}</span>`; return `<span style="display:grid;grid-template-columns:repeat(2,28px);gap:2px">${i(0, 28)}${i(1, 28)}${i(2, 28)}${i(3, 28)}</span>`; };
const EENX = ['haas', 'gans', 'kers', 'tulp', 'rugzak', 'schelp', 'leeuw', 'eekhoorn', 'kever', 'ring', 'jurk', 'bever'];
T['K-875'] = { items: X.MEER.filter((m) => !/^d:/.test(m.pic) && !['blad', 'wolf', 'slak'].includes(m.e)).flatMap((m, i) => {
  const een = { w: m.e, get html() { return K.pic(m.pic, 50); } }, meer = { w: m.m, get html() { return veel(m.pic); } }, a = EENX[i % EENX.length];
  return [{ q: `Luister: ‘${m.m}’. Welk plaatje hoort daarbij?`, r: meer, x: [een, { w: a, get html() { return veel(D.P(a)); } }], part: 'meer' }, { q: `Luister: ‘${m.e}’. Welk plaatje hoort daarbij?`, r: een, x: [meer, { w: a, get html() { return K.pic(D.P(a), 50); } }], part: 'een' }]; }) };
// twelve drawings, four cards: no drawing comes back
const POES = [['op-tafel', 'op de tafel', 'onder-tafel,naast-tafel'], ['in-kist', 'in de kist', 'naast-kist,achter-kist'], ['onder-stoel', 'onder de stoel', 'op-stoel,naast-boom'], ['achter-boom', 'achter de boom', 'op-kist,in-mand']];
const PW = Object.fromEntries(Object.entries(NA.POES).map(([id, o]) => [id, o.w])), poes = (id) => ({ w: PW[id], get html() { return K.pic('d:poes-' + id, 66); } });
T['K-199'] = { items: POES.map(([id, w, x]) => ({ q: `De poes zit ${w}. Welk plaatje is dat?`, r: poes(id), x: x.split(',').map(poes) })) };
T['K-935'] = { items: X.GA.map((g) => ({ q: `Welk dier ${g.doet}? ${g.hint}`, r: [g.w, g.pic], x: g.x })) };

// 15. weetjes en media
// [animal, question of the page, what the adult reads: the answer is in it]
const WEET = [['egel', 0, 'Overdag slaapt de egel. Als het donker wordt, gaat hij op zoek naar eten: kevers, rupsen en wormen.'], ['egel', 1, 'In de herfst maakt de egel een nest van bladeren. Daar slaapt hij de hele winter in.'], ['merel', 0, 'De merel is een vogel die je bijna overal ziet. Hij trekt wormen uit het gras en eet ook bessen.'], ['merel', 1, 'In de lente bouwt het vrouwtje van de merel een nest van gras, mos en modder.'],
  ['kikker', 1, 'Een kikker leeft op het land en in het water. Met zijn plakkerige tong vangt hij vliegen en muggen.'], ['slak', 0, 'Een huisjesslak draagt zijn huis op zijn rug. Is het droog, dan kruipt hij erin. Slakken eten vooral bladeren.'], ['bij', 0, 'De bijen vliegen van bloem naar bloem en halen er zoet sap uit.'], ['bij', 1, 'De bijen halen zoet sap uit de bloemen. In de bijenkast maken ze er honing van.']];
T['K-945'] = { cols: 1, items: WEET.map(([w, k, s]) => { const f = X.FEIT.find((o) => o.w === w), q = f.q[k]; return { q: s + ' ' + q.say, lead: D.P(w), r: q.r, x: q.x, uit: w }; }) };
const BRON = [{ w: 'in een boek', get html() { return K.pic('classroom/book', 48); }, under: 'boek' }, { w: 'zelf kijken', get html() { return K.pic('body parts/eye', 48); }, under: 'kijken' }, { w: 'iemand vragen', get html() { return K.pic('d:stem-parler', 48); }, under: 'vragen' }];
T['K-950'] = { items: [['in een boek', X.ZOEK.boek], ['zelf kijken', X.ZOEK.kijken], ['iemand vragen', X.ZOEK.vragen]].flatMap(([r, l]) => l.map((s) => ({ q: s + ' Hoe kom je daar het best achter?', r, signs: BRON }))) };
const STAP = [['Je gaat een boterham met kaas maken. Wat pak je het eerst?', 'brood', 'hoed,emmer'], ['Je hebt je sokken aan. Wat trek je daarna aan, voor je naar buiten gaat?', 'schoen', 'lepel,kroon'], ['De tuin is droog en de gieter is leeg. Waar ga je eerst naartoe?', 'kraan', 'klok,hek'], ['Je hebt snippers geknipt en wilt ze op papier hebben. Wat heb je nu nodig?', 'lijmpot', 'hamer,muts'],
  ['Je hebt de sleutel uit je tas gehaald. Wat doe je daarna open?', 'deur', 'peer,boom'], ['Het is avond en je hebt je tanden gepoetst. Je bent moe. Waar ga je als laatste naartoe?', 'bed', 'fiets,zaag']];
T['K-947'] = { items: STAP.map(([q, r, x]) => ({ q, r: P(r), x: D.wps(x) })) };

// 16. klaar voor groep 3
// twelve books, four cards: no cover comes back, not in form B either
const LEEST = [['Mila houdt van de zee en van water.', 'De boot in de storm', 'Opa bouwt een raket', 'Het ei in het gras'], ['Tim wil weten waar dieren slapen in de winter.', 'Waar slaapt de egel?', 'De trein zonder wielen', 'Sem en de verdwenen schoen'], ['Joy houdt van draken.', 'De draak kookt soep', 'De koe die niet wilde slapen', 'Een kasteel van zand'], ['Bram houdt van feestjes met taart.', 'Feest bij de muizen', 'De uil ziet het niet meer', 'De slak wil winnen']];
const kaft = (t) => { const i = X.BOEKEN.findIndex((b) => b.title === t), b = X.BOEKEN[i]; if (!b) throw new Error('nl.units-k-checks: no book ' + t); return { w: t, get html() { return K.pic('d:boek-' + i, 104); } }; };
T['K-951'] = { items: LEEST.map(([z, r, ...x]) => ({ q: z + ' Welk boek past het best?', r: kaft(r), x: x.map(kaft) })) };
const rij = (d, w, slot = '') => ({ w, html: `<svg width="124" height="42" viewBox="0 0 248 84" aria-hidden="true"><path d="${d}" fill="none" stroke="#2F6FD0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${slot}</svg>` });
const zig = (n, w = 34) => { let s = 'M12 70'; for (let i = 0; i < n; i++) s += ` l${w / 2} -52 l${w / 2} 52`; return s; }, boog = (n, w = 34) => { let s = 'M12 66'; for (let i = 0; i < n; i++) s += ` q${w / 2} -84 ${w} 0`; return s; }, trap = (n, w = 34) => { let s = 'M12 70'; for (let i = 0; i < n; i++) s += ` v-52 h${w / 2} v52 h${w / 2}`; return s; };
const RIJ = { zig: rij(zig(6), 'rij met punten'), boog: rij(boog(6), 'rij met bogen'), toren: rij(trap(6), 'rij met torens'),
  zigfout: rij(zig(3) + boog(3).replace('M12 66', ' M114 66'), 'eerst punten, dan bogen'), boogfout: rij(boog(3) + zig(3).replace('M12 70', ' M114 66'), 'eerst bogen, dan punten'), torenfout: rij(trap(3) + zig(3).replace('M12 70', ' M114 70'), 'eerst torens, dan punten'), torenboog: rij(trap(3) + boog(3).replace('M12 66', ' M114 70'), 'eerst torens, dan bogen') };
T['K-248'] = { items: [
  { q: 'Welke rij blijft tot het eind hetzelfde?', r: RIJ.zig, x: [RIJ.zigfout, RIJ.torenfout] }, { q: 'In welke rij verandert het patroon halverwege?', r: RIJ.boogfout, x: [RIJ.boog, RIJ.toren] },
  { q: 'Welke rij heeft overal ronde bogen?', r: RIJ.boog, x: [RIJ.boogfout, RIJ.torenboog] }, { q: 'Welke rij heeft overal torens?', r: RIJ.toren, x: [RIJ.torenfout, RIJ.torenboog] },
  { q: 'Welke rij begint met torens en gaat verder met bogen?', r: RIJ.torenboog, x: [RIJ.toren, RIJ.boog] }, { q: 'Welke rij begint met punten en gaat verder met bogen?', r: RIJ.zigfout, x: [RIJ.zig, RIJ.boogfout] }] };

/* ---------------------------------------------------------------- the observation tasks: the adult reads them, the child tells, plays, draws or makes */
const taak = (id, pic, prompt) => ({ id, prompt, get promptHtml() { return `<span style="display:flex;align-items:center;gap:14px"><span style="flex:0 0 auto;line-height:0">${draw(pic, 64)}</span><span>${esc(prompt)}</span></span>`; } });
Object.assign(WRITE, {
  'K-922': [taak('beer', 'toys/teddy_bear', 'Beer is nieuw in de klas. Vertel hem hoe je heet, hoe oud je bent en wat je graag doet.'), taak('gast', 'd:kind-noor', 'Er komt een kind van een andere groep op bezoek. Zeg hallo, vertel wie jij bent en vraag hoe het heet.')],
  'K-387': [taak('bergen', 'camping/mountain', 'Teken regen, een lange weg en een rij bergen.'), taak('zee', 'beach/wave', 'Teken gras, een waslijn en de golven van de zee.')],
  'K-910': [taak('kat', 'animals/cat', 'Zeg en klap samen het versje van deze week. Maak dan af: ‘Op de mat ligt een …’ en ‘In het huis woont een …’'), taak('beer', 'camping/bear', 'Zeg en klap samen een versje dat jij kiest. Maak dan af: ‘Aan de haak hangt een jas, op de grond staat een …’ en ‘Kijk, daar loopt een beer, hij eet een …’')],
  'K-925': [taak('bekend', 'classroom/book', 'Pak een prentenboek dat we al gelezen hebben. Vertel mij het verhaal bij de platen.'), taak('nieuw', 'd:boek-3', 'Pak een prentenboek dat je nog niet kent. Kijk naar de voorkant: waar zou het over gaan? Blader en vertel wat je ziet.')],
  'K-188': [taak('kleed', 'accessories/sock', 'Op het kleed liggen spullen uit de huishoek. Leg bij elkaar wat bij elkaar hoort en vertel waarom.'), taak('buiten', 'miscellaneous/acorn', 'In de mand liggen dingen van buiten. Leg bij elkaar wat bij elkaar hoort en vertel waarom.')],
  'K-432': [taak('slak', 'forest creatures/snail', 'Teken een slak met een rond huis, een bal en een raam.'), taak('huis', 'miscellaneous/house', 'Teken een grote krul, een zon en een dak met een punt.')],
  'K-190': [taak('briefje', 'post office/letter', 'Maak een briefje voor iemand in de klas. Lees het mij daarna voor.'), taak('lijstje', 'At the Supermarket/basket', 'We gaan samen iets lekkers maken. Maak een lijstje van wat we nodig hebben. Lees het mij daarna voor.')],
  'K-912': [taak('olifant', 'animals/elephant', 'Klap: maan, tomaat, olifant. Plak daarna: tand … arts. En haal eraf: wat blijft er over als ik van sneeuwpop ‘sneeuw’ weghaal?'), taak('ananas', 'fruits/pineapple', 'Klap: boot, konijn, ananas. Plak daarna: zand … kasteel. En haal eraf: wat blijft er over als ik van voetbal ‘voet’ weghaal?')],
  'K-941': [taak('biggen', 'd:dier-briques', 'Vertel mij het verhaal van de drie biggetjes. De poppen mogen helpen.'), taak('muzikanten', 'birds 2/rooster', 'Vertel mij het verhaal van de Bremer stadsmuzikanten. De poppen mogen helpen.')],
  'K-929': [taak('spel', 'toys/dice', 'Vertel elkaar welk spel je graag doet. Luister en stel een vraag over wat de ander vertelt.'), taak('dier', 'animals/rabbit', 'Vertel elkaar over een dier dat je kent. Luister en stel een vraag over wat de ander vertelt.')],
  'K-329': [taak('maan', 'camping/moon', 'Ik praat als een robot. Welk woord hoor je: m\u2060-\u2060aa\u2060-\u2060n, k\u2060-\u2060i\u2060-\u2060p, b\u2060-\u2060oo\u2060-\u2060t? Nu jij: praat als een robot en zeg vis, zon en boom in stukjes.'), taak('sok', 'accessories/sock', 'Ik praat als een robot. Welk woord hoor je: s\u2060-\u2060o\u2060-\u2060k, v\u2060-\u2060oe\u2060-\u2060t, h\u2060-\u2060ui\u2060-\u2060s? Nu jij: praat als een robot en zeg kat, roos en muis in stukjes.')],
  'K-927': [taak('buiten', 'weather/rainy', 'Vertel iets wat je buiten hebt meegemaakt.'), taak('samen', 'activities/puzzle', 'Vertel iets wat je samen met iemand hebt gedaan.')],
  'K-883': [taak('leggen', 'd:kind-sem', 'Leg je naam met losse letters. Welke letters ken je al? Zeg hoe ze klinken.'), taak('zoeken', 'classroom/book', 'Zet je naam op je tekening. Zoek in de klas een letter uit jouw naam en zeg hoe hij klinkt.')],
  'K-937': [taak('hoek', 'toys/blocks', 'Loop met mij langs de hoeken. Vertel waar de kinderen zijn en wat ze doen.'), taak('plein', 'toys/slide', 'Kijk naar de kinderen op het plein. Vertel waar ze zijn en wat ze doen.')],
  'K-945': [taak('dier', 'camping/frog', 'Kies een dier uit een weetjesboek. Vertel wat je ervan weet en wijs het aan op de plaat.'), taak('ding', 'vehicles/tractor', 'Kies iets anders uit een weetjesboek: een plant, een voertuig of iets uit de lucht. Vertel wat je ervan weet en wijs het aan op de plaat.')],
  'K-920': [taak('school', 'vehicles/bus', 'Teken iets wat je dit jaar in onze groep hebt meegemaakt. Zet er iets bij op jouw manier: letters, je naam of een woord. Vertel erover.'), taak('buiten', 'spring/garden', 'Teken iets wat je buiten school hebt meegemaakt. Zet er iets bij op jouw manier: letters, je naam of een woord. Vertel erover.')],
});

const entry = (id) => ({ chain(spec) {
  const def = T[id], own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const mine = (self, a) => String(a.locale || 'en').slice(0, 2) === 'nl' && (!self || !self.id || self.id === id);
  if (def) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {}, when = (a.difficulty || 2) === 2 ? 'blok' : 'jaar';
    if (mine(this, a)) return KIT.page(x.rng.shuffle(def.items.filter((it) => !it.in || it.in === when)).slice(0, 16).map((it) => card(x.rng, it, def.cols === 1)), { cols: def.cols || 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (mine(this, args || {})) return { tasks: WRITE[id] };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
for (const [id, def] of Object.entries(T)) { const seen = new Set(); for (const it of def.items) { const k = it.q + '|' + (typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '') + nameOf(it.r); if (seen.has(k)) throw new Error('nl.units-k-checks: ' + id + ' has the same card twice: ' + k); seen.add(k); if (!it.signs && it.x.length < 2) throw new Error('nl.units-k-checks: ' + id + ' too few wrong answers: ' + it.q); } }
module.exports = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(WRITE)))].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: WRITE, enumerable: false });
