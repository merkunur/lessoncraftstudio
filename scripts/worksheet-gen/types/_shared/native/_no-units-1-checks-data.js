/**
 * _no-units-1-checks-data.js: the cards of the kartlegginger norsk 1. trinn (Daily Teaching System, batch no-units-1, 2026-12-22).
 * The worksheets of these units are whole-page tasks, so each type gives the unit check cards of its own: one task a card, one
 * right answer, wrong answers that are mistakes six-year-olds make. Written for these checks; nothing here stands on a worksheet.
 *
 *   add(type, tag, n, items)   tag: the lesson of the card (lists/no.json onlyHtmlLesson: data-nu)
 *                              n: the steg of the letter order (scripts/readers/scope.no.js) a child must know to read it alone;
 *                                 0 = the child reads nothing but single letters
 *     kind   the kind of task: a form takes one of each kind (kindOnly nk, mixKinds)
 *     pic    the picture the card is about       tag    a letter to look at         ord    a printed word
 *     setn   [before, after] a sentence with an open place for a word;   hull  [before, after] a word with an open place for letters
 *     tekst  the lines of a short text           head   its heading                 q      a question the child reads
 *     ruter  sounds or syllables in boxes, to put together                          rad    pictures side by side
 *     sporre [question, answer]: the question word is missing                       rekke  letters in a row, _ = open
 *     pics   picture words, the right one first  opts   words, the right one first;  fast  a fixed order of the options
 *     write  the answer the child writes         boxes  the number of letter boxes;  says  what the teacher reads aloud
 */
'use strict';
const D = [];
const add = (type, tag, n, list) => { for (const it of list) D.push({ type, les: tag, n, ...it }); };
const w = (s) => s.split(' ');
const kinds = (kind, l) => l.map((x) => ({ kind, ...x }));

/* ================================================= bokstavene s, o, l, i, e, r, m (steg 2) */
const lytt = (tag, list) => list.map((l) => ({ tag, kind: tag, pics: w(l) }));
add('G1-710', 's-l', 0, [
  ...lytt('s', ['sol ball rev', 'sofa kake hus', 'saks fot tre', 'sokk bil hest', 'seng mus båt', 'sau hane bok', 'sommerfugl løve ape', 'sykkel potet gris']),
  ...lytt('l', ['lim tre hus', 'lampe kake fot', 'løve buss sol', 'lama hest båt', 'lue ball kam', 'løk katt egg', 'lam rev gris', 'linjal tomat hatt'])]);
/* the check of the start of the year: no letter is taught yet, so the teacher says the sound and no letter stands on the card */
for (const [k, l] of [['s', ['sag kake tre', 'sebra hest bok', 'sopp løve katt', 'salat gris fot']], ['l', ['lege sau ball', 'larve tog hus', 'linjal ape penn', 'lama kniv rose']]]) add('G1-710', 'lytt', 0, l.map((x) => ({ says: `«${k.repeat(3)}»`, kind: k, pics: w(x) })));
const forst = (s) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, kind: ok, opts: [ok, ...no], groot: 1 }; });
add('K-328', 'lyd', 0, forst('mus:m,s,l måne:m,r,s melk:m,l,e rev:r,l,m ring:r,m,s robot:r,o,l esel:e,s,i eple:e,i,m egg:e,i,r elefant:e,l,o'));
const trekk = (s) => s.split(', ').map((l) => { const [b, ...p] = w(l); return { ruter: b.split('-'), kind: 'trekk', pics: p }; });
add('K-732', 'trekk', 2, trekk('s-o-l sol ris lim, r-i-s ris lim sol, l-i-m lim sol ris, s-e-l sel esel rose, r-o-s-e rose sel esel, e-s-e-l esel sel rose'));
add('K-732', 'trekk', 2, 'm-e-l mel mer sel, l-e-s-e lese leser lime, m-i-l mil lim sil, r-o ro mor er, m-o-s-e mose rose mor, l-e-s-e-r leser lese ler'.split(', ').map((l) => { const [b, ...p] = w(l); return { ruter: b.split('-'), kind: 'ord', opts: p }; }));
const velg = (s) => s.split(', ').map((l) => { const p = w(l); return { pic: p[0], kind: /[aeiouyæøå].*[aeiouyæøå]/.test(p[0]) ? 'to' : 'en', opts: p }; });
add('G1-713', 'les', 2, 'ser sel er, mil lim sil, lese leser esel, mel mer sel, ro mor lo, rir ris sier, mose rose lese, roser rose mose, mor ro mer, sol lo sil, esel lese leser, rose mose ros'.split(', ').map((l) => { const p = w(l); return { says: `«${p[0]}»`, kind: /[aeiouyæøå].*[aeiouyæøå]/.test(p[0]) ? 'to' : 'en', opts: p }; }));

