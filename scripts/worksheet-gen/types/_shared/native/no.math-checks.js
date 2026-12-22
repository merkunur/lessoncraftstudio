/** Kort til kartleggingene av emnene «Se nøye og tenk» (skolestart), «Små detektiver» (1. trinn), «Ledetråder og grunner»
 *  (2. trinn) og «Logikkverksted» (3. trinn), og av noen matteøkter der arket er én stor oppgave. På skolestart og 1. trinn leser
 *  læreren alt høyt. Motor: _no-check-kit.js, som selv løser hver gåte: ledetråder med mer enn én løsning blir avvist. */
'use strict';
const { batch, grid, mirror, svg, puslespill, puslespill2 } = require('./_no-check-kit.js');
const clock = require('../../../primitives/clock.js');

/* ------------------------------------------------ bilder (sti = ordet læreren sier) */
const W = { 'farm animals/goat': 'geita', 'farm animals/cow': 'kua', 'fruits/strawberry': 'jordbæret', 'fruits/cherry': 'kirsebærene', 'vehicles/van': 'varebilen', 'vehicles/truck': 'lastebilen',
  'insects and bugs/bee': 'bia', 'insects and bugs/ladybug': 'marihøna', 'vegetables/corn': 'maisen', 'vegetables/carrot': 'gulrota', 'fruits/apple': 'eplet', 'animals/cat': 'katten', 'vehicles/car': 'bilen',
  'animals/dog': 'hunden', 'toys/ball': 'ballen', 'flowers/tulip': 'tulipanen', 'fruits/pear': 'pæra', 'fruits/banana': 'bananen', 'vehicles/bus': 'bussen', 'toys/kite': 'dragen', 'animals/duck': 'anda',
  'vehicles/train': 'toget', 'ocean life/fish': 'fisken', 'toys/robot': 'roboten', 'animals/pig': 'grisen', 'vehicles/boat': 'båten', 'flowers/sunflower': 'solsikka', 'flowers/rose': 'rosa', 'toys/doll': 'dukka',
  'animals/sheep': 'sauen', 'fruits/orange': 'appelsinen', 'toys/teddy_bear': 'bamsen', 'vehicles/bicycle': 'sykkelen', 'fruits/lemon': 'sitronen', 'animals/horse': 'hesten', 'fruits/pineapple': 'ananasen',
  'animals/elephant': 'elefanten', 'toys/blocks': 'klossene', 'vehicles/airplane': 'flyet', 'vehicles/helicopter': 'helikopteret' };
const pic = (p) => { if (!W[p]) throw new Error('no.math-checks: mangler ord for ' + p); return p + '=' + W[p]; };
const pics = (...l) => l.map(pic);

/* ------------------------------------------------ skolestart */
const ANDERS = 'Se på rekka. Hvilket bilde er annerledes?', NYTT = 'Se på den øverste rekka og på den nederste. Hvilket bilde er nytt i den nederste rekka?';
const ulik = [['animals/cat', 'animals/dog', 2], ['toys/ball', 'toys/kite', 0], ['fruits/apple', 'fruits/banana', 3], ['vehicles/bus', 'vehicles/boat', 1], ['animals/sheep', 'animals/horse', 1], ['fruits/pear', 'fruits/pineapple', 3], ['vehicles/car', 'vehicles/bicycle', 0], ['toys/blocks', 'toys/doll', 2], ['flowers/tulip', 'flowers/sunflower', 1], ['animals/duck', 'animals/pig', 3]]
  .map(([a, b, at]) => ({ q: ANDERS, fig: grid([[0, 1, 2, 3].map((i) => (i === at ? b : a))]), pics: pics(b, a) }));
// øverst tre bilder; nederst er ett av dem byttet ut: det nye er svaret, de to andre er de som står igjen
const nytt = [
  [['animals/dog', 'fruits/apple', 'toys/ball'], 1, 'fruits/pear'], [['vehicles/car', 'animals/duck', 'flowers/tulip'], 0, 'vehicles/bus'], [['toys/robot', 'fruits/banana', 'animals/cat'], 2, 'animals/sheep'], [['vehicles/boat', 'toys/kite', 'fruits/strawberry'], 0, 'vehicles/train'],
  [['animals/horse', 'toys/doll', 'fruits/lemon'], 1, 'toys/teddy_bear'], [['flowers/rose', 'vehicles/bicycle', 'animals/pig'], 2, 'farm animals/cow'], [['fruits/orange', 'animals/elephant', 'toys/blocks'], 0, 'fruits/pineapple'], [['toys/ball', 'flowers/sunflower', 'vehicles/truck'], 1, 'flowers/tulip'],
].map(([a, at, ny]) => { const b = a.map((x, i) => (i === at ? ny : x)); return { q: NYTT, fig: grid([a, '-', b], 38), pics: pics(ny, ...a.filter((x, i) => i !== at)) }; });
// tre bilder på rekke: det som står lengst til venstre eller lengst til høyre (svaralternativene står i en annen rekkefølge)
const VENSTRE = 'Hvilket bilde står lengst til venstre?', HOYRE = 'Hvilket bilde står lengst til høyre?';
const side = [
  ['animals/cat', 'toys/ball', 'vehicles/car', 0], ['fruits/apple', 'animals/dog', 'toys/robot', 0], ['vehicles/bus', 'flowers/tulip', 'animals/duck', 0], ['toys/kite', 'fruits/banana', 'animals/pig', 0],
  ['vehicles/train', 'fruits/pear', 'animals/sheep', 1], ['flowers/rose', 'vehicles/boat', 'toys/doll', 1], ['animals/horse', 'fruits/lemon', 'vehicles/bicycle', 1], ['toys/blocks', 'flowers/sunflower', 'vehicles/truck', 1],
].map(([a, b, c, h]) => ({ q: h ? HOYRE : VENSTRE, kind: h ? 'hoyre' : 'venstre', fig: grid([[a, b, c]], 48), pics: h ? pics(c, a, b) : pics(a, b, c) }));

// en ting fra virkeligheten og formen den har (arket lar barnet fargelegge formen)
const FORM = { sirkel: '<circle cx="28" cy="22" r="17"/>', rektangel: '<rect x="6" y="8" width="44" height="28" rx="1"/>', trekant: '<path d="M28 4 L48 39 L8 39 Z"/>' };
const form = (w) => ({ html: '<svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><g fill="#fff" stroke="#146B5E" stroke-width="3" stroke-linejoin="round">' + FORM[w] + '</g></svg>', choice: w });
const TINGEN = { clock: 'klokka', plate: 'tallerkenen', pizza: 'pizzaen', cookie: 'kjeksen', lollipop: 'kjærligheten på pinne', door: 'døra', envelope: 'konvolutten', whiteboard: 'tavla', map: 'kartet' };
const TING = require('../../../data/b5/2d-shapes.js').OBJECTS;
const formItems = TING.filter((o) => !o.levelSet).map((o) => { const w = { circle: 'sirkel', rectangle: 'rektangel' }[o.shape]; if (!w) throw new Error('no.math-checks: ' + o.noun + ' ' + o.shape); if (!TINGEN[o.noun]) throw new Error('no.math-checks: mangler ord for ' + o.noun); return { q: 'Hvilken form har ' + TINGEN[o.noun] + '?', kind: w, fig: grid([[o.theme + '/' + o.noun]], 72), opts: [w, ...Object.keys(FORM).filter((x) => x !== w)].map(form) }; });

