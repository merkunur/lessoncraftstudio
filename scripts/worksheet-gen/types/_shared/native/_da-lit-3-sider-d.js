/**
 * _da-lit-3-sider-d.js: Danish 3. klasse pages of the units »Skrive en spændende historie« and »Tegn, komma og sætningens led«
 * (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2 } = D;
const S = require('../../../data/literacy/da-lit-3-skriv.js');
const EGNE = 'Eleven skriver selv.';
const n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
const lige = (rng, bank, key, level, v, ks, salt) => X.unpat(rng, Object.keys(ks).flatMap((x) => n(bank.filter((b) => String(key(b)) === x), level, v, ks[x], salt + x)), (b) => (Object.keys(ks).length === 2 ? String(key(b)) === Object.keys(ks)[0] : String(key(b))));
/** the bank without what level 1 of the same copy uses */
const uden1 = (bank, key, v, ks, salt) => { const b = Object.keys(ks).flatMap((x) => n(bank.filter((y) => String(key(y)) === x), 1, v, ks[x], salt + x)); return bank.filter((y) => !b.includes(y)); };
const antal = (a) => D.fejl(a).par.length, i5 = (v) => (v - 1) % 5;
const card = (inner, w = W, h = 44) => D.K(inner, w, h, 'padding:6px 14px;');