/* ================================================= bokstavene a, t, n, å, v, b, u, f, k (steg 5) */
/* (the place of the right letter is set here: a form of three cards has it in three places) */
add('G1-714', 'a-t-n', 0, forst('tre:t,r,n tog:t,r,l telt:t,l,n tann:t,n,s nese:n,m,s nøkkel:n,m,t ananas:a,e,n ape:a,e,m arm:a,r,e tiger:t,n,r tomat:t,m,a appelsin:a,e,n and:a,n,e').map((x, i) => { const [ok, a, b] = x.opts, at = [0, 2, 1, 0, 1, 2, 2, 0, 1, 2, 1, 1, 0][i]; return { ...x, fast: at === 0 ? [ok, a, b] : at === 1 ? [a, ok, b] : [a, b, ok] }; }));
const to = (s) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, opts: [ok, ...no], kind: /[lr]$/.test(ok) ? 'lr' : 'annet', groot: 1 }; });
/* only pairs to choose from: stol does begin with s too */
add('G1-715', 'to', 0, to('tre:tr,st,kr krone:kr,tr,br brev:br,bl,kr fly:fl,kl,bl frosk:fr,fl,kr blomst:bl,br,fl trapp:tr,st,kr klokke:kl,kr,bl stol:st,sl,sn kniv:kn,kr,sn sko:sk,st,sn snegle:sn,sl,st'));
const brikker = (s) => s.split(' ').map((x) => { const [p, l] = x.split(':'); return { pic: p, kind: p.length > 3 ? 'fire' : 'tre', brikker: l.split('-'), write: p, wit: 1 }; });
add('K-732', 'bygg', 5, brikker('bil:l-b-i båt:t-å-b rev:e-v-r mus:s-m-u fot:t-f-o bok:k-o-b stol:o-s-l-t brev:e-r-b-v kniv:i-k-v-n kake:a-k-e-k'));
const setb = (kind, l) => l.map(([z, ...p]) => ({ tekst: [z], kind, pics: p }));
/* (the lesson is U, F og K: the word to read has one of them) */
add('G1-719', 'setning', 5, setb('z', [
  ['Jeg ser en ku.', 'ku', 'mus', 'ulv'], ['Mor har en lue.', 'lue', 'bok', 'kake'], ['Her er en fisk.', 'fisk', 'sel', 'esel'], ['Far har en bok.', 'bok', 'fot', 'saks'], ['Her er en ulv.', 'ulv', 'ku', 'mus'],
  ['Ola har en kake.', 'kake', 'lue', 'bok'], ['Her er en fot.', 'fot', 'saks', 'sol'], ['Mor ser en mus.', 'mus', 'ku', 'rev'], ['Emil har en saks.', 'saks', 'bil', 'lue'], ['Her er en kanin.', 'kanin', 'lama', 'bever'],
  ['Far ser en sofa.', 'sofa', 'stol', 'telt'], ['Nora har en maske.', 'maske', 'krone', 'rose'], ['Mor har en kurv.', 'kurv', 'vase', 'krone'], ['Emma har en kost.', 'kost', 'kart', 'stol']]));

/* ================================================= rim, stavelser og lydstriper */
add('G1-309', 'rim', 0, ['katt hatt hund sokk', 'sol stol sko lim', 'hus mus høne båt', 'sau tau sag gris', 'måke kråke måne fisk', 'bjørn ørn blad bok', 'ost kost egg saks', 'brev rev bok penn', 'kam lam ball pute', 'lue due larve hai', 'sopp kopp sekk potet', 'dukke krukke tromme lampe']
  .map((s) => { const [p, ...q] = w(s); return { pic: p, kind: 'r', pics: q, rim: 1 }; }));
const PRIKK = ['1', '2', '3'];
add('G1-305', 'klapp', 0, [['1', 'sol hus båt katt fisk tre bil hest bok lam ost'], ['2', 'kake tiger måne løve eple banan nese lampe hamster robot hammer tromme'], ['3', 'elefant ananas appelsin tallerken edderkopp solsikke xylofon skilpadde sommerfugl tannbørste badekar']]
  .flatMap(([k, s]) => w(s).map((p) => ({ pic: p, kind: 'k' + k, opts: [k, ...PRIKK.filter((x) => x !== k)], fast: PRIKK, prikker: 1, ved: 1 }))));