// figuren som passer til navnet: læreren sier navnet, barnet ser bare tegnede figurer (store, små, smale og snudde)
const TEGN = {
  trekant: ['<path d="M28 4 L48 39 L8 39 Z"/>', '<path d="M8 6 L50 14 L20 40 Z"/>', '<path d="M12 5 L12 39 L46 39 Z"/>', '<path d="M8 8 L48 8 L28 40 Z"/>'],
  sirkel: ['<circle cx="28" cy="22" r="17"/>', '<circle cx="28" cy="22" r="11"/>'],
  kvadrat: ['<rect x="12" y="6" width="32" height="32" rx="1"/>', '<path d="M28 2 L48 22 L28 42 L8 22 Z"/>', '<rect x="17" y="11" width="22" height="22" rx="1"/>'],
  rektangel: ['<rect x="4" y="10" width="48" height="24" rx="1"/>', '<rect x="19" y="3" width="18" height="38" rx="1"/>', '<path d="M12 5 L51 22 L45 37 L6 20 Z"/>'],
  oval: ['<ellipse cx="28" cy="22" rx="24" ry="13"/>', '<ellipse cx="28" cy="22" rx="12" ry="19"/>'],
  sekskant: ['<path d="M16 4 L40 4 L52 22 L40 40 L16 40 L4 22 Z"/>'], femkant: ['<path d="M28 3 L49 18 L41 41 L15 41 L7 18 Z"/>'],
};
const tegn = (w, i) => ({ html: '<svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><g fill="#fff" stroke="#146B5E" stroke-width="3" stroke-linejoin="round">' + TEGN[w][i % TEGN[w].length] + '</g></svg>', choice: w });
const NAVN = { trekant: 'trekanten', sirkel: 'sirkelen', kvadrat: 'kvadratet', rektangel: 'rektangelet' };
const ganger = {}, SPOR = [(w) => 'Hvor er ' + NAVN[w] + '?', (w) => 'Hvilken figur er ' + (w === 'trekant' || w === 'sirkel' ? 'en ' : 'et ') + w + '?', (w) => 'Finn ' + NAVN[w] + '.', (w) => 'Se på alle figurene. Hvor er ' + NAVN[w] + '?', (w) => 'Hvilken av figurene heter ' + w + '?', (w) => 'Let etter ' + NAVN[w] + '.', (w) => 'En av figurene er ' + (w === 'trekant' || w === 'sirkel' ? 'en ' : 'et ') + w + '. Hvilken?'];
// (et kvadrat er også et rektangel: der navnet er rektangel, står det ikke noe kvadrat blant figurene)
const figurNavn = [
  ['trekant', 'sirkel', 'kvadrat'], ['trekant', 'rektangel', 'femkant'], ['trekant', 'kvadrat', 'oval'], ['trekant', 'sirkel', 'rektangel'], ['trekant', 'sekskant', 'sirkel'], ['trekant', 'femkant', 'kvadrat'], ['trekant', 'oval', 'rektangel'],
  ['sirkel', 'oval', 'kvadrat'], ['sirkel', 'trekant', 'oval'], ['sirkel', 'oval', 'sekskant'], ['sirkel', 'rektangel', 'oval'], ['sirkel', 'femkant', 'oval'], ['sirkel', 'sekskant', 'kvadrat'],
  ['kvadrat', 'rektangel', 'trekant'], ['kvadrat', 'sirkel', 'rektangel'], ['kvadrat', 'rektangel', 'sekskant'], ['kvadrat', 'trekant', 'femkant'], ['kvadrat', 'rektangel', 'oval'], ['kvadrat', 'rektangel', 'femkant'],
  ['rektangel', 'trekant', 'oval'], ['rektangel', 'sirkel', 'trekant'], ['rektangel', 'femkant', 'oval'], ['rektangel', 'trekant', 'sekskant'], ['rektangel', 'oval', 'sekskant'], ['rektangel', 'femkant', 'trekant'],
].map(([w, ...x], i) => ({ q: SPOR[(ganger[w] = (ganger[w] || 0) + 1) - 1](w), kind: w, opts: [w, ...x].map((n, k) => tegn(n, i + k)) }));

/* ------------------------------------------------ merker på arkets egne kort: hva slags oppgave kortet er (data-lcs-nckind), så en del
 * av kartleggingen tar to ulike: svaret til venstre og til høyre, mønsteret som fortsetter med det første og det andre bildet.
 * `fn(kort, nummer, fasit)` gir merket, eller { kind, html } der kortet er endret (html alene: bare teksten er rettet), eller null der kortet er som arkets. Bare norsk, bare kartleggingen. */