/* ---------------------------------------------------------------- exciting stories */
const SL = { s: 'nogen taler', h: 'der sker noget', m: 'vi ser et sted' };
function indledning({ level, v }, rng) {
  let h = ''; const k = i5(v), pick = (x, d) => S.START[x][(k + d + (level - 1) * 2) % 5];
  const kort = () => D.par([['Nogen taler', '»Løb!« råbte hun.'], ['Der sker noget', 'Isen knækkede.'], ['Vi ser et sted', 'Gangen var mørk.']].map(([a, b]) => D.C(X.col(X.t(a, 17, { style: `color:${T.teal}` }) + X.p(b, D.third - 24, 15, { lh: 19 }), 1), D.third, 50)), 8);
  if (level === 1) {
    const L = X.unpat(rng, [['s', 0], ['s', 1], ['h', 0], ['h', 1], ['m', 0], ['m', 1]].map(([x, d]) => [pick(x, d), { s: 0, h: 1, m: 2 }[x]]), (x) => x[1]).slice(0, 5);
    h += X.sec('Hvordan begynder historien? Sæt ring om svaret.', () => kort() + L.map((x, i) => D.K(X.col(X.row(X.num(i) + X.p(x[0], W - 70, 17, { lh: 22 }), 8, 'align-items:flex-start') + X.row(X.pick(Object.values(SL), x[1], { fs: 16, h: 32, pad: 10, gap: 8, calc: `start:${x[0]}` }), 8, 'padding-left:26px'), 4), W, 70, 'padding:7px 14px;')).join(''));
    h += X.sec('Hvilken historie vil du helst læse videre i? Skriv hvorfor.', () => D.apen('for eksempel: Den med nøglen, for jeg vil vide, hvad den passer til.', X.lines(2)));
  } else if (level === 2) {
    const [t, d] = S.KEDELIG[k];
    h += X.sec('Læs den kedelige begyndelse.', () => D.avsnitt([t], { fs: 19 }) + D.boks(`Det her sker om lidt: ${stor(d)}.`));
    h += X.sec('Skriv tre nye begyndelser til den samme historie.', () => kort() + ['Nogen taler', 'Der sker noget', 'Vi ser et sted'].map((s) => D.apen(EGNE, D.linje(s, { lw: 130 }) + X.lines(1, { h: 44 }))).join(''));
    h += X.sec('Hvilken af dem fanger bedst? Sæt ring om den, og skriv hvorfor.', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Læs idéen til en historie.', () => D.avsnitt([S.IDE[k]], { fs: 19 }));
    h += X.sec('Skriv en begyndelse, hvor nogen taler, eller hvor der sker noget.', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Skriv en anden begyndelse, hvor vi ser stedet. Sig ikke, hvad der er sket.', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Læs begge højt for en makker. Hvilken valgte din makker, og hvorfor?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Der er ikke én rigtig måde at begynde på. Spørg: Hvad får læseren lyst til at vide?');
  return h;
}
const stor = (s) => s[0].toUpperCase() + s.slice(1);
const SANS = ['se', 'høre', 'lugte', 'mærke'];
function miljoe({ level, v }, rng) {
  let h = '';
  const P0 = S.STED[(v - 1 + (level - 1) * 2) % 5];
  if (level === 1) {
    h += X.sec('Læs om stedet.', () => D.avsnitt([P0.a], { t: P0.t, fs: 18 }));
    h += X.sec('Hvilken sans bruger vi? Sæt ring om svaret.', () => D.gruppe(rng, X.unpat(rng, P0.d, (x) => x[1]), SANS, { calc: 'sans', fast: true }));
    h += X.sec('Tegn stedet.', () => X.draw('', 130));
  } else if (level === 2) {
    h += X.sec('Vælg et sted. Sæt ring om det.', () => D.K(X.multi(n(S.STEDER, 2, v, 4, 'st').map((t) => ({ text: t, right: false })), { fs: 17, h: 34, pad: 12, gap: 14, justify: 'flex-start', keyText: 'Eleven vælger selv.', calc: 'fri' }), W, 48, 'padding:7px 12px;'));
    h += X.sec('Luk øjnene, og vær på stedet. Skriv stikord.', () => X.grid(['Jeg ser', 'Jeg hører', 'Jeg lugter', 'Jeg mærker'].map((s) => D.plan(s, 2, H2, { k: 'Eleven skriver stikord.' })), 2, 8));
    h += X.sec('Skriv om stedet, så andre kan se det for sig. Brug tre sanser.', () => D.apen(EGNE, X.lines(4)));
  } else {
    h += X.sec('Læs beskrivelsen af stedet.', () => D.avsnitt([P0.a], { t: P0.t, fs: 17 }));
    h += X.sec('Skriv om det samme sted, så det bliver uhyggeligt. Skift ordene ud.', () => D.apen(EGNE, X.lines(5)));
    h += X.sec('Hvilke tre ord gør din tekst uhyggelig?', () => D.apen(EGNE, X.lines(1)));
    h += X.sec('Stedet i en historie kaldes også miljøet. Hvorfor er miljøet vigtigt i en spændende historie?', () => D.apen('for eksempel: Et mørkt sted gør læseren bange.', X.lines(2)));
  }
  X.note('Læs en beskrivelse højt, mens eleverne lukker øjnene. Hvad så de? Hvad hørte de? Miljøet er stedet og tiden, historien foregår i.');
  return h;
}
const PLAN = [['Hvem?', 'hvem'], ['Hvor?', 'hvor'], ['Problem', 'problem'], ['Vendepunkt', 'vende'], ['Slutning', 'slut']];
function plan({ level, v }, rng) {
  let h = ''; const t = S.SPAEND[(v - 1 + (level - 1) * 2) % 5];
  if (level === 1) {
    h += X.sec('Læs planen til en historie.', () => D.avsnitt(PLAN.map(([a, b]) => `${a.replace('?', '')}: ${t[b]}`), { t: t.t, gap: 2 }));
    h += X.sec('Hvilken del af historien hører sætningen til?', () => D.gruppe(rng, D.bland(rng, [[t.b.split('. ')[0] + '.', 0], [t.m.match(/[^.!]*[.!]«?/g).pop().trim(), 2], [t.sl || t.e.match(/^[^.!]*[.!]«?/)[0], 3]]).map((x) => [x[0], { 0: 0, 2: 1, 3: 2 }[x[1]]]), ['begyndelse', 'midte', 'slutning'], { calc: 'del', fast: true, h: 62 }));
    h += X.sec('Skriv begyndelsen på historien. Brug planen.', () => D.apen(`Eleven skriver selv, for eksempel: ${t.b.split('. ')[0]}.`, X.lines(4)));
  } else if (level === 2) {
    h += X.sec('Læs begyndelsen.', () => D.avsnitt([t.b], { t: t.t, fs: 18 }));
    h += X.sec('Lav planen for resten.', () => X.grid([['Problem', 1], ['Vendepunkt: noget ændrer sig', 1], ['Slutning', 1], ['Et ord, du vil bruge', 1]].map(([a, k]) => D.plan(a, k + 1, H2, { k: a === 'Et ord, du vil bruge' ? 'Eleven vælger selv.' : `for eksempel: ${a[0] === 'P' ? t.problem : a[0] === 'V' ? t.vende : t.slut}` })), 2, 8));
    h += X.sec('Skriv midten af historien.', () => D.apen(EGNE, X.lines(5)));
  } else {
    h += X.sec('Lav din egen plan. Skriv kun stikord. Du må gerne låne en idé.', () => D.boks(`${S.IDE[i5(v)]}  Eller: Noget er galt ${['i en tom skole', 'på en øde strand', 'i en gammel mølle', 'i et telt om natten', 'på en station'][i5(v)]}.`.replace(/ {2}/g, ' ')) + X.grid(PLAN.map(([a]) => D.plan(a, 1, H2, { k: 'Eleven skriver stikord.' })).concat([D.plan('Titel', 1, H2, { k: 'Eleven skriver stikord.' })]), 2, 8));
    h += X.sec('Skriv begyndelsen og problemet. Skriv resten på et andet papir.', () => D.apen(EGNE, X.lines(5)));
    h += X.sec('Hvad ændrede du fra planen til historien?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Vendepunktet er det sted, hvor noget ændrer sig, så problemet kan løses. En plan må gerne ændres undervejs.');
  return h;
}
function tidsord({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilket ord passer?', () => D.spm(rng, n(S.TIDORD, 1, v, 5, 't').map((x) => [x[0], x[1], x[2]]), { calc: 'tidord', fs: 16 }));
    h += X.sec('Skriv, hvad der sker. Begynd med »Pludselig«.', () => D.apen('for eksempel: Pludselig lød der et brag.', D.start('Pludselig', 1)));
  } else if (level === 2) {
    h += X.sec('Efter tidsordet kommer udsagnsordet. Skriv sætningen igen.', () => D.regel('Hun *hørte* en lyd. → Pludselig *hørte* hun en lyd.') + D.svar(n(S.OMVENDT.slice(1), 2, v, 6, 'o').map((x) => [`${x[0]}: ${x[1]}`, x[2]]), 1, { calc: 'omvendt' }));
    h += X.sec('Skriv to sætninger om en skattejagt. Begynd med »Først« og »Til sidst«.', () => D.apen(EGNE, D.start('Først', 0)) + D.apen(EGNE, D.start('Til sidst', 0)));
  } else {
    const t = S.SPAEND[i5(v)];
    h += X.sec('Læs afsnittene. Sæt dem i rækkefølge med tal.', () => D.orden(rng, [`En dag: ${t.b}`, `Lidt efter: ${t.m}`, `Til sidst: ${t.e}`].map((s) => s.replace(/^(En dag|Lidt efter|Til sidst): /, '')), { fs: 16, h: 80 }));
    h += X.sec('Hvad kunne der ske bagefter? Brug tre af ordene.', () => D.ordrad(['næste dag', 'pludselig', 'lidt senere', 'i det samme', 'til sidst'], { fs: 17 }) + D.apen(EGNE, X.lines(5)));
  }
  X.note('Skriv en liste over tidsord på væggen. Hvis alle sætninger begynder med »Og så«, kan listen hjælpe.');
  return h;
}
function afsnit({ level, v }, rng) {
  let h = ''; const t = S.AFSNIT[(v - 1 + (level - 1) * 2) % 5], A = t.a.map((x) => x.join(' '));
  if (level === 1) {
    h += X.sec('Læs teksten. Den har tre afsnit.', () => D.avsnitt(A, { t: t.t, num: true, fs: 17 }));
    h += X.sec('Hvilken overskrift passer til hvert afsnit? Skriv bogstavet.', () => D.koble(rng, t.o.map((o, i) => [`Afsnit ${i + 1}`, o]), { ekstra: ['Den bedste mad'] }));
    h += X.sec('Hvornår skal man lave et nyt afsnit?', () => D.apen('for eksempel: Når man skriver om noget nyt.', X.lines(3), 'nyt-afsnit'));
  } else if (level === 2) {
    const flad = t.a.flat(), s2 = t.a[0].length + 1, s3 = s2 + t.a[1].length;
    h += X.sec('Her mangler afsnittene. Læs, og find de to steder, hvor teksten handler om noget nyt.', () => D.avsnitt(flad.map((x) => x), { t: t.t, num: true, gap: 3, fs: 17 }));
    h += X.sec('Hvilke sætninger skal begynde et nyt afsnit? Skriv tallene.', () => card(X.row(X.t('Nyt afsnit ved sætning', 17) + X.ans(String(s2), { w: 46, h: 36, calc: `afsnit:${t.t}|1` }) + X.t('og sætning', 17) + X.ans(String(s3), { w: 46, h: 36, calc: `afsnit:${t.t}|2` }), 10), W, 50));
    h += X.sec('Skriv en overskrift til hvert afsnit.', () => D.apen(`for eksempel: ${t.o.join(' – ')}`, [1, 2, 3].map((i) => D.linje(`${i}. afsnit`, { lw: 90 })).join('')));
  } else {
    const emne = [['En dag på stranden', 'badet', 'maden på tæppet', 'turen hjem'], ['Mit yndlingsdyr', 'sådan ser det ud', 'det spiser det', 'derfor er det sejt'], ['Min vej til skole', 'da jeg gik ud ad døren', 'noget, jeg mødte', 'da jeg nåede frem'], ['Den dag, alt gik galt', 'om morgenen', 'i skolen', 'om aftenen'], ['En leg, jeg kan lide', 'det skal man bruge', 'sådan leger man', 'sådan vinder man']][i5(v)];
    h += X.sec('Læs planen. Hver linje er ét afsnit.', () => D.avsnitt([emne[1], emne[2], emne[3]].map(stor), { t: emne[0], num: true, gap: 2 }));
    h += X.sec('Skriv de to første afsnit. Begynd på en ny linje, når du skifter.', () => D.apen(EGNE, X.lines(4)) + '<div data-dk-box style="height:12px"></div>' + D.apen(EGNE, X.lines(4)));
    h += X.sec('Hvad handler hvert afsnit om? Skriv ét ord til hvert.', () => D.par([D.apen(EGNE, D.linje('1. afsnit', { lw: 80, w: H2 })), D.apen(EGNE, D.linje('2. afsnit', { lw: 80, w: H2 }))]));
  }
  X.note('Ét afsnit, ét emne. Man viser et nyt afsnit ved at begynde på en ny linje og eventuelt rykke lidt ind.');
  return h;
}
function slutning({ level, v }, rng) {
  let h = ''; const t = S.SPAEND[(v - 1 + (level - 1) * 2) % 5];
  if (level === 1) {
    h += X.sec('Læs historien. Slutningen mangler.', () => D.avsnitt([t.b, t.m], { t: t.t, fs: 17 }));
    h += X.sec('Hvilken slutning binder historien sammen?', () => D.spm(rng, [['', t.kort, [S.LOES[v % 3], S.LOES[(v + 1) % 3]]]], { under: true, calc: `slutning:${t.t}`, fs: 16 }));
    h += X.sec('Hvorfor passer de to andre ikke?', () => D.apen('for eksempel: De svarer ikke på det, man gerne vil vide.', X.lines(3)));
    h += X.sec('Tegn slutningen.', () => X.draw('', 110));
  } else if (level === 2) {
    h += X.sec('Læs historien. Hvad vil læseren gerne have svar på?', () => D.avsnitt([t.b, t.m], { t: t.t, fs: 17 }) + D.apen(`for eksempel: ${{ 'Lyset i kælderen': 'Hvem nynner bag døren?', 'Den forkerte kuffert': 'Hvem ejer kufferten?', 'Stormen på øen': 'Hvem kommer med lygten?', 'Den hemmelige tunnel': 'Kommer Futte ud?', 'Natten på museet': 'Hvem flytter skelettet?' }[t.t]}`, X.lines(1)));
    h += X.sec('Skriv din egen slutning. Den skal svare på spørgsmålet.', () => D.apen(`Eleven skriver selv. I historien: ${t.slut}`, X.lines(5)));
    h += X.sec('Tjek din slutning.', () => D.sjekk(['Problemet er løst', 'Personerne er med', 'Det var ikke en drøm']));
  } else {
    h += X.sec('Læs historien, som den ender nu.', () => D.avsnitt([t.b, t.m, t.e], { t: t.t, fs: 16 }));
    h += X.sec('Skriv en slutning, der overrasker mere. Den skal passe til begyndelsen.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec('Hvilken ting fra begyndelsen brugte du igen?', () => D.apen(EGNE, X.lines(1)));
    h += X.sec('Hvorfor er »Det var bare en drøm« en svag slutning?', () => D.apen('for eksempel: Så betyder det hele ikke noget.', X.lines(1)));
  }
  X.note('En god slutning svarer på det, læseren undrer sig over, og tager gerne en ting fra begyndelsen op igen.');
  return h;
}
function bedre({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = n(S.BEDRE, 1, v, 5, 'b');
    h += X.sec('Skift det ud, der står i »…«. Hvad er mere præcist?', () => D.spm(rng, L.map((x) => [`${x[0].replace(x[1], '_').replace('_', `»${x[1]}«`)}`, x[2], [x[3]]]), { calc: 'bedre', fs: 16 }));
    h += X.sec('Skriv sætningen om, så man kan se det for sig: »Dyret gik.«', () => D.apen('for eksempel: Den tykke bjørn luntede ind i skoven.', X.lines(2)));
  } else {
    const t = S.KLADDE[(v - 1 + (level - 2) * 2) % 5];
    h += X.sec('Læs den første kladde.', () => D.avsnitt([t.a], { t: t.t, fs: 18 }));
    if (level === 2) {
      h += X.sec('Slet: Hvilken sætning hører ikke til? Skriv den.', () => D.apen(t.x, X.lines(1), `slet:${t.t}`));
      h += X.sec(`Skriv til: ${t.m} Skriv en hel sætning.`, () => D.apen(EGNE, X.lines(1)));
      h += X.sec('Byt ud: »Så« står mange gange. Find tre andre ord.', () => D.apen('for eksempel: Bagefter, Pludselig, Lidt efter', X.lines(1)));
      h += X.sec('Skriv de tre første sætninger bedre.', () => D.apen(EGNE, X.lines(4)));
    } else {
      h += X.sec('Skriv til, slet, og byt ud. Skriv teksten bedre.', () => D.sjekk(['Slet det, der ikke hører til', 'Fortæl det, der mangler', 'Byt »så« ud']) + D.apen(`Eleven skriver selv. Slet: »${t.x}« Skriv til: ${t.m}`, X.lines(7)));
      h += X.sec('Hvilken ændring hjalp mest?', () => D.apen(EGNE, X.lines(1)));
    }
  }
  X.note('Tre farver hjælper: grøn for det, der skal til, rød for det, der skal væk, og blå for det, der skal byttes ud.');
  return h;
}
function respons({ level, v }, rng) {
  let h = ''; const t = S.RESPONS[(v - 1 + (level - 1) * 2) % 5];
  h += X.sec('Læs en elevs tekst.', () => D.avsnitt([t.a], { t: t.t, fs: 18 }));
  if (level === 1) {
    h += X.sec('Er kommentaren ros eller et ønske?', () => D.gruppe(rng, X.unpat(rng, t.k, (x) => x[1]), ['ros', 'ønske'], { calc: 'respons', h: 56, fast: true }));
    h += X.sec('Skriv en stjerne til eleven.', () => D.apen('for eksempel: Jeg kan godt lide, at …', D.start('Jeg kan godt lide, at', 1)));
  } else if (level === 2) {
    h += X.sec('Giv to stjerner. Fortæl, hvad der er godt, og hvor i teksten det står.', () => D.apen(EGNE, D.start('Jeg blev nysgerrig, da', 1)) + D.apen(EGNE, D.start('Jeg kunne se for mig, at', 1)));
    h += X.sec('Giv et ønske. Hvad vil du gerne vide mere om?', () => D.apen(`for eksempel: ${t.k.find((x) => x[1])[0]}`, D.start('Jeg fik lyst til at vide mere om', 1)));
    h += X.sec('Hvilken kommentar hjælper mest? Sæt ring om den.', () => D.spm(rng, [['', ['Fortæl, hvordan det lød.', 'Skriv, hvad du tænkte lige der.', 'Beskriv stedet lidt mere.'][v % 3], ['Den er god, og jeg kunne lide det hele.', 'Den er lidt kedelig, synes jeg.']]], { under: true, calc: 'hjaelper' }));
  } else {
    h += X.sec('Giv respons på tre ting.', () => [['Begyndelsen', 'for eksempel: Den fanger mig, fordi …'], ['Ordene', 'for eksempel: Jeg kan mærke det, når du skriver …'], ['Slutningen', `for eksempel: ${t.k.filter((x) => x[1]).pop()[0]}`]].map(([a, b]) => D.apen(b, D.linje(a, { lw: 105 }) + X.lines(1, { h: 44 }))).join(''));
    h += X.sec('Tænk på en tekst, du selv har skrevet. Hvilket ønske fik du, eller hvilket ønske har du selv til den?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('To stjerner og et ønske: To ting er gode, og én ting kan blive bedre. Peg på et bestemt sted i teksten hver gang.');
  return h;
}

/* ---------------------------------------------------------------- marks */
function sluttegn({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilket tegn mangler? Sæt ring om det.', () => D.regel('*.*  noget, man fortæller      *?*  et spørgsmål      *!*  et råb') + D.rad(rng, lige(rng, S.SLUTTEGN, (x) => x[1], 1, v, { '.': 3, '?': 3, '!': 2 }, 't').map((x) => [x[0], x[1], ['.', '?', '!'].filter((c) => c !== x[1])]), { calc: 'tegn', fs: 20 }));
    h += X.sec('Skriv et spørgsmål til en i klassen.', () => D.apen('for eksempel: Hvad kan du bedst lide at lave?', X.lines(1)));
  } else {
    const t = S.UDENTEGN[(v - 1 + (level - 2) * 2) % 5], nu = t.a.replace(/[.?]/g, ''), sm = t.a.split(/(?<=[.?]) /).map((s, i) => { const u = s.replace(/[.?]$/, ''); return i ? u[0].toLowerCase() + u.slice(1) : u; }).join(' ').replace(/(^| )farfar siger/, '$1farfar siger');
    const p = (t.a.match(/\./g) || []).length, q = (t.a.match(/\?/g) || []).length;
    if (level === 2) {
      h += X.sec(`Her mangler ${p} punktummer og ${q === 1 ? 'ét spørgsmålstegn' : `${q} spørgsmålstegn`}. Sæt tegnene i teksten.`, () => D.avsnitt([nu], { t: t.t, fs: 20 }));
      h += X.sec('Hvordan kunne du se, hvor sætningen slutter?', () => D.apen('Der står et stort bogstav, hvor den næste begynder.', X.lines(1), 'hvor-slut'));
      h += X.sec(q === 1 ? 'Skriv spørgsmålet fra teksten.' : 'Skriv spørgsmålene fra teksten.', () => D.apen(t.a.match(/[^.?]*\?/g).map((s) => s.trim()).join(' '), X.lines(q), `spoerg:${t.t}`));
      h += X.sec(q === 1 ? 'Skriv et svar på det med en hel sætning.' : 'Skriv svar på et af dem med en hel sætning.', () => D.apen(EGNE, X.lines(2)));
    } else {
      h += X.sec('Her mangler både tegn og store bogstaver. Skriv teksten rigtigt.', () => D.avsnitt([sm], { t: t.t, fs: 18 }) + D.apen(t.a, X.lines(6), `ret:${t.t}`));
      h += X.sec('Skriv tre sætninger til. En af dem skal ende med udråbstegn.', () => D.apen(EGNE, X.lines(4)));
    }
    if (q === 0) throw new Error('no question');
  }
  X.note('Læs teksten højt, og lyt efter pausen. Sætningen slutter dér, hvor stemmen falder. Ved et spørgsmål kommer svaret bagefter.');
  return h;
}
function stortB({ level, v }, rng) {
  let h = ''; const c = (w) => w[0].toUpperCase() + w.slice(1), bok = () => D.regel('*Stort*: navne på personer, byer og lande      *Lille*: dage, måneder, årstider, højtider og sprog');
  if (level === 1) {
    h += X.sec('Stort eller lille bogstav? Sæt ring om det rigtige.', () => bok() + D.rad(rng, lige(rng, S.STORTB, (x) => x[1], 1, v, { 0: 4, 1: 4 }, 's').map((x) => [x[2], x[1] ? c(x[0]) : x[0], [x[1] ? x[0] : c(x[0])]]), { calc: 'stort' }));
    h += X.sec('Skriv i dag: dagen, måneden og byen.', () => D.apen('for eksempel: onsdag, maj, Odense', X.lines(1)));
  } else if (level === 2) {
    const b = lige(rng, S.STORTB, (x) => x[1], 1, v, { 0: 4, 1: 4 }, 's');
    h += X.sec('Skriv ordet med stort eller lille begyndelsesbogstav.', () => bok() + D.skrivrad(X.unpat(rng, [...n(S.STORTB.filter((x) => !b.includes(x) && x[1]), 2, v, 3, 'a'), ...n(S.STORTB.filter((x) => !b.includes(x) && !x[1]), 2, v, 3, 'b')], (x) => x[1]).map((x) => [x[2].replace('____', `(${x[0].toUpperCase()})`), x[1] ? c(x[0]) : x[0]]), { lw: 170, calc: 'stort' }));
    h += X.sec('»I« eller »i«? Sæt ring om det rigtige.', () => D.regel('*I* = dig og de andre      *i* = inde i, om tid') + D.rad(rng, ((q) => (v % 2 ? q : q.reverse()))([['Skal ____ med ud?', 'I', ['i']], ['Katten sover ____ en kurv.', 'i', ['I']]].map((x, k) => [[['Skal ____ med ud?', 'Hvad laver ____ to?', 'Kan ____ høre mig?'], ['Katten sover ____ en kurv.', 'Vi bor ____ et højhus.', 'Der er sand ____ min sko.']][k][v % 3], x[1], x[2]])), { calc: 'Ii' }));
  } else {
    const t = S.STORTF[i5(v)];
    h += X.sec(`Der er ${antal(t.a)} ord med forkert begyndelsesbogstav. Find dem.`, () => D.fejltekst(t.a, { t: t.t }));
    h += X.sec('Skriv ordene rigtigt.', () => D.fejllinjer(t.a, { cols: 4 }));
    h += X.sec('Skriv to måneder og to byer med det rigtige begyndelsesbogstav.', () => D.apen('for eksempel: april, oktober, Ribe, Esbjerg', X.lines(1)));
    h += X.sec('Skriv en besked til to venner. Brug »I«, en ugedag og navnet på en by.', () => D.apen('for eksempel: Kan I komme på lørdag? Vi tager til Ribe.', X.lines(3)));
  }
  X.note('På dansk skrives mandag, maj, jul og dansk med lille. På engelsk er det omvendt, så det kan snyde. »I« skrives med stort, når det betyder »jer«.');
  return h;
}
const rems = (x, og = true) => `${x[0]} ${x[1].length > 1 ? `${x[1].slice(0, -1).join(', ')} ${x[2]} ${x[1][x[1].length - 1]}` : x[1][0]}${x[3]}`;
const udenK = (x) => `${x[0]} ${x[1].slice(0, -1).join(' ')} ${x[2]} ${x[1][x[1].length - 1]}${x[3]}`;
function remse({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Vi køber ærter*,* løg *og* kål.      Der er komma mellem tingene, men *ikke* foran det sidste og eller eller.'.replace('og eller eller', '»og« eller »eller«'));
  if (level === 1) {
    h += X.sec('Hvor mange kommaer mangler der? Skriv tallet, og sæt dem.', () => bok() + X.grid(lige(rng, S.REMSE, (x) => (x[1].length === 2 ? 0 : x[1].length === 3 ? 1 : 2), 1, v, { 0: 1, 1: 2, 2: 2 }, 'r').map((x, i) => card(X.row(X.num(i) + X.p(udenK(x), W - 120, 19, { lh: 25 }) + X.ans(String(x[1].length - 2), { w: 44, h: 36, calc: `komma:${udenK(x)}` }), 10, 'width:100%;justify-content:space-between'), W, 60)), 1, 7));
    h += X.sec('Skriv, hvad der ligger i din taske. Skriv mindst tre ting.', () => D.apen('for eksempel: I min taske ligger der bøger, penalhus og en æske.', X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Skriv sætningen med komma, og eller eller.'.replace('og eller eller', '»og« eller »eller«'), () => bok() + D.svar(n(uden1(S.REMSE, (x) => (x[1].length === 2 ? 0 : x[1].length === 3 ? 1 : 2), v, { 0: 1, 1: 2, 2: 2 }, 'r').filter((x) => x[1].length > 2), 2, v, 5, 'r').map((x) => [`${x[0]} … ${x[1].join(' – ')} (${x[2]})`, rems(x)]), 1, { calc: 'remse' }));
    h += X.sec('Skriv tre dyr, du har set. Brug komma og »og«.', () => D.apen('for eksempel: Jeg har set en ræv, et rådyr og en frø.', X.lines(3)));
  } else {
    const L = [['Far køber løg, og kål.', 'Far køber løg og kål.'], ['Der er røde gule og blå balloner.', 'Der er røde, gule og blå balloner.'], ['Vi synger, danser, og klapper.', 'Vi synger, danser og klapper.'], ['Kan du lide salt sukker eller citron?', 'Kan du lide salt, sukker eller citron?'], ['Hun så en ko to grise og ti høns.', 'Hun så en ko, to grise og ti høns.'], ['Skal vi gå, eller løbe?', 'Skal vi gå eller løbe?'], ['Han har sand i sko strømper og hår.', 'Han har sand i sko, strømper og hår.'], ['Bamsen er lille, brun, og blød.', 'Bamsen er lille, brun og blød.'], ['I skuffen er der tape snor og lim.', 'I skuffen er der tape, snor og lim.'], ['Du kan tage bussen, eller cyklen.', 'Du kan tage bussen eller cyklen.']];
    h += X.sec('Et komma mangler eller står forkert. Skriv sætningen rigtigt.', () => D.svar(n(L, 3, v, 4, 'f'), 1, { calc: 'kommafejl' }));
    h += X.sec('Lav en opskrift på en skør suppe. Skriv én sætning med mindst fire ting.', () => D.apen('for eksempel: I suppen er der sko, blade, is og knapper.', X.lines(3)));
    h += X.sec('Læs din sætning højt. Hvor holder du en lille pause?', () => D.apen('for eksempel: Der, hvor der er komma.', X.lines(1)));
  }
  X.note('Komma i en remse står i stedet for »og«. Er der kun to ting, er der slet intet komma.');
  return h;
}
const ordene = (s) => s.replace(/[.?!]$/, '').split(' ');
/** a sentence whose words are choices: the child rings one of them */
const ordvalg = (i, s, right, calc) => { const w = ordene(s); return D.K(X.row(X.num(i) + X.pick(w, w.indexOf(right), { fs: 18, h: 36, pad: 8, gap: 5, calc: `${calc}:${s}` }), 10), W, 48, 'padding:4px 12px;'); };
function udsagnsled({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvad gør nogen? Sæt bolle om udsagnsleddet.', () => D.regel('Prøv at flytte sætningen i tid: Katten *drikker*. → Katten *drak*. Moster *skrev* et brev. → Moster *skriver* et brev. Det ord, der skifter, er udsagnsleddet.') + n(S.LED.slice(1), 1, v, 6, 'l').map((x, i) => ordvalg(i, x.s, x.u, 'bolle')).join(''));
    h += X.sec('Skriv en sætning, og sæt bolle om udsagnsleddet.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const b = n(S.LED.slice(1), 1, v, 6, 'l'), L = n(S.LED.slice(1).filter((x) => !b.includes(x)), 2, v, 6, 'm');
    h += X.sec('Find udsagnsleddet, og skriv det.', () => D.skrivrad(L.map((x) => [x.s, x.u]), { lw: 170, calc: 'bolle' }));
    h += X.sec('Skift udsagnsleddet ud med et andet, så sætningen betyder noget nyt.', () => D.svar([[L[0].s, 'Eleven vælger et andet udsagnsord.']], 1, { calc: 'fri' }));
  } else {
    h += X.sec('Her er der to ord i udsagnsleddet: et hjælpeord og et hovedord. Skriv dem begge.', () => D.regel('Vi *skal spise*.      Hun *har* ikke *sovet*.') + D.tabell(['sætning', 'hjælpeord', 'hovedord'], n(S.LEDH, 3, v, 5, 'h').map((x) => [x.s, { k: x.h[0], c: `hjaelp:${x.s}` }, { k: x.h[1], c: `hoved:${x.s}` }]), [2.4, 1, 1], { fs: 17 }));
    h += X.sec('Skriv sætningerne med et hjælpeord: kan, skal, vil eller har.', () => D.svar(n([['Mor læser avisen.', 'for eksempel: Mor vil læse avisen.'], ['Vi bygger en hule.', 'for eksempel: Vi skal bygge en hule.'], ['Noah spiser en pære.', 'for eksempel: Noah har spist en pære.'], ['Katten fanger en mus.', 'for eksempel: Katten kan fange en mus.'], ['Jeg synger i kor.', 'for eksempel: Jeg vil synge i kor.'], ['Børnene finder skatten.', 'for eksempel: Børnene har fundet skatten.']], 3, v, 2, 's'), 1, { calc: 'fri' }));
    h += X.sec('Hvordan finder du udsagnsleddet i en sætning?', () => D.apen('for eksempel: Jeg flytter sætningen til en anden tid. Det ord, der skifter, er udsagnsleddet.', X.lines(1)));
  }
  X.note('I skolen sætter vi en bolle om udsagnsleddet. Prøv med tiden: Flyt sætningen fra nu til i går eller fra i går til nu. Det ord, der skifter, er udsagnsleddet.');
  return h;
}
function grundled({ level, v }, rng) {
  let h = ''; const spoerg = (x) => `Hvem eller hvad ${x.u}?`;
  if (level === 1) {
    const L = n(S.LED.slice(1), 1, v, 5, 'g');
    h += X.sec('Spørg med hvem eller hvad. Sæt ring om grundleddet.', () => D.regel('Hunden gnaver i en pind. Hvem eller hvad gnaver? → *hunden*') + D.spm(rng, L.map((x) => { const rest = x.s.replace(/[.]$/, '').split(new RegExp(`${x.g}|${x.u}`)).map((w) => w.trim()).filter(Boolean); return [`${x.s} ${spoerg(x)}`, x.g[0].toLowerCase() === x.g[0] || /^(Ida|Farfar|Noah|Zara|Alma)$/.test(x.g) ? x.g : x.g[0].toLowerCase() + x.g.slice(1), [...rest.map((w) => w[0].toLowerCase() + w.slice(1)), x.u].slice(0, 2)]; }), { calc: 'kryds' }));
    h += X.sec('Skriv en sætning, hvor »min hund« er grundled.', () => D.apen('for eksempel: Min hund sover.', X.lines(1)));
  } else if (level === 2) {
    const b = n(S.LED.slice(1), 1, v, 5, 'g'), L = n(S.LED.slice(1).filter((x) => !b.includes(x) && x.g !== 'to duer'), 2, v, 6, 'k');
    h += X.sec('Spørg »hvem« eller »hvad«. Skriv hele grundleddet.', () => D.regel('To duer sidder på taget. Hvem eller hvad sidder? → *To duer*') + D.skrivrad(L.map((x) => [x.s, x.g]), { lw: 200, calc: 'kryds' }));
    h += X.sec('Giv sætningen et andet grundled: »Hunden gnaver i en pind.«', () => D.apen('for eksempel: En bæver gnaver i en pind.', X.lines(1)));
  } else {
    h += X.sec('Find grundled og hele udsagnsleddet. Skriv dem.', () => D.tabell(['sætning', 'kryds: grundled', 'bolle: udsagnsled'], n(S.LEDH, 3, v, 5, 'a').map((x) => [x.s, { k: x.g, c: `kryds:${x.s}` }, { k: x.h.join(' '), c: `bolle:${x.s}` }]), [2, 1.2, 1.2], { fs: 17 }));
    h += X.sec('Begynd med tidsordet, og skriv sætningen igen. Hvor står grundleddet nu?', () => D.svar(n([['Vi spiser kage. (I dag)', 'I dag spiser vi kage.'], ['Aya vandt løbet. (I går)', 'I går vandt Aya løbet.'], ['Bussen kommer. (Nu)', 'Nu kommer bussen.'], ['Min mor læser højt. (Om aftenen)', 'Om aftenen læser min mor højt.'], ['De to katte slås. (Hver nat)', 'Hver nat slås de to katte.'], ['Jeg rejser til Fyn. (På lørdag)', 'På lørdag rejser jeg til Fyn.']], 3, v, 3, 'b'), 1, { calc: 'vend' }));
    h += X.sec('Skriv, hvad der skete med grundled og udsagnsled.', () => D.apen('Nu står udsagnsleddet før grundleddet.', X.lines(1), 'vendt'));
  }
  X.note('I skolen sætter vi et kryds under grundleddet. Sæt først bolle om udsagnsleddet, og spørg så: Hvem eller hvad gør det?');
  return h;
}
function bindMen({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilket ord binder sætningerne sammen?', () => D.regel('*men*: noget andet, end man tror      *for*: grunden      *så*: det, der sker bagefter') + D.spm(rng, lige(rng, S.BIND, (x) => x[1], 1, v, { men: 2, for: 2, så: 2 }, 'b').map((x) => [`${x[0]}, ____ ${x[2]}`, x[1], ['men', 'for', 'så'].filter((w) => w !== x[1])]), { calc: 'bind' }));
    h += X.sec('Hvor står kommaet? Skriv det.', () => D.apen('Lige foran men, for og så.', X.lines(1), 'komma-hvor'));
  } else if (level === 2) {
    const b = Object.entries({ men: 2, for: 2, så: 2 }).flatMap(([w, k]) => n(S.BIND.filter((x) => x[1] === w), 1, v, k, 'b' + w));
    h += X.sec('Skriv de to sætninger som én. Husk komma foran men, for eller så.', () => D.svar(X.unpat(rng, S.BIND.filter((x) => !b.includes(x)), (x) => x[1]).slice(0, 6).map((x) => [`${x[0]}. ${stor(x[2])} (${x[1]})`, `${x[0]}, ${x[1]} ${x[2]}`]), 1, { calc: 'saml' }));
    h += X.sec('Skriv en sætning med »men« og en med »for«.', () => D.apen('for eksempel: Jeg er træt, men jeg vil ikke i seng.', X.lines(2)));
  } else {
    const t = S.BINDF[i5(v)], ret = (s) => s.replace(/ (men|for|så) /, ', $1 ');
    h += X.sec('Der mangler tre kommaer. Hvilke sætninger mangler et? Skriv tallene.', () => D.avsnitt(t.a, { t: t.t, num: true, gap: 3, fs: 17 }) + card(X.row(X.t('Sætning', 17) + t.r.map((k) => X.ans(String(k + 1), { w: 44, h: 36, calc: `mangler:${t.t}|${k}` })).join(''), 12), W, 48));
    h += X.sec('Skriv de tre sætninger med komma.', () => D.apen(t.r.map((k) => ret(t.a[k])).join(' '), X.lines(5), `kommatekst:${t.t}`));
    h += X.sec('Skriv din egen sætning med »for« eller »så«.', () => D.apen('for eksempel: Jeg løber, for jeg er sent på den.', X.lines(1)));
  }
  X.note('Mellem to hele sætninger sættes der altid komma foran men, for og så. Kommaet foran en ledsætning (startkomma) kan man vælge til eller fra; på vores ark er det sat.');
  return h;
}
const sig = (x) => `»${x[1]}${x[2] === '.' ? ',' : x[2]}« ${x[3]} ${navn(x)}.`;
const navn = (x) => (/^(Farmor|Læreren|Bageren|Moster|Buschaufføren)$/.test(x[0]) ? x[0].toLowerCase() : x[0]);
function replikker({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvor skal anførselstegnene stå? Sæt ring om den rigtige.', () => D.regel('Det, personen siger, står mellem *»* og *«*.') + D.spm(rng, n(S.REPLIK, 1, v, 4, 'r').map((x) => { const t = `${x[1]}${x[2] === '.' ? ',' : x[2]}`; return ['', sig(x), [`${t} »${x[3]} ${navn(x)}.«`]]; }), { under: true, calc: 'citat', fs: 17 }));
    h += X.sec('En dreng taler til sin hund. Skriv replikken med anførselstegn.', () => D.apen('for eksempel: »Kom her!« sagde drengen.', X.lines(1)));
  } else if (level === 2) {
    const b = n(S.REPLIK, 1, v, 4, 'r'), L = n(S.REPLIK.slice(1).filter((x) => !b.includes(x)), 2, v, 6, 'r');
    h += X.sec('Skriv, hvad personen siger. Brug anførselstegn og ordet i parentes.', () => D.regel('Ida: Kom herover! (råbte) → »Kom herover!« råbte Ida.') + D.svar(L.map((x) => [`${x[0]}: ${x[1]}${x[2]} (${x[3]})`, sig(x)]), 1, { calc: 'replik' }));
    h += X.sec('Man kan også bruge en streg: – Kom! råbte Ida. Skriv den første replik med streg.', () => { const x = L[0]; return D.apen(`– ${x[1]}${x[2] === '.' ? ',' : x[2]} ${x[3]} ${navn(x)}.`, X.lines(1), 'streg'); });
  } else {
    const [t, r] = S.SCENE[i5(v)];
    h += X.sec('Læs. Her er der ingen replikker.', () => D.avsnitt([t], { fs: 18 }));
    h += X.sec('Skriv scenen med tre replikker. Begynd på en ny linje, hver gang en ny taler.', () => D.apen(`for eksempel: ${r.join(' ')}`, X.lines(6), 'scene'));
    h += X.sec('Skift »sagde« ud. Skriv tre andre ord for at sige noget.', () => D.apen('for eksempel: hviskede, råbte, svarede', X.lines(1)));
    h += X.sec('Hvad gør replikkerne ved scenen?', () => D.apen('for eksempel: Man hører personerne, og det går hurtigere.', X.lines(1)));
  }
  X.note('Spørgsmålstegn, udråbstegn og komma står inden for anførselstegnet: »Kom nu,« sagde hun. »Er du der?« spurgte han. En ny taler får en ny linje.');
  return h;
}
function bindeord({ level, v }, rng) {
  let h = '';
  const lig = (l, o) => lige(rng, S.BINDE4, (x) => x[1].toLowerCase(), l, v, o, 'b');
  if (level === 1) {
    h += X.sec('Hvilket ord passer?', () => D.regel('*fordi*: nu kommer grunden      *derfor*: nu kommer det, der skete      *men*: noget modsat') + D.spm(rng, lig(1, { fordi: 2, derfor: 2, men: 1 }).map((x) => [x[0], x[1], x[2]]), { calc: 'binde4' }));
    h += X.sec('Skriv sætningen færdig.', () => D.apen(EGNE, D.start('Jeg er glad, fordi', 0)));
  } else if (level === 2) {
    h += X.sec('Skriv de to sætninger sammen med »fordi«.', () => D.svar(n(S.FORDI, 2, v, 5, 'f').slice(0, 2).map((x) => [`${stor(x[1])}. ${x[0]}.`, `${x[0]}, fordi ${x[1]}.`]), 1, { calc: 'fordi' }));
    h += X.sec('Skriv den anden sætning med »derfor«. Udsagnsordet kommer lige efter.', () => D.regel('Det regnede. *Derfor blev* vi inde.') + D.svar(n(S.FORDI, 2, v, 5, 'f').slice(2).map((x) => [`${stor(x[1])}. ${x[0]}.`, `Derfor ${x[2]}.`]), 1, { calc: 'derfor' }));
    h += X.sec('Skriv en sætning med »men«.', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Skriv det samme på to måder: først med »fordi«, så med »derfor«.', () => D.svar(n(S.FORDI, 3, v, 3, 'f').slice(0, 2).map((x) => [`Grund: ${x[1]}. Det skete: ${x[0].replace(/^(Vi|Jeg|Katten|Blomsterne|Holdet|Hunden)/, (m) => m.toLowerCase())}.`, `${x[0]}, fordi ${x[1]}. ${stor(x[1])}. Derfor ${x[2]}.`]), 2, { calc: 'begge' }));
    h += X.sec('I den ene sætning står ordene i en forkert rækkefølge. Skriv den rigtigt.', () => { const x = n(S.FORDI, 3, v, 3, 'f')[2]; return D.fejltekst(`${stor(x[1])}. [Derfor ${x[0][0].toLowerCase() + x[0].slice(1)}|Derfor ${x[2]}].`.replace(/Derfor (alma|noah|zara)/, (m, a) => `Derfor ${stor(a)}`)) + D.apen(`Derfor ${x[2]}.`, X.lines(1), 'ordstilling'); });
    h += X.sec('Skriv en lille tekst om en dag, der gik galt. Brug fordi, derfor og men.', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('»Fordi« peger på grunden. »Derfor« peger på det, der kom ud af det, og så skifter ordene plads: Derfor gik vi hjem.');
  return h;
}
const PAGES = {
  'G3-744': { fn: indledning, mode: 'indledning', short: 'en god indledning', aim: 'Eleven kender tre måder at begynde en historie på og skriver sine egne: en replik, en handling og et sted.', hint: 'Læs den første side af tre bøger fra biblioteket, og lad klassen stemme om den bedste begyndelse.' },
  'G3-745': { fn: miljoe, mode: 'miljoe', short: 'beskriv med sanserne', aim: 'Eleven beskriver et sted med det, man ser, hører, lugter og mærker, og kender ordet miljø.', hint: 'Gå ud i skolegården i to minutter. Hver elev skriver én lyd, én lugt og én ting, de kan mærke.' },
  'G3-748': { fn: plan, mode: 'plan-historie', short: 'fra plan til historie', aim: 'Eleven planlægger en historie med hvem, hvor, problem, vendepunkt og slutning og skriver efter planen.', hint: 'Lad eleverne fortælle historien for en makker ud fra planen, før de skriver.' },
  'G3-746': { fn: tidsord, mode: 'tidsord', short: 'ord for tiden', aim: 'Eleven driver historien frem med ord for tiden og sætter udsagnsordet lige efter dem.', hint: 'Fortæl en kædehistorie: Hver elev trækker et tidsord og siger den næste sætning.' },
  'G3-004': { fn: afsnit, mode: 'afsnit', short: 'del teksten i afsnit', aim: 'Eleven deler en tekst i afsnit og giver hvert afsnit ét emne.', hint: 'Klip en tekst i sætninger, og lad makkerpar samle den i tre afsnit.' },
  'G3-837': { fn: slutning, mode: 'slutning', short: 'en slutning, der passer', aim: 'Eleven skriver en slutning, der løser problemet og binder historien sammen.', hint: 'Læs en billedbog højt, og stop før den sidste side. Hvad mangler vi at få at vide?' },
  'G3-749': { fn: bedre, mode: 'goer-bedre', short: 'gør teksten bedre', aim: 'Eleven retter en kladde ved at skrive til, slette og bytte ord ud.', hint: 'Vis en af dine egne kladder på tavlen, og ret den sammen med klassen.' },
  'G3-750': { fn: respons, mode: 'respons', short: 'to stjerner og et ønske', aim: 'Eleven giver respons på en tekst: to ting, der er gode, og én ting, der kan blive bedre.', hint: 'Lad eleverne sætte små sedler ved det sted i teksten, de skriver om.' },
  'G3-767': { fn: sluttegn, mode: 'sluttegn', short: 'punktum, spørgsmålstegn og udråbstegn', aim: 'Eleven sætter punktum, spørgsmålstegn og udråbstegn og bruger stort bogstav efter dem.', hint: 'Lad eleverne vise tegnene med kroppen, mens du læser en tekst højt.' },
  'G3-769': { fn: stortB, mode: 'stort-lille', short: 'stort eller lille bogstav', aim: 'Eleven skriver navne med stort og ugedage, måneder og sprog med lille og kender forskel på I og i.', hint: 'Lad eleverne lede efter store bogstaver på en side i en avis og forklare hvert af dem.' },
  'G3-768': { fn: remse, mode: 'komma-remse', short: 'komma i en remse', aim: 'Eleven sætter komma, når noget remses op, men ikke foran det sidste »og« eller »eller«.', hint: 'Leg »Jeg pakker min kuffert«, og lad en elev være komma, der klapper.' },
  'G3-660': { fn: udsagnsled, mode: 'udsagnsled', short: 'find udsagnsleddet', aim: 'Eleven finder udsagnsleddet i en sætning ved at flytte den til en anden tid.', hint: 'Skriv en sætning på store kort, og lad en elev holde bollen over det rigtige ord.' },
  'G3-661': { fn: grundled, mode: 'grundled', short: 'find grundleddet', aim: 'Eleven finder grundleddet ved at spørge »hvem« eller »hvad« sammen med udsagnsleddet.', hint: 'Byt grundleddet ud med et sjovt dyr, og læs sætningen igen.' },
  'G3-156': { fn: bindMen, mode: 'komma-men', short: 'komma foran men, for og så', aim: 'Eleven binder to sætninger sammen med men, for eller så og sætter komma foran.', hint: 'Skriv halve sætninger på strimler, og lad makkerpar finde dem, der passer sammen.' },
  'G3-747': { fn: replikker, mode: 'replikker', short: 'når personerne taler', aim: 'Eleven skriver replikker med anførselstegn og ny linje, når en ny taler.', hint: 'Lad to elever spille en lille samtale. Klassen skriver replikkerne bagefter.' },
  'G3-971': { fn: bindeord, mode: 'fordi-derfor', short: 'fordi, men og derfor', aim: 'Eleven binder sætninger sammen med fordi, men og derfor og sætter ordene i den rigtige rækkefølge.', hint: 'Sig en grund højt. Klassen svarer i kor med en sætning, der begynder med »Derfor«.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