const hull = (kind, s) => s.split(', ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*) (\S+)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind, hull: [m[1], m[3]], opts: [m[2], ...m[4].split(',')], groot: 1 }; });
add('G1-326', 'mangler', 5, [...hull('slutt', 'ka[ke] se,ko, so[fa] ka,fe, la[ma] na,me, buk[se] te,sa, ro[se] so,ne, mas[ke] te,ka'), ...hull('start', '[må]ne lå,mu, [ba]nan fa,bo, [ka]nin ta,ki, [lar]ve far,ler, [må]ke nå,mi')]);
const STRIPE = ['2', '3', '4'];
add('G1-312', 'stripe', 0, [['2', 'tå egg'], ['3', 'sol bil rev bok fot tre'], ['4', 'stol fisk kniv hest telt kost'], ['2', 'ku is', 'lett'], ['3', 'båt mus', 'lett']]
  .flatMap(([k, s, lett]) => w(s).map((p) => ({ ...(lett ? { les: lett } : {}), pic: p, kind: 'k' + k, opts: [k, ...STRIPE.filter((x) => x !== k)], fast: STRIPE, striper: 1, ved: 1 }))));

/* ================================================= bokstavene d, g, ø, h, j, p, y, æ og alfabetet (steg 8) */
const FAST = (fast) => (s) => s.split(' ').map((x) => { const [p, ok] = x.split(':'); return { pic: p, kind: ok, opts: [ok, ...fast.filter((v) => v !== ok)], fast, groot: 1 }; });
add('G1-726', 'b-d-p', 0, FAST(['b', 'd', 'p'])('bil:b båt:b banan:b bok:b ball:b drage:d dukke:d dør:d delfin:d pute:p panda:p pære:p penn:p potet:p'));
add('G1-724', 'setning', 7, setb('z', [
  ['Apen spiser en banan.', 'ape', 'hest', 'bjørn'], ['Jeg har en pute.', 'pute', 'lampe', 'pensel'], ['Jenta spiser en pølse.', 'pølse', 'potet', 'eple'], ['Hun har et piano.', 'piano', 'gitar', 'harpe'],
  ['Ida har en spade.', 'spade', 'pensel', 'lampe'], ['Høna spiser.', 'høne', 'ape', 'hest'], ['Ute er det en bjørn.', 'bjørn', 'hest', 'høne'], ['Her er en jente.', 'jente', 'ape', 'høne']]));
add('G1-330', 'lydrett', 8, velg('hus mus hos, mus hus mos, bok bak tok, rev ren lev, bil pil bit, fot bot fat, dør dyr tør, løk lek løp, pute rute puse, kake rake kaste, måne måke mene, gave hage gate, hane høne hare, gris grus gren, spade skade spare, sel sil sal, lama lava lada, melon meter måler'));
add('K-223', 'alfabet', 0, [...kinds('start', [['a b _ d', 'c e g'], ['d e _ g', 'f h v'], ['g h _ j', 'i k l'], ['k l _ n', 'm o w'], ['b c _ e', 'd f b']]), ...kinds('slutt', [['p q _ s', 'r t n'], ['s t _ v', 'u y w'], ['v w _ y', 'x z k'], ['y z _ ø', 'æ å e'], ['z æ ø _', 'å a o'], ['n o _ q', 'p r b']])]
  .map(({ kind, 0: r, 1: o }) => ({ kind, rekke: w(r), opts: w(o), groot: 1 })));

/* ================================================= høytlesing: the teacher reads, the child circles a picture */
const hor = (kind, l) => l.map(([says, p]) => ({ says, kind, pics: w(p) }));
add('G1-734', 'hvem', 0, hor('hvem', [
  ['Reven og bjørnen går i skogen. Reven finner et blåbær og gir det til bjørnen. Hvem får blåbæret?', 'bjørn rev ekorn'],
  ['Høna roper på hanen. Grisen hører ingenting, for den sover. Hvem er det som sover?', 'gris høne hane'],
  ['Hunden løper etter ballen. Katten ligger på trappa og ser på. Hvem er det som løper?', 'hund katt fugl'],
  ['Løven sitter fast i et nett. Musa gnager over tauet, og løven er fri. Hvem er det som hjelper?', 'mus løve ape'],
  ['Elefanten er lei seg, for hatten er borte. Apen klatrer opp i et tre og finner den. Hvem eier hatten?', 'elefant ape sjiraff'],
  ['Pingvinen vil lære å fly. «Det kan jeg vise deg», sier ugla. Hvem er det som kan fly?', 'ugle pingvin sau']]));
add('G1-735', 'forst-sist', 0, [
  ...hor('først', [
    ['Ali var sulten. Først spiste han et eple, så en banan og til slutt en gulrot. Hva spiste han først?', 'eple banan gulrot'],
    ['Høna gikk en tur. Først møtte den en katt, så en gris og til slutt en hest. Hvem møtte den først?', 'katt gris hest'],
    ['Sara tegnet. Hun begynte med sola. Så tegnet hun et hus, og til slutt en blomst. Hva tegnet hun først?', 'sol hus blomst'],
    ['Mia var ute i båt. Først så hun en sel, så en hval og til slutt en hai. Hvem så hun først?', 'sel hval hai'],
    ['Leo pakket opp gaver. Først fikk han et tog, så en robot og til slutt en dukke. Hva fikk han først?', 'tog robot dukke']]),
  ...hor('sist', [
    ['Nora kledde på seg. Først tok hun på sokkene, så jakka og til slutt lua. Hva tok hun på til slutt?', 'lue sokk jakke'],
    ['Far pakket sekken. Først la han ned en genser, så en bok og til slutt en ball. Hva la han ned til slutt?', 'ball genser bok'],
    ['Emil gikk i skogen. Først så han en frosk, så et ekorn og til slutt en ugle. Hva så han til slutt?', 'ugle frosk ekorn'],
    ['Simen ryddet. Først la han bort blyanten, så penselen og til slutt linjalen. Hva ryddet han til slutt?', 'linjal pensel blyant'],
    ['Emma dekket bordet. Først tok hun glasset, så tallerkenen og til slutt gaffelen. Hva kom på bordet til slutt?', 'gaffel glass tallerken']])]);
add('G1-733', 'tittel', 0, hor('tittel', [
  ['Boka heter «Hvem har spist opp honningen min?» Hvem handler boka nok om?', 'bjørn ku fisk'],
  ['Boka heter «Takk for melka!» Hvem handler boka nok om?', 'ku hund frosk'],
  ['Boka heter «Tre egg i reiret». Hvem handler boka nok om?', 'fugl hest katt'],
  ['Boka heter «Rundt øya på to hjul». Hva er det nok bilde av på forsiden?', 'sykkel båt fly'],
  ['Boka heter «Kapteinen som ble sjøsyk». Hva er det nok bilde av på forsiden?', 'båt bil tog'],
  ['Boka heter «Hopp, kvekk og plask». Hvem handler boka nok om?', 'frosk sau ekorn']]));
add('G1-805', 'nynorsk', 0, hor('nynorsk', [
  ['Eg bur i skogen. Eg har raud pels og ein lang, mjuk hale. Kven er eg?', 'rev bjørn ugle'],
  ['Eg bur på garden. Eg seier bæ, og ulla mi blir til garn. Kven er eg?', 'sau ku hest'],
  ['Eg har to hjul og ei klokke som ringjer. Du må trø for at eg skal gå. Kva er eg?', 'sykkel bil tog'],
  ['Eg er rund. Borna sparkar meg når dei leikar ute. Kva er eg?', 'ball bok stol'],
  ['Eg er gul og varm. Du ser meg på himmelen om dagen. Kva er eg?', 'sol måne fly'],
  ['Eg søv om dagen. Om natta flyg eg, og eg har store auge. Kven er eg?', 'ugle høne katt'],
  ['Eg er lang og tynn. Du skriv og teiknar med meg. Kva er eg?', 'blyant glass genser'],
  ['Eg har åtte bein og spinn nett. Kven er eg?', 'edderkopp maur larve'],
  ['Eg har lang hals og et blad høgt oppe i trea. Kven er eg?', 'sjiraff slange gris'],
  ['Du brukar meg når du pussar tennene. Kva er eg?', 'tannbørste gaffel nøkkel']]));

/* ================================================= lang og kort vokal, dobbel konsonant, ei øy au, ng nk (steg 13) */
add('G1-729', 'lengde', 0, kinds('lang', ['hus katt buss', 'sol sokk hest', 'bil fisk ball', 'rev egg telt', 'løk katt sopp', 'fot hest tann', 'bok ball munn', 'mus buss fisk', 'båt penn egg'].map((x) => ({ pics: w(x) }))));
const dob = (kind, s) => s.split(' ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*)$/.exec(x), a = m[2][0]; return { pic: m[1] + m[2] + m[3], kind, hull: [m[1], m[3]], opts: [m[2], m[2].length > 1 ? a : a + a], fast: [a, a + a], groot: 1 }; });
add('G1-806', 'dobbel', 11, [...dob('to like', 'ka[tt] ha[tt] ba[ll] bu[ss] so[pp] so[kk] mu[nn] pe[nn] gla[ss] fla[gg]'), ...dob('en', 'bi[l] bå[t] hu[s] so[l] mu[s] fo[t] lø[k] sto[l]')]);
const HULL = (fast) => (s) => s.split(' ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind: m[2], hull: [m[1], m[3]], opts: [m[2], ...fast.filter((v) => v !== m[2])], fast, groot: 1 }; });
add('G1-702', 'ei-oy-au', 12, HULL(['ei', 'øy', 'au'])('b[ei]n r[ei]r [øy]e fl[øy]te papeg[øy]e s[au] t[au] m[au]r g[ei]t r[ei]n g[au]pe'));
add('G1-706', 'ng-nk', 13, HULL(['ng', 'nk', 'n'])('ri[ng] se[ng] ta[ng] ballo[ng] fi[ng]er tu[ng]e be[nk] ski[nk]e melo[n] sitro[n] kani[n] delfi[n]'));

/* the step of the placement check: ng in one form, nk in the other */
add('G1-706', 'ng-nk-steg', 13, HULL(['ng', 'nk', 'k'])('se[ng] ta[ng] sla[ng]e be[nk] ski[nk]e'));

/* ================================================= lese og skrive ord (steg 13) */
const ordb = (s) => s.split(', ').map((l) => { const p = w(l); return { ord: p[0], kind: 'w', pics: p }; });
add('K-225', 'koble', 13, ordb('hytte hatt høne, penn pensel panda, hammer hamster hatt, kam katt kanin, tromme trompet traktor, bille bil ball, slange seng lampe, teppe telt tann, glass flagg gris, kongle gaffel kake, dukke dør buss, maur mus måne'));
const skriv = (kind, s, o) => w(s).map((p) => ({ pic: p, kind, write: p, ...o(p) }));
add('G1-301', 'ruter', 13, [...skriv('tre', 'bil sol båt mus løk kam dør bok', (p) => ({ boxes: p.length })), ...skriv('fire', 'stol hest fisk gris telt kost pute', (p) => ({ boxes: p.length }))]);
const deler = (s) => s.split(', ').map((l) => { const [b, ...p] = w(l); return { ruter: b.split('-'), kind: b.split('-').length > 2 ? 'tre' : 'to', pics: p }; });
add('G1-331', 'deler', 13, deler('to-mat tomat tog potet, del-fin delfin dukke pingvin, ro-bot robot rose rakett, trak-tor traktor trompet tromme, lin-jal linjal lim lampe, pan-da panda pute penn, e-le-fant elefant esel ekorn, tu-li-pan tulipan tunge rose, a-na-nas ananas banan ape, pi-a-no piano panda pute'));
add('G1-723', 'diktat', 11, [...kinds('en', [['gul', 'Sola er gul.'], ['tak', 'Huset har et tak.'], ['mat', 'Vi lager mat.'], ['fin', 'Du har en fin lue.'], ['sur', 'Sitronen er sur.'], ['våt', 'Jakka er våt.']]), ...kinds('to', [['rosa', 'Ballen er rosa.'], ['lese', 'Jeg vil lese en bok.'], ['spise', 'Nå skal vi spise.'], ['male', 'Mia skal male et hus.'], ['leke', 'Vi skal leke ute.'], ['måne', 'Jeg ser en måne.']])]
  .map(({ kind, 0: a, 1: z }) => ({ says: `Skriv ordet: ${a}. ${z} Skriv: ${a}.`, kind, write: a, wit: 1 })));

/* ================================================= setninger (steg 13) */
add('G1-718', 'stor', 13, kinds('s', ['Nora har en ny lue.', 'Vi leker ute.', 'Ali sover.', 'Her er katten min.', 'Mamma leser en bok.', 'Bussen er sein.', 'Jeg liker suppe.', 'Emma har en ball.'].map((s) => ({ opts: [s, s[0].toLowerCase() + s.slice(1), s.slice(0, -1)] }))));
const sant = (k, l) => l.map(([r, z]) => ({ kind: k, rad: w(r), tekst: [z], opts: [k, k === 'sant' ? 'usant' : 'sant'], fast: ['sant', 'usant'] }));
add('G1-341', 'sant', 13, [
  ...sant('sant', [['rev sau hest', 'Reven er først.'], ['katt ku katt', 'Kua er i midten.'], ['ball ball sol', 'Det er to baller.'], ['hus bil båt', 'Båten er sist.']]),
  ...sant('usant', [['frosk ugle gris', 'Grisen er først.'], ['mus mus rev', 'Det er tre mus.'], ['lue sokk hatt', 'Sokken er sist.'], ['eple banan eple', 'Det er to bananer.']])]);
add('G1-350', 'mangler', 13, kinds('w', [
  [['Ugla kan', '.'], 'fly lese sykle'], [['Om natta ligger jeg i en', '.'], 'seng kopp sokk'], [['Når det regner, blir jeg', '.'], 'våt tørr gul'], [['Kua gir oss', '.'], 'melk egg fisk'],
  [['Høna legger', '.'], 'egg melk ull'], [['Jeg klipper papir med en', '.'], 'saks penn ball'], [['Jeg drikker melk av et', '.'], 'glass teppe tau'], [['Sola er gul og', '.'], 'varm våt sur'], [['Fisken bor i', '.'], 'vann senga treet'], [['Jeg sparker en', '.'], 'ball seng hatt'], [['Hesten spiser', '.'], 'gress sko klær'], [['En hund kan', '.'], 'løpe lese synge']].map(([s, o]) => ({ setn: s, opts: w(o) }))));
const SP = ['Hvem', 'Hva', 'Hvor'];
add('G1-353', 'sporreord', 13, [
  ...kinds('Hvem', [['sover på sofaen?', 'Bestefar.'], ['leser boka?', 'Pappa.'], ['har tatt lua mi?', 'Lillebror.']]), ...kinds('Hva', [['spiser du?', 'Et eple.'], ['har du i sekken?', 'Matpakka mi.'], ['tegner Ali?', 'En drage.']]),
  ...kinds('Hvor', [['er ballen?', 'Under senga.'], ['bor Emma?', 'I et gult hus.'], ['ligger lua mi?', 'På hylla.']])].map((x) => ({ kind: x.kind, sporre: [x[0], x[1]], opts: [x.kind, ...SP.filter((v) => v !== x.kind)], fast: SP })));

/* ================================================= fortellinger (steg 13; a word on the way there stands in the lists of the pages) */
add('G1-400', 'etterpa', 13, kinds('t', [
  [['Det regner. Nora har ikke støvler på.', 'Hun hopper rett i en dam.'], ['Hun blir våt på beina.', 'Hun tar av seg støvlene.', 'Sokkene er helt tørre.']],
  [['Ali bygger et høyt tårn. Han setter på en kloss til.', 'Tårnet vipper.'], ['Tårnet faller.', 'Ali finner fram klossene.', 'Tårnet er ferdig og står støtt.']],
  [['Emma er sulten. Hun smører mat', 'og finner et glass.'], ['Hun spiser.', 'Hun finner fram smøret.', 'Hun er mett før hun spiser.']],
  [['Far vil lese en bok i senga.', 'Men det er for mørkt.'], ['Han slår på lampa.', 'Han slår av lampa.', 'Han leser uten lys.']],
  [['Katten ser en mus. Katten ligger helt stille.', 'Så hopper den.'], ['Musa løper inn i et hull.', 'Katten leter etter en mus.', 'Katten har ikke sett noen mus.']],
  [['Omar blåser opp en ballong.', 'Den blir større og større. Omar stopper ikke.'], ['Ballongen sprekker.', 'Ballongen er tom.', 'Omar finner en ballong.']]].map(([tekst, opts]) => ({ tekst, opts }))));
/* krono: the order in which things happened; the card never prints it (the sentences stand hulter til bulter) */
const del = (kind, q, l) => l.map((o) => ({ kind, q, opts: o, krono: kind === 'først' ? [o[0], o[1], o[2]] : [o[1], o[2], o[0]] }));
add('G1-401', 'forst-sist', 13, [
  ...del('først', 'Hva skjer først?', [['Mor baker en kake.', 'Kaka er ferdig.', 'Vi spiser kaka.'], ['Jeg får en pakke.', 'Jeg åpner pakken.', 'Jeg leker med bilen som lå i den.'], ['Vi venter på bussen.', 'Vi går på bussen.', 'Vi går av ved skolen.'], ['Egget ligger i reiret.', 'Egget sprekker.', 'Ungen flyr ut av reiret.']]),
  ...del('sist', 'Hva skjer til slutt?', [['Ida kommer inn igjen.', 'Ida tar på seg lua.', 'Ida går ut.'], ['Planten har en gul blomst.', 'Vi legger et frø i jorda.', 'Det kommer opp et lite blad.'], ['Ali ser på stjerna han har laget.', 'Ali finner en saks.', 'Ali klipper i papiret.'], ['Vi er hjemme igjen etter turen.', 'Vi pakker sekken.', 'Vi er på toppen av fjellet.']])]);
add('G1-739', 'svar', 13, [
  ...kinds('hva', [[['Omar og Nora er i skogen. Nora finner en stor sopp.', 'Omar finner en kongle.'], 'Hva finner Omar?', ['en kongle', 'en sopp', 'en kniv']], [['Sara får en bok av onkel. Boka handler om hai.', 'Broren får en ball.'], 'Hva får Sara?', ['en bok', 'en ball', 'en hai']], [['Leo lager en drage av papir.', 'Søsteren hans maler en katt.'], 'Hva lager Leo?', ['en drage', 'en katt', 'en ball']], [['Det er kaldt ute. Emma tar på seg lue.', 'Broren tar på seg votter.'], 'Hva tar Emma på seg?', ['lue', 'votter', 'sko']], [['Musa vil ha mat. Den ser et brød og en ost.', 'Den tar osten og løper.'], 'Hva tar musa?', ['osten', 'brødet', 'melka']], [['Vi har en katt. Den heter Mons.', 'Mons liker fisk, men ikke ost.'], 'Hva liker Mons?', ['fisk', 'ost', 'katter']]]),
  ...kinds('hvor eller hvem', [[['Ida leter etter sykkelen. Den er ikke i boden.', 'Den står bak huset.'], 'Hvor er sykkelen?', ['bak huset', 'i boden', 'på skolen']], [['Pappa lager suppe. Ali har på salt.', 'Mia finner fram glass.'], 'Hvem har på salt?', ['Ali', 'pappa', 'Mia']], [['Mamma vasker bilen. Emil hjelper til.', 'Farfar lager mat til alle.'], 'Hvem lager mat?', ['farfar', 'mamma', 'Emil']], [['Klassen er på tur. De spiser ved et vann.', 'Etterpå leker de i skogen.'], 'Hvor spiser de?', ['ved et vann', 'i skogen', 'i klasserommet']], [['Onkel har mistet nøkkelen. Den er ikke i lomma.', 'Den ligger under en stol.'], 'Hvor er nøkkelen?', ['under en stol', 'i lomma', 'i døra']], [['Omar og Ida spiller fotball. Ida skyter.', 'Ballen treffer Omar på foten.'], 'Hvem skyter?', ['Ida', 'Omar', 'læreren']]])].map((x) => ({ kind: x.kind, tekst: x[0], q: x[1], opts: x[2] })));
add('G1-582', 'folelse', 13, kinds('f', [
  [['Det er mørkt. Ola hører en rar lyd.', 'Hjertet banker fort.'], ['redd', 'glad', 'sint']], [['Broren til Sara rev i stykker tegningen.', 'Sara roper og tramper i gulvet.'], ['sint', 'glad', 'trøtt']],
  [['Vennen til Leo har flyttet.', 'Leo gråter litt.'], ['lei seg', 'glad', 'stolt']], [['Nora kan sykle helt alene!', 'Hun smiler og roper: «Jeg klarte det!»'], ['stolt', 'redd', 'sint']],
  [['I morgen skal Amir på tur. Han teller timene.', 'Han har mange ting han vil gjøre der.'], ['spent', 'sint', 'lei seg']], [['Klokka er mange. Ida gjesper.', 'Øynene faller igjen.'], ['trøtt', 'sint', 'redd']]].map(([tekst, opts]) => ({ tekst, opts }))));

/* ================================================= vi skriver selv */
add('G1-730', 'mellomrom', 13, kinds('m', [['Jeg har en ball.', 'Jeg haren ball.', 'Jegharen ball.'], ['Vi leker i skogen.', 'Vileker i skogen.', 'Vi lekeri skogen.'], ['Mor baker en kake.', 'Mor bakeren kake.', 'Morbaker enkake.'], ['Katten er på taket.', 'Katten erpå taket.', 'Kattener påtaket.'], ['Pappa leser en bok.', 'Pappa leseren bok.', 'Pappaleser en bok.'], ['Ida har en ny sekk.', 'Ida haren ny sekk.', 'Idahar en nysekk.']].map((opts) => ({ opts }))));
add('G1-708', 'bilde', 13, kinds('b', [
  ['hund ball', ['Hunden leker med ballen.', 'Hunden sover i senga.', 'Katten leker med ballen.']], ['katt seng', ['Katten sover i senga.', 'Katten sitter på stolen.', 'Musa sover i senga.']], ['ape banan', ['Apen spiser en banan.', 'Apen spiser et eple.', 'Reven spiser en banan.']],
  ['hest eple', ['Hesten spiser et eple.', 'Hesten spiser en gulrot.', 'Kua spiser et eple.']], ['ku tre', ['Kua står ved et tre.', 'Kua står i vannet.', 'Sauen står ved et tre.']], ['frosk blomst', ['Frosken ser på en blomst.', 'Frosken ser på en sopp.', 'Fisken ser på en blomst.']]].map(([r, opts]) => ({ rad: w(r), opts }))));
add('G1-742', 'rett', 13, [...kinds('stor', [['vi leker ute.', 'Vi leker ute.'], ['jeg er sulten.', 'Jeg er sulten.'], ['ida har en katt.', 'Ida har en katt.'], ['bilen er gul.', 'Bilen er gul.']]), ...kinds('punktum', [['Han har en bil', 'Han har en bil.'], ['Vi spiser nå', 'Vi spiser nå.'], ['Sola er varm', 'Sola er varm.'], ['Jeg kan hoppe', 'Jeg kan hoppe.']])].map((x) => ({ kind: x.kind, tekst: [x[0]], write: x[1], wit: 2 })));
const lapp = (kind, q, l) => l.map(([a, b, ok, no], i) => ({ kind, q, tekst: [a, b], opts: [ok, ...no], at: (kind === 'til' ? [0, 1, 2, 1, 2] : [1, 2, 0, 2, 1])[i] }));
add('G1-741', 'lapp', 13, [
  ...lapp('til', 'Hvem er lappen til?', [['Hei, Mia! Jeg er ute med Ali.', 'Klem fra Ida', 'Mia', ['Ali', 'Ida']], ['Hei, bestemor! Omar og jeg vasker bilen.', 'Hilsen Leo', 'bestemor', ['Omar', 'Leo']], ['Hei, Emma! Farfar og jeg er i hagen.', 'Klem fra Amir', 'Emma', ['farfar', 'Amir']], ['Hei, Leo! Sara og jeg kommer klokka to.', 'Hilsen Nora', 'Leo', ['Sara', 'Nora']], ['Hei, onkel! Nora og jeg har laget suppe til deg.', 'Hilsen Ola', 'onkel', ['Nora', 'Ola']]]),
  ...lapp('fra', 'Hvem har skrevet lappen?', [['Hei, pappa! Jeg er hos Emma.', 'Klem fra Sara', 'Sara', ['pappa', 'Emma']], ['Hei, Ali! Du kan låne ballen min. Mia har den.', 'Hilsen Amir', 'Amir', ['Ali', 'Mia']], ['Hei, Nora! Leo og jeg er på lekeplassen.', 'Hilsen Ida', 'Ida', ['Nora', 'Leo']], ['Hei, mamma! Jeg er ute med Omar.', 'Klem fra Emil', 'Emil', ['mamma', 'Omar']], ['Hei, Mia! Takk for hjelpen. Ali er også glad.', 'Hilsen Leo', 'Leo', ['Mia', 'Ali']]])]);

/* ================================================= fakta */
const TX = ['fortelling', 'fakta'];
const slag = (k, l) => l.map(([head, tekst]) => ({ kind: k, head, tekst, opts: [k, TX.find((x) => x !== k)], fast: TX }));
add('G1-744', 'slag', 13, [
  ...slag('fortelling', [['Reven som var redd', ['«Hjelp meg!» roper reven.', 'Bjørnen gir den en klem.']], ['Froskens nye hatt', ['Frosken går i butikken.', '«Jeg vil ha en rød hatt», sier den.']], ['Kua i båten', ['Kua ror over vannet.', 'Hun synger for fiskene.']], ['Maurens tur', ['Mauren pakker en liten sekk.', '«Ha det bra!» roper den.']]]),
  ...slag('fakta', [['Reven', ['Reven bor i skogen.', 'Den spiser mus og bær.']], ['Frosken', ['Frosken legger egg i vann.', 'Den har lange bakbein.']], ['Kua', ['Kua spiser gress.', 'Vi får melk av kua.']], ['Mauren', ['Mauren har seks bein.', 'Mange maur bor sammen i en tue.']]])]);
add('G1-745', 'svar', 13, kinds('f', [
  [['Sauen har tykk ull. Den spiser gress.', 'Ungene heter lam.'], 'Hva heter ungene?', ['lam', 'ull', 'gress']], [['Kattugla sover om dagen. Den jakter om natta.', 'Den spiser mus.'], 'Når sover kattugla?', ['om dagen', 'om natta', 'om vinteren']],
  [['Kaninen har lange ører. Den spiser gress.', 'Den graver hull og bor der.'], 'Hvor bor kaninen?', ['i et hull', 'i et tre', 'i gresset']], [['Bia har fire vinger. Den lager honning.', 'Mange bier bor sammen i en kube.'], 'Hvor mange vinger har bia?', ['fire', 'to', 'mange']],
  [['Selen er flink til å svømme. Den spiser fisk.', 'Ofte ligger den på en stein og hviler.'], 'Hva spiser selen?', ['fisk', 'stein', 'gress']], [['Elgen er stor. Om sommeren spiser den blader.', 'Om vinteren spiser den kvister.'], 'Hva spiser elgen om vinteren?', ['kvister', 'blader', 'fisk']], [['Piggsvinet har pigger. Det spiser biller og snegler.', 'Om vinteren sover det.'], 'Hva spiser piggsvinet?', ['biller', 'gress', 'pigger']], [['En hest kan sove når den står.', 'Ungen til hesten heter føll.'], 'Hva heter ungen til hesten?', ['føll', 'kalv', 'lam']], [['Edderkoppen har åtte bein. Mange edderkopper lager nett.', 'I nettet fanger de fluer.'], 'Hva fanger de i nettet?', ['fluer', 'bein', 'fisk']], [['Ekorn bor i skogen. Om høsten gjemmer de nøtter.', 'Nøttene spiser de om vinteren.'], 'Når gjemmer ekornet nøtter?', ['om høsten', 'om vinteren', 'om natta']]].map(([tekst, q, opts]) => ({ tekst, q, opts }))));
add('G1-746', 'overskrift', 13, kinds('o', [
  [['Vi får melk av kua. Av melka lager vi ost.', 'Vi lager smør av den også.'], ['Mat av melk', 'Kua sover', 'Slik baker vi']], [['En sykkel har to hjul. Den har bremser og lys.', 'Bruk hjelm når du sykler.'], ['Sykkelen', 'Bilen', 'Hjelmen min er ny']],
  [['En maur er liten, men sterk.', 'Mange maur bor sammen i en tue.'], ['Mauren', 'Edderkoppen', 'Et stort tre']], [['Om vinteren er noen fugler her hos oss.', 'De spiser frø og fett. Vi kan gi dem mat.'], ['Fugler om vinteren', 'Fugler på tur til varme land', 'Slik lager vi suppe']],
  [['Tennene pusser vi morgen og kveld.', 'Vi bruker litt tannkrem og en myk børste.'], ['Slik pusser vi tennene', 'Slik vasker vi klær', 'En redd tann']], [['Epler er røde, gule eller grønne.', 'De vokser på trær. Inni er det små frø.'], ['Eplet', 'Banan', 'Slik lager vi saft']]].map(([tekst, opts]) => ({ tekst, opts }))));
add('G1-749', 'steg', 13, [
  ...del('først', 'Hva gjør du først?', [['Finn fram brød, smør og ost.', 'Ta smør på brødet.', 'Legg på osten.'], ['Legg jord i en kopp.', 'Legg frøet i jorda.', 'Ha på litt vann.'], ['Tegn en maske på papir.', 'Klipp ut masken.', 'Fest en snor i masken.']]),
  ...del('sist', 'Hva gjør du til slutt?', [['Tørk hendene.', 'Ha såpe på hendene.', 'Skyll av såpa.'], ['Heng det tørre bildet på veggen.', 'Mal bildet.', 'La malingen tørke.'], ['Spis salaten.', 'Skyll tomat og salat.', 'Kutt alt i biter.']])]);

/* ================================================= ordene våre */
add('G1-307', 'motsatt', 13, kinds('m', w('stor:liten,lang,høy våt:tørr,kald,myk kald:varm,våt,hvit lang:kort,høy,tynn full:tom,stor,tung tykk:tynn,rund,myk åpen:lukket,stor,ny ny:gammel,fin,liten glad:trist,snill,ny rask:langsom,sterk,lett').map((x) => { const [a, ...o] = x.split(/[:,]/); return { ord: a, opts: o }; })));
add('G2-651', 'felles', 13, kinds('f', [['bukse jakke genser', 'klær dyr møbler'], ['hest sau gris', 'dyr frukt klær'], ['eple banan pære', 'frukt klær dyr'], ['bord stol seng', 'møbler verktøy klær'], ['hammer sag skrutrekker', 'verktøy møbler frukt'], ['lue sokk kjole', 'klær møbler verktøy'], ['appelsin plomme kiwi', 'frukt dyr møbler'], ['elg rev bjørn', 'dyr verktøy frukt']].map(([r, o]) => ({ rad: w(r), opts: w(o) }))));
add('K-302', 'flere', 13, [...kinds('en', w('bil:biler:bilene båt:båter:båtene stol:stoler:stolene katt:katter:kattene sau:sauer:sauen ring:ringer:ringen').map((x) => x.split(':')).map((o) => ({ pic: o[0], ganger: 1, opts: o }))),
  ...kinds('flere', w('ball:baller:ballen lue:luer:lua rev:rever:reven hest:hester:hesten fisk:fisker:fisken sokk:sokker:sokken hatt:hatter:hatten ku:kuer:kua seng:senger:senga').map((x) => x.split(':')).map(([a, b, c]) => ({ pic: a, ganger: 3, opts: [b, a, c] })))]);
add('K-288', 'en-et', 0, [['en', ['bil hus tre', 'hatt piano lam', 'panda tog teppe', 'fisk eple telt', 'ring fjell brev']], ['et', ['hus stol ball', 'tre katt buss', 'lam frosk bjørn', 'tog rakett bil', 'brev penn sokk', 'eple banan pære', 'fly pingvin hest', 'glass gaffel ring', 'piano gitar fiolin', 'telt lampe hatt']]].flatMap(([k, l]) => l.map((x) => ({ tag: k, kind: k, pics: w(x) }))));

/* ================================================= the start of 2. trinn (no-units-2, 2026-12-22): cards of its own, for the placement check of the same August asks the others */
add('G1-350', 'mangler-2', 13, kinds('w', [[['Jeg pusser tennene med en', '.'], 'børste pute lampe'], [['En fisk kan', '.'], 'svømme lese sykle'], [['Jeg har på meg lue når det er', '.'], 'kaldt varmt gult'], [['Vi spiser suppe med en', '.'], 'skje saks kost'], [['Reven bor i', '.'], 'skogen senga sekken'], [['Jeg skriver med en', '.'], 'blyant banan støvel']].map(([s, o]) => ({ setn: s, opts: w(o) }))));
add('G1-739', 'svar-2', 13, [
  ...kinds('hva', [[['Nora er på stranda. Hun finner et skjell.', 'Broren hennes finner en krabbe.'], 'Hva finner Nora?', ['et skjell', 'en krabbe', 'en ball']], [['Ali og Mia er i butikken. Ali kjøper et eple.', 'Mia kjøper et brød.'], 'Hva kjøper Mia?', ['et brød', 'et eple', 'en is']], [['Læreren leser for oss. Boka handler om en ulv.', 'Etterpå tegner vi et hus.'], 'Hva handler boka om?', ['en ulv', 'et hus', 'en lærer']]]),
  ...kinds('hvor eller hvem', [[['Farfar sitter på benken. Katten ligger under den.', 'Hunden er inne.'], 'Hvor er hunden?', ['inne', 'på benken', 'under benken']], [['Sara og Emil er ute. Sara klatrer i et tre.', 'Emil leker i sanden.'], 'Hvem klatrer?', ['Sara', 'Emil', 'farfar']], [['Bestemor er på besøk. Hun sover på sofaen.', 'Omar sover i senga si.'], 'Hvor sover bestemor?', ['på sofaen', 'i senga', 'i et telt']]])].map((x) => ({ kind: x.kind, tekst: x[0], q: x[1], opts: x[2] })));
add('G1-706', 'ng-nk-2', 13, HULL(['ng', 'nk', 'k'])('fi[ng]er tu[ng]e be[nk]'));

/* no eple: «tre eple» is how many dialects say it, so the ear cannot find the answer (K-302: one thing in the plural is always an en-word here) */

/* a form of three or four cards takes one card of each kind: a kind that may come twice is split in two */
const TWICE = { 'K-302': ['flere'] };
for (const [type, ks] of Object.entries(TWICE)) for (const k of ks) D.filter((x) => x.type === type && x.kind === k).forEach((x, i) => { x.kind = k + (i % 2 ? ' 2' : ' 1'); });
/* the right answer stands in every place within a kind, so a form of three cards has it in three places */
const nth = {}; for (const x of D) if (x.type === 'K-302') { nth[x.kind] = (nth[x.kind] === undefined ? Object.keys(nth).length : nth[x.kind] + 1); x.at = nth[x.kind] % 3; }
module.exports = { ITEMS: D };