const KORT = /<section class="ws-card"[^]*?<\/section>/g;
// (et ark der oppgavene ikke er <section class="ws-card">, men flater under hverandre: bare ordene blir rettet, oppgave for oppgave)
const FLATE = /(?=<div class="ws-card-stage")/;
const merk = (fn) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, id = spec.id;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {}, b = own ? own.call(this, a, x) : this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
    if (String(a.locale || 'en').slice(0, 2) !== 'no' || (this && this.id && this.id !== id)) return b;
    let i = 0;
    return Object.assign({}, b, { bodyHtml: b.bodyHtml.replace(KORT, (c) => { const r = fn(c, i++, !!x.answerKey); if (!r) return c; const o = typeof r === 'string' ? { kind: r } : r; return o.kind ? (o.html || c).replace('<section class="ws-card"', '<section class="ws-card" data-lcs-nckind="' + o.kind + '"') : o.html || c; }).split(FLATE).map((h, k) => (k || !i ? rett(h) : h)).join('') });
  } };
} });
// hvilken av to som er svaret: den første (venstre) eller den siste (høyre)
const sideAv = (re) => (c) => { const all = [...c.matchAll(re)].map((m) => /data-lcs-(?:correct|target)="1"/.test(m[0])); const at = all.indexOf(true); if (all.length !== 2 || at < 0) throw new Error('no.math-checks: ikke to valg på kortet: ' + c.slice(0, 200)); return at ? 'hoyre' : 'venstre'; };
// «Hva kommer etter?»: på annethvert kort er mønsteret tatt av rett før det andre bildet, ellers er svaret alltid det første bildet i rekka
const SLOT = /<span class="ws-pattern-slot"[^>]*data-lcs-el="([A-Z])"[^>]*><img[^>]*><\/span>/g;
const nesteB = (c, i) => {
  if (i % 2 === 0) return 'A';
  const s = [...c.matchAll(SLOT)], bi = s.map((m) => m[1]).lastIndexOf('B'), n = s.filter((m) => m[1] === 'B').length;
  if (bi !== s.length - 1 || !n) throw new Error('no.math-checks: et mønster uten B til slutt');
  let from = s.length - 1; while (s[from - 1][1] === 'B') from--;
  const bilde = (h) => (/themes-512\/([^"]+)"/.exec(h) || [])[1] + (/scaleY\(-1\)/.test(h) ? '!' : ''), B = bilde(s[from][0]);
  let h = c.slice(0, s[from].index) + c.slice(s[s.length - 1].index + s[s.length - 1][0].length), hit = 0;
  h = h.replace('data-lcs-blank="A"', 'data-lcs-blank="B"').replace(/<span class="ws-pattern-chip"[^>]*>(<img[^>]*>)<\/span>/g, (m, img) => { const ok = bilde(img) === B; if (ok) hit++; return m.replace(' data-lcs-correct="1"', '').replace('<span class="ws-pattern-chip"', '<span class="ws-pattern-chip"' + (ok ? ' data-lcs-correct="1"' : '')); });
  if (hit !== 1) throw new Error('no.math-checks: ' + hit + ' riktige svar i mønsteret');
  return { kind: 'B', html: h };
};
// to lommebøker: den rikeste til venstre har færrest mynter, den rikeste til høyre har flest: verken siden eller antallet er svaret (ett kort i hver form, skjema B tar den andre siden)
const rikest = (c) => { const [l, r] = c.split('data-lcs-purse="right"').map((h) => (h.match(/data-lcs-prim="coin"/g) || []).length), m = /data-lcs-more="(left|right)"/.exec(c); if (!m || r == null) throw new Error('no.math-checks: ikke to lommebøker'); return r > l ? 'pung' : 'x'; };
// avrunding på tallinja: ett svar står til venstre og er tallet over, ett står til høyre og er tallet under
const avrund = (c) => { const s = sideAv(/<span class="ws-chip"[^>]*data-lcs-choice="[^>]*>/g)(c), v = Number((/data-lcs-v="(\d+)"/.exec(c) || [])[1]), a = Number((/data-lcs-choice="(\d+)" data-lcs-correct="1"/.exec(c) || [])[1]); if (!(v >= 0 && a >= 0)) throw new Error('no.math-checks: avrunding uten tall'); return s + (a > v ? 'opp' : 'ned') === 'venstreopp' ? 'venstre-opp' : s + (a > v ? 'opp' : 'ned') === 'hoyrened' ? 'hoyre-ned' : 'x'; };
// blokkmodellene: én del av kartleggingen legger til (G2-509), den neste trekker fra (G2-510); lengdene (G2-518) får begge deler
const fortelling = (vil) => (c) => { const m = /data-lcs-story="(\w+)/.exec(c); if (!m) throw new Error('no.math-checks: ingen fortelling på kortet'); return vil.includes(m[1]) ? m[1] : 'x'; };
// hopp på tallinja: 2 til 5 hopp, og svaret er et tall som ikke står trykt under linja (bare partallene står der)
const hopp = (c) => { const a = Number((/data-lcs-a="(\d+)"/.exec(c) || [])[1]), b = Number((/data-lcs-b="(\d+)"/.exec(c) || [])[1]); if (!(a >= 0 && b > 0)) throw new Error('no.math-checks: hopp uten tall'); return a > 0 && b >= 2 && b <= 5 && (a + b) % 2 === 1 ? 'hopp' : 'x'; };
// del opp og sett sammen (G2-401): ett kort setter sammen et tall med null i, ett deler opp et tall uten null (to ruter ville vist at det er en null)
const delOpp = (c) => { const m = /data-lcs-expanded="([cd]):(\d+)=/.exec(c); if (!m) throw new Error('no.math-checks: G2-401 uten tall'); const null0 = m[2].includes('0'); return m[1] === 'c' ? (null0 ? 'settsammen' : 'x') : null0 ? 'x' : 'delopp'; };
// minusstykket (G2-256) står i samme del som plusstykket (G2-255): et skjult element foran de to rutene, ellers regnes de to kortene som like svarplasser
const minus = (c) => { const h = c.replace('margin:2px 0"></div><div style="display:flex;gap:6px">', (m) => m + '<i hidden></i>'); if (h === c) throw new Error('no.math-checks: G2-256 uten svarrad'); return { kind: 'minus', html: h }; };
// ord på kortene (gjennomlesingen av kartleggingene, 2026-12-22): regnefortellingene, gåten og målingene sier det slik en lærer sier det
const FRUKT = /^(?:epler|pærer|bananer|sitroner|appelsiner|klementiner|plommer|ferskener|kiwier|mangoer|limer|meloner|vannmeloner|druer|fikener|grapefrukter|ananaser|papayaer|aprikoser|nektariner|kokosnøtter)$/;
const RETT = [
  // ingen finner sitroner om morgenen: en frukt som ikke plukkes her, blir solgt (bær finner vi i skogen)
  (h) => { const m = />?finner \d+ ([a-zæøå]+)/.exec(h); return m && FRUKT.test(m[1]) ? h.replace(/\bfinner\b/g, 'selger') : h; },
  (h) => h.replace(/( la [A-ZÆØÅ][a-zæøå]+) i\?/g, '$1 oppi?'),
  (h) => h.replace(/fra starten/g, 'til å begynne med'),
  (h) => h.replace(/\b([Dd]en) (grønne|svarte|røde|blå|gule|hvite|oransje|brune|grå|lange|korte) slangen/g, '$1 $2 hageslangen'),
  (h) => h.replace(/Jeg er rund hele veien rundt og har ingen hjørner/g, 'Jeg er helt rund og har ingen hjørner'),
  (h) => h.replace(/Den lengden det er flest av/g, 'Lengden det er flest av'),
];
const rett = (h) => RETT.reduce((t, f) => f(t), h);
const tekst = (c) => { const h = rett(c); return h === c ? null : { html: h }; };
/** merket fra `fn`, og ordene rettet */
const medTekst = (fn) => (c, i, k) => { const r = fn(c, i, k), o = typeof r === 'string' ? { kind: r } : r || {}, h = rett(o.html || c); return { kind: o.kind, html: h }; };
// punktdiagrammene: over tallinja står det hva tallene er (lengden på blyantene), og fasiten tegner kryssene (G2-516)
const BLYANT = 'Lengden på blyantene';
const plott = (c, i, k) => {
  const m = /data-lcs-plotcard="([\d,]+)\|/.exec(c); if (!m) throw new Error('no.math-checks: G2-516 uten lengder'); const vals = m[1].split(',').map(Number);
  let h = rett(c).replace(/(<div style="display:flex;justify-content:center">)(<svg )/, (_, a, b) => '<div style="text-align:center;font:800 15px/1.2 Nunito,sans-serif;color:#146B5E;padding-top:4px">' + BLYANT + '</div>' + a + b);
  if (!h.includes(BLYANT)) throw new Error('no.math-checks: G2-516 uten tallinje');
  if (k) h = h.replace(/<line x1="([\d.]+)" y1="([\d.]+)" [^>]*data-lcs-tick="(\d+)"\/>/g, (t, x, y, v) => t + vals.filter((z) => z === Number(v)).map((_, j) => `<path d="M${Number(x) - 7} ${Number(y) + 9 - 22 - j * 22} l14 -14 m0 14 l-14 -14" stroke="#C9552E" stroke-width="3" stroke-linecap="round" data-lcs-key-sample="1"/>`).join(''));
  return { html: h };
};
const linjeMed = (id, ord) => (c) => { const h = c.replace(/(<div class="ws-graph" data-lcs-frame[^>]*display:flex;)(justify-content:center">)/, (_, a, b) => a + 'flex-direction:column;align-items:center;' + b + '<div style="font:800 15px/1.2 Nunito,sans-serif;color:#146B5E">' + ord + '</div>'); if (h === c) throw new Error('no.math-checks: ' + id + ' uten tallinje'); return { html: h }; };
const linje = linjeMed('G3-335', 'Lengden på viskelærene (cm)');
// tallene 1 til 6 på linja: øynene på en terning, ett kryss for hvert kast
const terning = linjeMed('G2-240', 'Terningkast: ett kryss for hvert kast'), kast = (c) => { const n = Math.max(...[...c.matchAll(/data-lcs-qv="(\d+)"/g)].map((m) => Number(m[1]))); if (!(n <= 6)) throw new Error('no.math-checks: G2-240 med tall over 6'); return terning(c); };
// like deler (G2-232): ett kort om halvdeler og ett om tredjedeler eller firedeler
const deler = (c) => { const d = (/data-lcs-d="(\d)"/.exec(c) || [])[1]; if (!d) throw new Error('no.math-checks: G2-232 uten deler'); return d === '2' ? 'halve' : 'flere'; };
const merker = { 'G2-256': merk(minus), 'G2-401': merk(delOpp), 'G1-118': merk(hopp), 'G2-509': merk(medTekst(fortelling(['addChange']))), 'G2-510': merk(medTekst(fortelling(['subStart']))), 'G2-518': merk(medTekst((c) => (/data-lcs-regroup="\w+-new"/.test(c) ? fortelling(['add', 'cmpDiff'])(c) : 'x'))),
  'K-642': merk(tekst), 'G1-511': merk(tekst), 'G1-570': merk(tekst), 'G1-240': merk(tekst), 'G1-238': merk(tekst), 'G1-567': merk(tekst), 'G1-383': merk(tekst), 'G2-516': merk(plott), 'G3-335': merk(linje), 'G2-240': merk(kast), 'G2-232': merk(deler), 'G2-221': merk(avrund), 'G3-323': merk(avrund), 'K-008': merk(sideAv(/<div class="ws-subgroup"[^>]*>/g)), 'K-606': merk(sideAv(/<span [^>]*data-lcs-choice="[^>]*>/g)), 'K-046': merk(nesteB), 'K-048': merk(nesteB), 'K-052': merk(nesteB), 'G1-232': merk(rikest) };

/* ------------------------------------------------ 1. trinn */
const N = { 1: 'ett bilde', 2: 'to bilder', 3: 'tre bilder' };
const rader1 = [
  [['animals/dog', 'fruits/apple', 'vehicles/bicycle', 'toys/kite'], ['animals/dog', 'fruits/apple', 'vehicles/boat', 'toys/kite']],
  [['flowers/tulip', 'farm animals/cow', 'toys/ball', 'vehicles/train'], ['flowers/tulip', 'animals/horse', 'toys/ball', 'vehicles/bus']],
  [['fruits/banana', 'toys/robot', 'animals/cat', 'vehicles/car'], ['fruits/pear', 'toys/doll', 'animals/cat', 'vehicles/truck']],
  [['vehicles/airplane', 'fruits/orange', 'animals/pig', 'toys/blocks'], ['vehicles/airplane', 'fruits/lemon', 'animals/pig', 'toys/teddy_bear']],
  [['animals/duck', 'flowers/rose', 'vehicles/van', 'fruits/cherry'], ['animals/duck', 'flowers/rose', 'vehicles/van', 'fruits/strawberry']],
  [['toys/doll', 'animals/sheep', 'fruits/pineapple', 'vehicles/helicopter'], ['toys/robot', 'animals/elephant', 'fruits/pineapple', 'vehicles/airplane']],
  [['vegetables/carrot', 'vehicles/bus', 'animals/horse', 'toys/ball'], ['vegetables/corn', 'vehicles/bus', 'animals/dog', 'toys/ball']],
  [['vehicles/boat', 'toys/teddy_bear', 'fruits/apple', 'animals/cat'], ['vehicles/boat', 'toys/teddy_bear', 'fruits/apple', 'animals/duck']],
];
const tell1 = rader1.map(([a, b]) => { const n = a.filter((x, i) => x !== b[i]).length; return { q: 'Sammenlign de to radene. Hvor mange bilder er byttet ut i den nederste raden?', fig: grid([a, '-', b], 32), right: N[n], wrong: Object.values(N).filter((x) => x !== N[n]), order: Object.values(N) }; });
// raden og speilbildet av den: rekkefølgen snur; den tomme ruta er en av de tre plassene
const speil = [
  ['animals/horse', 'fruits/pear', 'vehicles/truck', 0], ['animals/duck', 'flowers/rose', 'vehicles/car', 2], ['vehicles/boat', 'animals/dog', 'fruits/strawberry', 0], ['toys/robot', 'fruits/banana', 'animals/sheep', 2],
  ['animals/elephant', 'flowers/tulip', 'vehicles/bicycle', 0], ['vehicles/airplane', 'animals/pig', 'fruits/apple', 2],
].map(([a, b, c, at]) => { const snudd = [c, b, a], right = snudd[at], rest = [a, b, c].filter((x) => x !== right); return { q: 'Den stiplede streken er et speil. Hvilket bilde skal stå i den tomme ruta?', fig: mirror([a, b, c], snudd.map((x, i) => (i === at ? '?' : x))), pics: pics(right, ...rest) }; });
// tre snorer om hverandre: fra en figur nederst til en bokstav øverst
const MERKE = [['sirkelen', '<circle r="11" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['kvadratet', '<rect x="-10" y="-10" width="20" height="20" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['trekanten', '<path d="M0 -12 L13 10 L-13 10 Z" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>']];
const snor = (perm, q, right) => {
  // perm[i] = plassen øverst (0..2) til snora som begynner nederst ved i; midten er valgt slik at tre snorer aldri krysser i ett punkt
  const x = [40, 140, 240], turns = (l) => l.every((from, i) => perm[i] === 2 - from), lanes = [[1, 2, 0], [2, 0, 1]].find((l) => !turns(l));
  const line = (p, i) => `M${x[i]} 116 L${x[i]} 106 L${x[lanes[i]]} 66 L${x[p]} 26 L${x[p]} 18`;
  const paths = perm.map((p, i) => `<path d="${line(p, i)}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="${line(p, i)}" fill="none" stroke="#3A3530" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
  const t = (s, cx, cy) => `<circle cx="${cx}" cy="${cy}" r="12" fill="#FFFDF8" stroke="#146B5E" stroke-width="2.5"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#3A3530">${s}</text>`;
  return { q, fig: svg('snorer-' + perm.join('') + q, 280, 142, paths + ['A', 'B', 'C'].map((s, i) => t(s, x[i], 14)).join('') + MERKE.map((m, i) => `<g transform="translate(${x[i]} 126)">${m[1]}</g>`).join('')), right, wrong: ['A', 'B', 'C'].filter((z) => z !== right), order: ['A', 'B', 'C'] };
};
const HVEM = ['Nora', 'Emil', 'Aisha', 'Oskar', 'Ingrid', 'Yusuf', 'Selma', 'Jakob', 'Amina', 'Aksel', 'Tiril', 'Elias', 'Maja', 'Mikkel', 'Sara'];
const snorer = [];
for (const perm of [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]]) for (const i of [0, 1, 2]) snorer.push(snor(perm, 'Snora til ' + HVEM[snorer.length] + ' begynner ved ' + MERKE[i][0] + '. Følg den med fingeren. Hvilken bokstav kommer du til?', 'ABC'[perm[i]]));

/* ------------------------------------------------ 2. og 3. trinn: partall og oddetall, dager, klokka på minuttet */
const parItems = [46, 73, 28, 61, 94, 37, 52, 85, 70, 19, 64, 43].map((n) => ({ q: 'Er ' + n + ' et partall eller et oddetall?', kind: n % 2 ? 'odde' : 'par', right: n % 2 ? 'oddetall' : 'partall', wrong: [n % 2 ? 'partall' : 'oddetall'], order: ['partall', 'oddetall'] }));
// oddetalljakt: ett oddetall blant partall; det første sifferet lokker (74 har 7), så eleven må se på det siste
const tallkort = (n) => ({ html: '<span style="font-family:Nunito,sans-serif;font-weight:800;font-size:22px;padding:4px 6px">' + n + '</span>', choice: 'tallet ' + n });
const oddeItems = [[47, 38, 74], [65, 56, 92], [23, 32, 70], [81, 18, 36], [59, 94, 50], [37, 72, 34], [61, 16, 78], [85, 58, 30], [29, 90, 52], [43, 34, 76]].map(([r, ...w]) => {
  if (r % 2 !== 1 || w.some((x) => x % 2)) throw new Error('no.math-checks: oddetall ' + r); return { q: 'Hvilket av tallene er et oddetall?', opts: [r, ...w].map(tallkort) };
});
// hvilket hus: to tall flytter inn sammen; bare ett av parene er to tall av samme slag
const husItems = [['partall', [14, 28], [14, 27], [13, 28]], ['oddetall', [17, 25], [16, 25], [17, 24]], ['partall', [36, 50], [36, 51], [35, 50]], ['oddetall', [31, 49], [30, 49], [31, 48]], ['partall', [22, 46], [21, 46], [22, 45]], ['oddetall', [13, 37], [12, 37], [13, 38]], ['partall', [18, 40], [18, 41], [19, 40]], ['oddetall', [29, 43], [28, 43], [29, 42]]].map(([hus, r, ...w]) => {
  const ok = (l) => l.every((x) => (x % 2 ? 'oddetall' : 'partall') === hus); if (!ok(r) || w.some(ok)) throw new Error('no.math-checks: hus ' + r); const t = (l) => l.join(' og ');
  return { q: 'Hvilke to tall hører hjemme i huset for ' + hus + '?', right: t(r), wrong: w.map(t) };
});
// datoene følger kalenderen: ukedagen stemmer med datoen i samme år
const dagItems = [['mandag 4. mai', 'klasseturen', '8. mai', 4], ['onsdag 10. juni', 'sommerfesten', '13. juni', 3], ['tirsdag 6. oktober', 'bursdagen til Noah', '14. oktober', 8], ['fredag 13. mars', 'forestillingen', '20. mars', 7], ['torsdag 5. november', 'klassefesten', '11. november', 6], ['lørdag 18. april', 'besøket hos bestemor', '23. april', 5], ['mandag 2. februar', 'skidagen', '12. februar', 10], ['tirsdag 15. september', 'turen til biblioteket', '24. september', 9]].map(([v, w, d, n]) => {
  const a = Number(/\d+/.exec(v)[0]), b = Number(/\d+/.exec(d)[0]); if (b - a !== n) throw new Error('no.math-checks: dager ' + v + ' ' + d);
  const M = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'], D = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'], [day, , month] = v.split(' ');
  if (D[new Date(2026, M.indexOf(month), a).getDay()] !== day) throw new Error('no.math-checks: ' + v + ' er ingen ' + day + ' i 2026');
  return { s: 'I dag er det ' + v + '. Den ' + d + ' er ' + w + '.', q: 'Hvor mange dager er det til?', right: n + ' dager', wrong: [(n + 1) + ' dager', (n - 1) + ' dager'] };
});
// klokka på minuttet: minuttviseren når helt ut til minuttstrekene; de gale tidene er fem minutter unna og en time unna
const to = (n) => String(n).padStart(2, '0');
const minItems = [[3, 12], [7, 23], [10, 41], [1, 34], [5, 52], [8, 17], [11, 8], [2, 46], [9, 29], [6, 38], [4, 3], [12, 56]].map(([h, m], i) => {
  const nesteTime = m > 30 ? (h === 12 ? 1 : h + 1) : (h === 1 ? 12 : h - 1), fem = i % 2 ? m - 5 : m + 5;
  if (fem < 0 || fem > 59) throw new Error('no.math-checks: minutt ' + m);
  return { q: 'Hva er klokka?', fig: { key: 'klokke ' + h + ':' + m, html: () => '<div style="align-self:center">' + clock({ h: h % 12, m, size: 178, minuteToMarks: true }, {}).svg + '</div>' }, right: h + ':' + to(m), wrong: [h + ':' + to(fem), nesteTime + ':' + to(m)] };
});

/* ------------------------------------------------ 2. trinn */
const HVA = 'Sammenlign den øverste raden og den nederste. Hva er forandret?', SLAG = ['Et bilde er borte.', 'To bilder har byttet plass.', 'Et bilde er byttet ut med et nytt.'];
const rader2 = [
  [['animals/cat', 'toys/ball', 'fruits/pear', 'vehicles/bus'], ['animals/cat', null, 'fruits/pear', 'vehicles/bus'], 0], [['fruits/apple', 'animals/dog', 'vehicles/car', 'toys/kite'], ['fruits/apple', 'vehicles/car', 'animals/dog', 'toys/kite'], 1],
  [['vehicles/train', 'flowers/rose', 'animals/duck', 'toys/robot'], ['vehicles/train', 'flowers/tulip', 'animals/duck', 'toys/robot'], 2], [['animals/pig', 'fruits/banana', 'toys/doll', 'vehicles/boat'], ['animals/pig', 'fruits/banana', 'toys/doll', null], 0],
  [['vehicles/bicycle', 'fruits/pear', 'animals/duck', 'toys/ball'], ['animals/duck', 'fruits/pear', 'vehicles/bicycle', 'toys/ball'], 1], [['animals/horse', 'flowers/tulip', 'vehicles/car', 'fruits/apple'], ['animals/horse', 'flowers/tulip', null, 'fruits/apple'], 0],
  [['toys/doll', 'vehicles/bus', 'fruits/orange', 'animals/cat'], ['toys/doll', 'vehicles/bus', 'fruits/orange', 'animals/dog'], 2], [['flowers/sunflower', 'toys/robot', 'animals/pig', 'vehicles/boat'], ['flowers/sunflower', 'toys/robot', 'vehicles/boat', 'animals/pig'], 1],
  [['fruits/lemon', 'animals/sheep', 'vehicles/airplane', 'toys/blocks'], ['fruits/lemon', 'animals/sheep', 'vehicles/helicopter', 'toys/blocks'], 2],
].map(([a, b, k]) => ({ q: HVA, fig: grid([a, '-', b], 32), right: SLAG[k], wrong: SLAG.filter((x, i) => i !== k) }));
// to veier over et gatekart: A øverst, B nederst; en gatebit går fra ett punkt til det neste
const veier = (q, a, b) => {
  const u = 34, ox = 34, oy = 20, P = ([c, r]) => `${ox + c * u},${oy + r * u}`;
  const line = (pts, col) => { const full = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.abs(x1 - x0) + Math.abs(y1 - y0); for (let k = i === 1 ? 0 : 1; k <= n; k++) full.push([x0 + Math.sign(x1 - x0) * k, y0 + Math.sign(y1 - y0) * k]); } return { n: full.length - 1, s: `<polyline points="${pts.map(P).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` + full.map((p) => `<circle cx="${ox + p[0] * u}" cy="${oy + p[1] * u}" r="4.5" fill="#fff" stroke="#3A3530" stroke-width="1.8"/>`).join('') }; };
  const A = line(a, '#146B5E'), B = line(b, '#E8743B');
  const end = (p, t) => { const cx = ox + p[0] * u + (t === 'S' ? -17 : 17), cy = oy + p[1] * u; return `<circle cx="${cx}" cy="${cy}" r="10" fill="#FFFDF8" stroke="#3A3530" stroke-width="2"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#3A3530">${t}</text>`; };
  const lab = (pts, t, col, dy) => { const edge = (dy < 0 ? Math.min : Math.max)(...pts.map((z) => z[1])), seg = pts.slice(1).map((p, i) => [pts[i], p]).find(([p, r]) => p[1] === r[1] && p[1] === edge); return `<text x="${ox + (seg[0][0] + seg[1][0]) / 2 * u}" y="${oy + edge * u + dy}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="${col}">${t}</text>`; };
  const all = ['vei A', 'vei B', 'De er like lange.'], right = A.n === B.n ? all[2] : A.n < B.n ? all[0] : all[1];
  return { q, fig: svg('gater-' + JSON.stringify([a, b]), 280, 146, A.s + B.s + lab(a, 'A', '#146B5E', -8) + lab(b, 'B', '#B4501E', 18) + end(a[0], 'S') + end(a[a.length - 1], 'M')), right, wrong: all.filter((z) => z !== right), order: all };
};
const S = [0, 2], M = [6, 2], VEI = (hvem) => hvem + ' går fra start (S) til mål (M). Tell gatebitene. Hvilken vei er kortest?';
const gater = [
  veier(VEI('Nora'), [S, [0, 1], [6, 1], M], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], M]), veier(VEI('Oskar'), [S, [0, 1], [2, 1], [2, 0], [4, 0], [4, 1], [6, 1], M], [S, [0, 3], [6, 3], M]),
  veier(VEI('Aisha'), [S, [0, 1], [6, 1], M], [S, [0, 3], [6, 3], M]), veier(VEI('Emil'), [S, [0, 1], [1, 1], [1, 0], [5, 0], [5, 1], [6, 1], M], [S, [1, 2], [1, 3], [6, 3], M]),
  veier(VEI('Sara'), [S, [1, 2], [1, 1], [6, 1], M], [S, [0, 3], [3, 3], [3, 2], [5, 2], [5, 3], [6, 3], M]), veier(VEI('Aksel'), [S, [0, 1], [3, 1], [3, 0], [6, 0], M], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], M]),
];
// en gåte med én ting per barn: `om` er et barn (hva har det?) eller en ting (hvem har den?)
const gaate = (s, barn, ting, clues, q, om) => { const sol = puslespill(barn, ting, clues), b = barn.includes(om); const right = b ? sol[om] : barn.find((k) => sol[k] === om); return { s, q, right, wrong: (b ? ting : barn).filter((x) => x !== right) }; };
const g2 = [
  gaate('Nora, Emil og Aisha har med seg hver sin ting ut i friminuttet: en ball, et hoppetau og en sparkesykkel. Emil har ballen. Aisha har ikke sparkesykkelen.', ['Nora', 'Emil', 'Aisha'], ['ballen', 'hoppetauet', 'sparkesykkelen'], [['Emil', 'ja', 'ballen'], ['Aisha', 'nei', 'sparkesykkelen']], 'Hvem har sparkesykkelen?', 'sparkesykkelen'),
  gaate('Oskar, Selma og Yusuf har hvert sitt pålegg på brødskiva: brunost, leverpostei og syltetøy. Selma har syltetøy. Oskar har ikke brunost.', ['Oskar', 'Selma', 'Yusuf'], ['brunost', 'leverpostei', 'syltetøy'], [['Selma', 'ja', 'syltetøy'], ['Oskar', 'nei', 'brunost']], 'Hva har Oskar på brødskiva?', 'Oskar'),
  gaate('Ingrid, Elias og Sara har hver sin lue: en gul, en rød og en blå. Elias har den røde. Ingrid har ikke den gule.', ['Ingrid', 'Elias', 'Sara'], ['gul', 'rød', 'blå'], [['Elias', 'ja', 'rød'], ['Ingrid', 'nei', 'gul']], 'Hvilken farge har lua til Ingrid?', 'Ingrid'),
  gaate('Jakob, Maja og Amina går på hver sin aktivitet: svømming, turn og fotball. Amina går på turn. Jakob går ikke på svømming.', ['Jakob', 'Maja', 'Amina'], ['svømming', 'turn', 'fotball'], [['Amina', 'ja', 'turn'], ['Jakob', 'nei', 'svømming']], 'Hvem går på svømming?', 'svømming'),
  gaate('Tiril, Mikkel og Leah har hvert sitt kjæledyr: en katt, en hund og en kanin. Mikkel har hunden. Tiril har ikke kaninen.', ['Tiril', 'Mikkel', 'Leah'], ['katten', 'hunden', 'kaninen'], [['Mikkel', 'ja', 'hunden'], ['Tiril', 'nei', 'kaninen']], 'Hvilket dyr har Leah?', 'Leah'),
  gaate('Aksel, Hanna og Omar spiller hvert sitt instrument: piano, gitar og tromme. Omar spiller gitar. Aksel spiller ikke piano.', ['Aksel', 'Hanna', 'Omar'], ['piano', 'gitar', 'tromme'], [['Omar', 'ja', 'gitar'], ['Aksel', 'nei', 'piano']], 'Hvem spiller tromme?', 'tromme'),
  gaate('Ella, Jonas og Zara har med seg hver sin frukt på skolen: et eple, en pære og en banan. Jonas har bananen. Zara har ikke pæra.', ['Ella', 'Jonas', 'Zara'], ['eplet', 'pæra', 'bananen'], [['Jonas', 'ja', 'bananen'], ['Zara', 'nei', 'pæra']], 'Hvilken frukt har Ella?', 'Ella'),
  gaate('Liv, Tobias og Samira leser hver sin bok: om hvaler, om riddere og om verdensrommet. Tobias leser om hvaler. Samira leser ikke om riddere.', ['Liv', 'Tobias', 'Samira'], ['hvaler', 'riddere', 'verdensrommet'], [['Tobias', 'ja', 'hvaler'], ['Samira', 'nei', 'riddere']], 'Hvem leser boka om riddere?', 'riddere'),
];

/* ------------------------------------------------ 2. trinn: kvart over og kvart på, kalenderen, vekslepenger */
const TIME = ['', 'ett', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv'];
// klokka viser kvart over eller kvart på; de gale svarene er den andre siden av samme time og kvarteret en time unna
const kvartItems = [[3, 1], [5, 0], [8, 1], [10, 0], [2, 0], [7, 1], [11, 1], [4, 0], [9, 0], [6, 1], [1, 1], [12, 0]].map(([t, over]) => {
  const h = over ? t : (t === 1 ? 12 : t - 1), m = over ? 15 : 45, ved = over ? (t === 12 ? 1 : t + 1) : (t === 1 ? 12 : t - 1), ord = (o, x) => 'kvart ' + (o ? 'over ' : 'på ') + TIME[x];
  return { q: 'Hva er klokka?', kind: over ? 'over' : 'paa', fig: { key: 'kvart ' + h + ':' + m, html: () => '<div style="align-self:center">' + clock({ h: h % 12, m, size: 168 }, {}).svg + '</div>' }, right: ord(over, t), wrong: [ord(!over, t), ord(over, ved)] };
});
const DAG = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'];
// en måned som kalender: uka begynner på mandag; svaret er ukedagen, og de gale svarene er dagen før og dagen etter
const maaned = (navn, m, aar) => { const n = new Date(aar, m + 1, 0).getDate(), first = (new Date(aar, m, 1).getDay() + 6) % 7, u = 38, r = 19, t = (x, y, s, w, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="${w}" font-size="13" fill="${f}">${s}</text>`; let g = `<rect x="7" y="22" width="${7 * u}" height="20" rx="4" fill="#146B5E"/>`;
  g += t(7 + 3.5 * u, 15, navn, 800, '#146B5E') + ['man', 'tir', 'ons', 'tor', 'fre', 'lør', 'søn'].map((d, i) => t(7 + i * u + u / 2, 36, d, 800, '#fff')).join('');
  for (let d = 1; d <= n; d++) { const k = first + d - 1; g += t(7 + (k % 7) * u + u / 2, 57 + Math.floor(k / 7) * r, d, 700, '#3A3530'); }
  return svg('maaned-' + aar + '-' + m, 280, 158, `<rect x="6" y="21" width="${7 * u + 2}" height="136" rx="6" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="1.5"/>` + g); };
const kalItems = [['september', 8, 2026, 17], ['oktober', 9, 2026, 20], ['november', 10, 2026, 11], ['januar', 0, 2027, 23], ['februar', 1, 2027, 9], ['mars', 2, 2027, 28], ['april', 3, 2027, 16], ['mai', 4, 2027, 24], ['juni', 5, 2027, 12], ['desember', 11, 2026, 29]].map(([navn, m, aar, d]) => {
  const k = (new Date(aar, m, d).getDay() + 6) % 7; return { q: 'Hvilken ukedag er den ' + d + '. ' + navn + '?', fig: maaned(navn, m, aar), right: DAG[k], wrong: [DAG[(k + 6) % 7], DAG[(k + 1) % 7]] };
});
// gange og dele blandet (G3-376): eleven velger regnestykket som passer til fortellingen; kind = ganging eller deling
const regneItems = [
  ['gange', 'Det står 4 esker på hylla. I hver eske ligger det 6 fargestifter. Hvor mange fargestifter er det til sammen?', 4, 6],
  ['gange', 'Selma lager 5 armbånd. Hun bruker 8 perler på hvert armbånd. Hvor mange perler bruker hun til sammen?', 5, 8],
  ['gange', 'Klassen sitter ved 7 bord. Ved hvert bord sitter det 3 barn. Hvor mange barn er det til sammen?', 7, 3],
  ['gange', 'Oskar leser 9 sider hver dag i 4 dager. Hvor mange sider leser han til sammen?', 9, 4],
  ['gange', 'Det er 6 båter på vannet. I hver båt sitter det 5 personer. Hvor mange personer er det til sammen?', 6, 5],
  ['dele', 'I skåla ligger det 24 druer. De skal deles likt mellom 6 barn. Hvor mange druer får hvert barn?', 24, 6],
  ['dele', 'Nora har 35 klistremerker. Hun legger 5 klistremerker på hver side i boka. Hvor mange sider bruker hun?', 35, 5],
  ['dele', 'Det er 18 elever i gymsalen. De skal deles i 3 like store lag. Hvor mange elever blir det på hvert lag?', 18, 3],
  ['dele', 'Elias har 32 boller. Han legger 4 boller i hver pose. Hvor mange poser trenger han?', 32, 4],
  ['dele', 'I salen er det 40 stoler. De skal stå i 8 like lange rader. Hvor mange stoler blir det i hver rad?', 40, 8],
].map(([kind, story, a, b]) => {
  if (kind === 'dele' && a % b) throw new Error('no.math-checks: ' + a + ' : ' + b);
  return { kind, s: story, q: 'Hvilket regnestykke passer til fortellingen?', right: kind === 'gange' ? a + ' · ' + b : a + ' : ' + b, wrong: kind === 'gange' ? [a + ' + ' + b, Math.max(a, b) + ' − ' + Math.min(a, b)] : [a + ' · ' + b, a + ' − ' + b] };
});
// én ting, én seddel eller mynt: hvor mye får du igjen; de gale svarene er prisen og én tier for mye eller for lite
const igjenItems = [['Nora', 'en is', 28, 50], ['Emil', 'en ball', 65, 100], ['Aisha', 'ei bok', 34, 50], ['Oskar', 'et brød', 42, 50], ['Selma', 'en blyant', 13, 20], ['Yusuf', 'et spill', 76, 100], ['Ingrid', 'en drage', 58, 100], ['Elias', 'et viskelær', 6, 20], ['Sara', 'en boks bær', 37, 50], ['Omar', 'en pose epler', 31, 50]].map(([hvem, ting, pris, gir]) => {
  const x = gir - pris, feil = x > 10 ? x - 10 : x + 10; return { s: hvem + ' kjøper ' + ting + ' til ' + pris + ' kr og betaler med ' + gir + ' kr.', q: 'Hvor mye får ' + hvem + ' igjen?', right: x + ' kr', wrong: [feil + ' kr', (x + 1) + ' kr'] };
});

/* ------------------------------------------------ 3. trinn */
const VENN = (l, r) => { const t = (s, x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#3A3530">${s}</text>`, lab = (s, x, a) => `<text x="${x}" y="15" text-anchor="${a}" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#146B5E">${s}</text>`;
  return svg('sirkler-' + l + r, 290, 128, `<rect x="2" y="22" width="286" height="102" rx="8" fill="#FFFDF8" stroke="#8A8276" stroke-width="2"/><circle cx="112" cy="73" r="44" fill="none" stroke="#146B5E" stroke-width="3"/><circle cx="168" cy="73" r="44" fill="none" stroke="#E8743B" stroke-width="3"/>` + t('A', 88, 79) + t('B', 140, 79) + t('C', 192, 79) + t('D', 262, 79) + lab(l, 6, 'start') + lab(r, 284, 'end')); };
const SONER = ['A', 'B', 'C', 'D'];
const venn = (l, r) => ([ting, z]) => ({ q: 'Hvor hører ' + ting + ' hjemme?', fig: VENN(l, r), right: z, wrong: SONER.filter((x) => x !== z), order: SONER });
const g3v = [
  ...[['en måke', 'B'], ['en snegl', 'A'], ['et fly', 'C'], ['en stol', 'D']].map(venn('Dyr', 'Kan fly')),
  ...[['en sitron', 'B'], ['et jordbær', 'A'], ['en kylling', 'C'], ['en elefant', 'D']].map(venn('Frukt og bær', 'Gul')),
  ...[['en sykkel', 'B'], ['en robåt', 'A'], ['en trillekoffert', 'C'], ['en pute', 'D']].map(venn('Kjøretøy og båter', 'Har hjul')),
  ...[['en hval', 'B'], ['en maur', 'A'], ['en høyblokk', 'C'], ['et viskelær', 'D']].map(venn('Dyr', 'Veldig stor')),
];
const g3a = [
  gaate('Emil, Amina, Jonas og Selma har hvert sitt kjæledyr: en katt, en hund, en fisk og en fugl. Amina har fuglen. Emil har verken katten eller fisken. Selma har ikke fisken.', ['Emil', 'Amina', 'Jonas', 'Selma'], ['katten', 'hunden', 'fisken', 'fuglen'], [['Amina', 'ja', 'fuglen'], ['Emil', 'nei', 'katten', 'fisken'], ['Selma', 'nei', 'fisken']], 'Hvem har fisken?', 'fisken'),
  gaate('Nora, Mikkel, Sara og Omar kommer til skolen på hver sin måte: til fots, på sykkel, med buss og på sparkesykkel. Sara kommer med buss. Mikkel kommer verken på sykkel eller på sparkesykkel. Nora kommer ikke på sykkel.', ['Nora', 'Mikkel', 'Sara', 'Omar'], ['til fots', 'på sykkel', 'med buss', 'på sparkesykkel'], [['Sara', 'ja', 'med buss'], ['Mikkel', 'nei', 'på sykkel', 'på sparkesykkel'], ['Nora', 'nei', 'på sykkel']], 'Hvordan kommer Nora til skolen?', 'Nora'),
  gaate('Aisha, Oskar, Liv og Elias dyrker hver sin ting i skolehagen: gulrøtter, poteter, reddiker og jordbær. Liv dyrker reddiker. Aisha dyrker verken gulrøtter eller poteter. Elias dyrker ikke gulrøtter.', ['Aisha', 'Oskar', 'Liv', 'Elias'], ['gulrøtter', 'poteter', 'reddiker', 'jordbær'], [['Liv', 'ja', 'reddiker'], ['Aisha', 'nei', 'gulrøtter', 'poteter'], ['Elias', 'nei', 'gulrøtter']], 'Hva dyrker Oskar?', 'Oskar'),
  gaate('Ingrid, Yusuf, Tiril og Aksel har hver sin genser: en rød, en blå, en grønn og en gul. Tiril har den grønne. Ingrid har ikke den røde. Yusuf har verken den røde eller den blå.', ['Ingrid', 'Yusuf', 'Tiril', 'Aksel'], ['rød', 'blå', 'grønn', 'gul'], [['Tiril', 'ja', 'grønn'], ['Ingrid', 'nei', 'rød'], ['Yusuf', 'nei', 'rød', 'blå']], 'Hvilken farge har genseren til Ingrid?', 'Ingrid'),
  gaate('Jakob, Maja, Zara og Tobias velger hvert sitt spill: ludo, sjakk, kort og memory. Maja velger ludo. Zara velger verken sjakk eller kort. Tobias velger ikke sjakk.', ['Jakob', 'Maja', 'Zara', 'Tobias'], ['ludo', 'sjakk', 'kort', 'memory'], [['Maja', 'ja', 'ludo'], ['Zara', 'nei', 'sjakk', 'kort'], ['Tobias', 'nei', 'sjakk']], 'Hvem velger sjakk?', 'sjakk'),
  gaate('Ella, Ahmed, Hanna og Sander holder hvert sitt foredrag: om bier, om tog, om stjerner og om vulkaner. Hanna snakker om stjerner. Ahmed snakker verken om bier eller om vulkaner. Ella snakker ikke om vulkaner.', ['Ella', 'Ahmed', 'Hanna', 'Sander'], ['bier', 'tog', 'stjerner', 'vulkaner'], [['Hanna', 'ja', 'stjerner'], ['Ahmed', 'nei', 'bier', 'vulkaner'], ['Ella', 'nei', 'vulkaner']], 'Hva snakker Sander om?', 'Sander'),
  gaate('Leah, Henrik, Samira og Even har hver sin oppgave i klassen: å feie, å vanne plantene, å rydde bøkene og å vaske tavla. Samira rydder bøkene. Leah verken feier eller vanner plantene. Even feier ikke.', ['Leah', 'Henrik', 'Samira', 'Even'], ['feie', 'vanne', 'rydde', 'vaske'], [['Samira', 'ja', 'rydde'], ['Leah', 'nei', 'feie', 'vanne'], ['Even', 'nei', 'feie']], 'Hvem feier?', 'feie'),
];
const to2 = (s, barn, a, b, ok, q, ut) => { const sol = puslespill2(barn, a, b, ok); const { right, all } = ut(sol); return { s, q, right, wrong: all.filter((x) => x !== right) }; };
const hvem = (sol, i, x) => Object.keys(sol).find((k) => sol[k][i] === x);
const SKAL = 'Nora, Jonas og Aisha har hvert sitt kjæledyr, og hvert dyr har sin egen matskål. Dyrene er en hund, en katt og en kanin. Én skål er rød, én er blå, og én er gul. Nora har hunden. Kaninen har den gule skåla. Jonas har ikke kaninen. Skåla til hunden er ikke rød.';
const skal = (z) => z.Nora[0] === 'hund' && z[hvem(z, 0, 'kanin')][1] === 'gul' && z.Jonas[0] !== 'kanin' && z.Nora[1] !== 'rød';
const g3b = [
  to2(SKAL, ['Nora', 'Jonas', 'Aisha'], ['hund', 'katt', 'kanin'], ['rød', 'blå', 'gul'], skal, 'Hvilken farge har matskåla til dyret til Jonas?', (z) => ({ right: z.Jonas[1], all: ['rød', 'blå', 'gul'] })),
  to2(SKAL, ['Nora', 'Jonas', 'Aisha'], ['hund', 'katt', 'kanin'], ['rød', 'blå', 'gul'], skal, 'Hvem har kaninen?', (z) => ({ right: hvem(z, 0, 'kanin'), all: ['Nora', 'Jonas', 'Aisha'] })),
  to2('Emil, Sara og Oskar har med seg hver sin ting til lekeplassen: en sykkel, en sparkesykkel og et rullebrett. Én av tingene er grønn, én er rød, og én er hvit. Sara har sparkesykkelen. Sykkelen er grønn. Oskar har ikke sykkelen. Sparkesykkelen er ikke hvit.', ['Emil', 'Sara', 'Oskar'], ['sykkel', 'sparkesykkel', 'rullebrett'], ['grønn', 'rød', 'hvit'], (z) => z.Sara[0] === 'sparkesykkel' && z[hvem(z, 0, 'sykkel')][1] === 'grønn' && z.Oskar[0] !== 'sykkel' && z[hvem(z, 0, 'sparkesykkel')][1] !== 'hvit', 'Hvilken farge er det på rullebrettet?', (z) => ({ right: z[hvem(z, 0, 'rullebrett')][1], all: ['grønn', 'rød', 'hvit'] })),
  to2('Selma, Mikkel og Leah har hver sin brødskive og hver sin ting å drikke. På brødskivene er det brunost, syltetøy og hummus. De drikker melk, vann og te. Mikkel spiser brunost. Den som spiser syltetøy, drikker melk. Leah spiser ikke syltetøy. Mikkel drikker ikke vann.', ['Selma', 'Mikkel', 'Leah'], ['brunost', 'syltetøy', 'hummus'], ['melk', 'vann', 'te'], (z) => z.Mikkel[0] === 'brunost' && z[hvem(z, 0, 'syltetøy')][1] === 'melk' && z.Leah[0] !== 'syltetøy' && z.Mikkel[1] !== 'vann', 'Hva drikker Leah?', (z) => ({ right: z.Leah[1], all: ['melk', 'vann', 'te'] })),
  to2('Ingrid, Yusuf og Jakob trener hver sin dag: mandag, onsdag og fredag. De går på svømming, judo og dans. Yusuf går på judo. Svømmingen er på mandag. Jakob går ikke på svømming. Judoen er ikke på fredag.', ['Ingrid', 'Yusuf', 'Jakob'], ['svømming', 'judo', 'dans'], ['mandag', 'onsdag', 'fredag'], (z) => z.Yusuf[0] === 'judo' && z[hvem(z, 0, 'svømming')][1] === 'mandag' && z.Jakob[0] !== 'svømming' && z.Yusuf[1] !== 'fredag', 'Hvilken dag trener Jakob?', (z) => ({ right: z.Jakob[1], all: ['mandag', 'onsdag', 'fredag'] })),
  to2('Tiril, Omar og Ella planter hver sin blomst i hver sin potte. Blomstene er en tulipan, en rose og en solsikke. Én potte er stor, én er middels, og én er liten. Omar planter rosa. Solsikka står i den store potta. Ella planter ikke solsikka. Rosa står ikke i den lille potta.', ['Tiril', 'Omar', 'Ella'], ['tulipan', 'rose', 'solsikke'], ['stor', 'middels', 'liten'], (z) => z.Omar[0] === 'rose' && z[hvem(z, 0, 'solsikke')][1] === 'stor' && z.Ella[0] !== 'solsikke' && z.Omar[1] !== 'liten', 'Hvor stor er potta til Ella?', (z) => ({ right: z.Ella[1], all: ['stor', 'middels', 'liten'] })),
];
const eller = [
  gaate('Nora, Tobias og Samira har med seg hver sin ting til lekeplassen: en sykkel, en sparkesykkel og et rullebrett. Tobias har rullebrettet. Nora har sykkelen eller rullebrettet.', ['Nora', 'Tobias', 'Samira'], ['sykkelen', 'sparkesykkelen', 'rullebrettet'], [['Tobias', 'ja', 'rullebrettet'], ['Nora', 'eller', 'sykkelen', 'rullebrettet']], 'Hvem har sparkesykkelen?', 'sparkesykkelen'),
  gaate('Oskar, Zara og Even har hver sin sekk: en rød, en grønn og en blå. Zara har den blå. Even har den blå eller den røde.', ['Oskar', 'Zara', 'Even'], ['rød', 'grønn', 'blå'], [['Zara', 'ja', 'blå'], ['Even', 'eller', 'blå', 'rød']], 'Hvilken farge har sekken til Oskar?', 'Oskar'),
  gaate('Emil, Hanna og Ahmed tar hver sin frukt: et eple, en pære og en klementin. Emil tar eplet. Ahmed tar eplet eller klementinen.', ['Emil', 'Hanna', 'Ahmed'], ['eplet', 'pæra', 'klementinen'], [['Emil', 'ja', 'eplet'], ['Ahmed', 'eller', 'eplet', 'klementinen']], 'Hvem tar pæra?', 'pæra'),
  gaate('Maja, Elias og Liv tegner hvert sitt dyr: et pinnsvin, ei ugle og en rev. Liv tegner pinnsvinet. Elias tegner pinnsvinet eller reven.', ['Maja', 'Elias', 'Liv'], ['pinnsvinet', 'ugla', 'reven'], [['Liv', 'ja', 'pinnsvinet'], ['Elias', 'eller', 'pinnsvinet', 'reven']], 'Hvilket dyr tegner Maja?', 'Maja'),
  gaate('Aksel, Aisha og Henrik gjør hver sin ting i friminuttet: leker sisten, hopper paradis og spiller fotball. Henrik hopper paradis. Aksel hopper paradis eller spiller fotball.', ['Aksel', 'Aisha', 'Henrik'], ['sisten', 'paradis', 'fotball'], [['Henrik', 'ja', 'paradis'], ['Aksel', 'eller', 'paradis', 'fotball']], 'Hvem leker sisten?', 'sisten'),
  gaate('Amina, Sander og Tiril leser hver sin ting: et tegneserieblad, et eventyr og en dyrebok. Tiril leser dyreboka. Sander leser tegneseriebladet eller dyreboka.', ['Amina', 'Sander', 'Tiril'], ['tegneseriebladet', 'eventyret', 'dyreboka'], [['Tiril', 'ja', 'dyreboka'], ['Sander', 'eller', 'tegneseriebladet', 'dyreboka']], 'Hva leser Amina?', 'Amina'),
];

module.exports = Object.assign(merker, batch({
  'K-065': { say: 'f', items: side }, 'K-368': { say: 'f', items: figurNavn }, 'K-371': { say: 'f', items: formItems },
  'K-039': { say: 'f', items: ulik }, 'K-397': { say: 'f', items: nytt },
  'G1-413': { say: true, items: tell1 }, 'G1-415': { say: true, items: speil }, 'G1-423': { say: true, items: snorer },
  'G2-250': { items: kvartItems }, 'G2-296': { items: kalItems }, 'G2-293': { items: igjenItems },
  'G2-218': { items: oddeItems }, 'G1-351': { items: husItems },
  'G2-352': { items: parItems }, 'G2-312': { items: dagItems }, 'G3-354': { items: minItems }, 'G3-376': { items: regneItems },
  'G2-388': { items: rader2 }, 'G1-422': { items: gater }, 'G2-319': { items: g2 },
  'G3-353': { items: g3v }, 'G2-344': { items: eller }, 'G3-378': { items: g3a }, 'G3-379': { items: g3b },
}));
