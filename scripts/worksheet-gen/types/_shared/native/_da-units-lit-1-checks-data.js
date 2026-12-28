/**
 * _da-units-lit-1-checks-data.js: the cards of the evalueringer in the units for dansk of the 1. klasse (Daily Teaching System, batch
 * da-units-lit-1, 2026-12-28; form of the Norwegian sister file). The worksheets of these units are whole-page tasks, so each type gives the unit
 * check cards of its own: one task a card, one right answer, wrong answers that are mistakes children of seven make. Written for
 * these checks in Danish.
 *
 *   add(type, tag, n, items)   tag: the lesson of the card (lists/da.lit-1.json onlyHtmlLesson: data-nu)
 *                              n: the trin of scripts/readers/scope.da.js a child must know to read the card alone; 0 = nothing but letters
 *     kind   the kind of task: a form takes one of each kind (kindOnly nk, mixKinds)
 *     pic    the picture the card is about       ord    a printed word              vok    [before, vowel, after]: the vowel is underlined
 *     setn   [before, after] a sentence with an open place for a word;   hull  [before, after] a word with an open place for letters
 *     tekst  the lines of a short text           head   its heading                 q      a question the child reads
 *     ruder  sounds or syllables in boxes, to put together                          rad    pictures side by side
 *     spoerg [question, answer]: the question word is missing                       rekke  letters in a row, _ = open
 *     skift  [word, letter out, letter in]       skilt  the text of a sign
 *     pics   picture words, the right one first  opts   words, the right one first;  fast  a fixed order of the options
 *     write  the answer the child writes         boxes  the number of letter boxes;  says  what the teacher reads aloud
 */
'use strict';
const D = [];
const add = (type, tag, n, list) => { for (const it of list) D.push({ type, les: tag, n, ...it }); };
const w = (s) => s.split(' ');
const kinds = (kind, l) => l.map((x) => ({ kind, ...x }));

/* ================================================= s, o, l, i, m, r, e, a (trin 2) */
const lyt = (tag, list) => list.map((l) => ({ tag, kind: tag, pics: w(l) }));
add('G1-710', 's-l', 0, [
  ...lyt('s', ['sol bold ræv', 'sofa kage hus', 'sæl tog ko', 'sok bil hest', 'seng mus båd', 'saks fod træ', 'sommerfugl løve abe', 'sav hane bog']),
  ...lyt('l', ['lim træ hus', 'lampe kage fod', 'løve bus sol', 'lama hest båd', 'lås bold kam', 'løg kat æg', 'lyn tomat hat'])]);
/* the check of the start of the year: no letter is taught yet, so the teacher says the sound and no letter stands on the card */
for (const [k, l] of [['s', ['suppe hest bog', 'sky gris fod', 'snegl kat løve', 'saks bjørn måne']], ['l', ['lygte ko bold', 'løve tog hus', 'lås abe pensel', 'lampe kniv rose']]]) add('G1-710', 'lyt', 0, l.map((x) => ({ says: `»${k.repeat(3)}«`, kind: k, pics: w(x) })));
const forst = (s) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, kind: ok, opts: [ok, ...no], groot: 1 }; });
add('K-328', 'lyd', 0, forst('mus:m,s,l måne:m,r,s mælk:m,l,e ræv:r,l,m ring:r,m,s raket:r,a,l abe:a,e,m ananas:a,r,s elefant:e,l,a is:i,s,l isbjørn:i,s,r myre:m,r,e egern:e,a,r rose:r,l,s'));
const saml = (s) => s.split(', ').map((l) => { const [b, ...p] = w(l); return { ruder: b.split('-'), kind: 'billede', pics: p }; });
add('K-732', 'saml', 2, saml('s-o-l sol ris lim, r-i-s ris lim sol, l-i-m lim sol ris, l-a-m lam ris is, i-s is sol lam, r-e-o-l reol lim ris, l-a-m-a lama reol is'));
add('K-732', 'saml', 2, 'm-e-l mel mil sal, s-a-l sal sol mel, m-i-l mil mel lim, m-o-s mos mor ros, r-o-s-a rosa ros reol, r-a-m ram rar mos, l-i-l-a lila lim lama'.split(', ').map((l) => { const [b, ...p] = w(l); return { ruder: b.split('-'), kind: 'ord', opts: p }; }));
add('G1-713', 'laes', 2, 'ris ros rar, lim mil lam, mel mor sal, sol sal ros, mos mor ram, ler lam ser, lama lila rosa, rosa lama reol, reol rosa ler, lila lim lama'.split(', ').map((l) => { const p = w(l); return { says: `»${p[0]}«`, kind: /[aeiouyæøå].*[aeiouyæøå]/.test(p[0]) ? 'to' : 'en', opts: p }; }));

/* ================================================= lytte og tale: the teacher reads, the child circles a picture */
const hor = (kind, l) => l.map(([says, p]) => ({ says, kind, pics: w(p) }));
add('G1-738', 'besked', 0, [
  ...hor('ikke', [
    ['Find et dyr. Det skal ikke være hunden, og det skal have fjer.', 'høne hund kat'],
    ['Find noget at spise. Det må ikke være et æble, og det skal være gult.', 'banan æble hammer'],
    ['Find noget, man kan køre i. Det må ikke være bussen, og det skal køre på skinner.', 'tog bus båd'],
    ['Find noget til hovedet. Det må ikke være hatten.', 'hue hat sok'],
    ['Find noget med hjul. Det må ikke være bilen, og man skal træde i pedalerne.', 'cykel bil bus'],
    ['Find noget, der vokser. Det må ikke være blomsten, og det skal have en tyk stamme.', 'træ blomst sten']]),
  ...hor('to ting', [
    ['Find noget, man kan læse i, og som har mange sider.', 'bog blyant bord'],
    ['Find noget, man kan sove i, og som står i et værelse.', 'seng telt kop'],
    ['Find noget, der er rundt, og som man kan sparke til.', 'bold måne bil'],
    ['Find noget, man bruger i køkkenet, og som man kan drikke af.', 'kop gaffel hat'],
    ['Find noget, der kan flyve, og som er levende.', 'bi fly fisk'],
    ['Find noget, man har på fødderne, og som er blødt.', 'sok støvler vante']]),
  ...hor('raekke', [
    ['Klap én gang, og rør så ved din næse. Hvad skulle du røre ved?', 'næse øre fod'],
    ['Tag først en bog, og læg den på et bord. Hvor skal bogen ligge?', 'bord stol seng'],
    ['Hent først saksen, og giv mig så limen. Hvad vil jeg have i hånden?', 'lim saks blyant'],
    ['Gå hen til døren, og tag en jakke. Hvad skal du tage?', 'jakke dør hue'],
    ['Læg først bolden væk, og find så en blyant. Hvad skal du finde?', 'blyant bold stol'],
    ['Tag dine sko på, og hent så en hat. Hvad skal du hente?', 'hat sko trøje']])]);

/* which answer builds on what was said: the teacher reads one sentence and two answers */
const ET2 = ['et', 'to'];   // printed as 1 and 2
const svar = (l) => l.map(([pic, a, b, c, ok]) => ({ pic, says: `${a} Svar 1: ${b} Svar 2: ${c} Hvilket svar bygger videre?`, kind: ['foerste', 'anden'][ok - 1], opts: [ET2[ok - 1], ET2[2 - ok]], fast: ET2, groot: 1 }));
add('G1-732', 'svar', 0, svar([
  ['kat', '»Vi har fået en kattekilling.«', '»Hvad hedder den?«', '»Jeg kan lide pandekager.«', 1], ['sko', '»Jeg har glemt mine indesko.«', '»Det er mandag.«', '»Du kan låne mine.«', 2], ['cykel', '»Min cykel er flad på det ene hjul.«', '»Skal jeg hente pumpen?«', '»Min tand er løs.«', 1], ['hund', '»Jeg var bange for hunden.«', '»Jeg har en blå blyant.«', '»Hvad gjorde den?«', 2],
  ['fisk', '»Jeg har tegnet en fisk.«', '»Er det en haj?«', '»Hvornår skal vi spise?«', 1], ['bus', '»Bussen kom for sent i dag.«', '»Se, en fugl!«', '»Var der meget trafik?«', 2], ['bold', '»Jeg vil gerne spille med.«', '»Du kan være på mit hold.«', '»Tavlen er grøn.«', 1], ['blomst', '»Blomsten hænger med bladene.«', '»Jeg kan stå på ét ben.«', '»Den har brug for vand.«', 2]]));

/* ================================================= n, t, å, b, v, u, f, h (trin 4) */
/* (the place of the right letter is set here: a form of three cards has it in three places) */
add('G1-714', 'n-t-b', 0, forst('næse:n,m,r nisse:n,m,t tog:t,l,r telt:t,n,l tomat:t,m,a tand:t,n,s bil:b,l,i bus:b,s,r banan:b,a,n bold:b,l,o båd:b,å,t net:n,t,e').map((x, i) => { const [ok, a, b] = x.opts, at = [0, 1, 1, 2, 0, 1, 2, 0, 1, 0, 2, 2][i]; return { ...x, fast: at === 0 ? [ok, a, b] : at === 1 ? [a, ok, b] : [a, b, ok] }; }));
const saetb = (kind, l) => l.map(([z, ...p]) => ({ tekst: [z], kind, pics: p }));
add('G1-716', 'saetning', 4, saetb('z', [
  ['Bo har en bil.', 'bil', 'hat', 'mus'], ['Ali har en hat.', 'hat', 'bus', 'tomat'], ['Alva har et ur.', 'ur', 'hus', 'får'], ['Vi har en bus.', 'bus', 'mus', 'sofa'], ['Mia har en banan.', 'banan', 'robot', 'hat'],
  ['Vi har en mus.', 'mus', 'hat', 'bus'], ['Noa har en robot.', 'robot', 'banan', 'reol'], ['Emil har en sofa.', 'sofa', 'sol', 'mus'], ['Det er et hus.', 'hus', 'ur', 'bål'], ['Vera har en tomat.', 'tomat', 'telefon', 'bus'], ['Vi har et bål.', 'bål', 'hus', 'ur']]));
const brikker = (s) => s.split(' ').map((x) => { const [p, l] = x.split(':'); return { pic: p, kind: p.length > 3 ? 'fire' : 'tre', brikker: l.split('-'), write: p, wit: 1 }; });
add('K-231', 'byg', 4, brikker('bil:l-b-i mus:s-m-u hus:u-s-h bus:s-b-u hat:t-h-a ben:n-b-e lim:m-l-i sol:l-s-o får:r-f-å sofa:f-o-a-s reol:l-e-r-o lama:m-a-l-a tomat:m-t-o-t-a banan:n-b-a-n-a'));
const ob = (l) => l.map(([ord, z, ...no], i) => ({ says: `»${ord}«. ${z} »${ord}«.`, kind: ord.length > 3 || ord === 'til' || ord === 'har' ? 'a' : 'b', opts: [ord, ...no] }));
add('G1-717', 'ordbillede', 4, ob([['ikke', 'Jeg fryser ikke.', 'til', 'det'], ['til', 'Vi går til stranden.', 'ikke', 'har'], ['har', 'Vi har en kat.', 'på', 'det'], ['det', 'Det regner.', 'med', 'til'], ['på', 'Bogen ligger på bordet.', 'har', 'med'], ['med', 'Vil du med ud?', 'det', 'på'],
  ['ikke', 'Hunden bider ikke.', 'har', 'med'], ['til', 'Gaven er til dig.', 'det', 'på'], ['har', 'Hun har sorte sko.', 'med', 'ikke'], ['det', 'Hvad er det?', 'på', 'har'], ['på', 'Tag jakken på.', 'til', 'ikke'], ['med', 'Jeg skriver med en blyant.', 'ikke', 'har']]));

/* ================================================= rim, stavelser og lydstrimler */
add('G1-309', 'rim', 0, ['kat hat hund sok', 'sol stol sko lim', 'mus hus måne båd', 'hane svane høne sofa', 'ko sko kam bil', 'sky fly ske hest', 'rose pose ring næse', 'lås gås lim bus', 'skål bål ske kost', 'tand and tog hånd', 'brød grød bro kage', 'ost kost and is', 'pande kande pude løve', 'tromme blomme trappe gynge', 'sten ben sko måne']
  .map((s) => { const [p, ...q] = w(s); return { pic: p, kind: 'r', pics: q, rim: 1 }; }));
const PRIK = ['1', '2', '3'];
add('G1-305', 'klap', 0, [['1', 'sol hus båd kat fisk bil hest bog ost is and'], ['2', 'måne banan næse lampe hammer robot tromme trappe kanin gaffel nisse'], ['3', 'elefant ananas appelsin edderkop gulerod kartoffel xylofon sommerfugl skildpadde']]
  .flatMap(([k, s]) => w(s).map((p) => ({ pic: p, kind: 'k' + k, opts: [k, ...PRIK.filter((x) => x !== k)], fast: PRIK, prikker: 1, ved: 1 }))));
const hul = (kind, s) => s.split(', ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*) (\S+)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind, hull: [m[1], m[3]], opts: [m[2], ...m[4].split(',')], groot: 1 }; });
add('G1-326', 'mangler', 8, [...hul('sidst', 'so[fa] ma,la, la[ma] na,sa, ro[se] ne,ve, må[ne] le,re, va[se] ne,re, ha[ne] me,ve'), ...hul('først', '[to]mat ba,ri, [ba]nan bo,la, [ro]bot ra,to, [va]se hu,ri, [so]fa to,la, [må]ne lu,ro')]);
const STRIBE = ['2', '3', '4'];
add('G1-312', 'stribe', 0, [['2', 'bi æg'], ['3', 'mus bil bus kat sko fly'], ['4', 'stol gris fisk hest kost telt sten'], ['2', 'ko is', 'let'], ['3', 'sol hus hat', 'let']]
  .flatMap(([k, s, let_]) => w(s).map((p) => ({ ...(let_ ? { les: let_ } : {}), pic: p, kind: 'k' + k, opts: [k, ...STRIBE.filter((x) => x !== k)], fast: STRIBE, striber: 1, ved: 1 }))));

/* ================================================= k, d, g, p, j, ø, y, æ og alfabetet (trin 6) */
const FAST = (fast) => (s) => s.split(' ').map((x) => { const [p, ok] = x.split(':'); return { pic: p, kind: ok, opts: [ok, ...fast.filter((v) => v !== ok)], fast, groot: 1 }; });
add('G1-726', 'b-d-p', 0, FAST(['b', 'd', 'p'])('bil:b båd:b banan:b bold:b bog:b dør:d dåse:d drage:d delfin:d pude:p pære:p pose:p pensel:p pande:p'));
const velg = (s) => s.split(', ').map((l) => { const p = w(l); return { pic: p[0], kind: 'en', opts: p }; });
add('G1-330', 'lydret', 6, velg('mus hus mos, kat hat kap, gås lås går, dør gør dyr, bus hus sur, bil pil bål, sæl sæk sal, lim lam lyn, ko kø ro, kam lam kat, hat hal kat, bål mål bil, lås lus gås'));
add('G1-719', 'saetning', 6, saetb('z', [
  ['Ida har en kat.', 'kat', 'ko', 'gås'], ['Julia ser en ko.', 'ko', 'kanin', 'sæl'], ['Kira har en kanin.', 'kanin', 'kat', 'mus'], ['Adam ser en giraf.', 'giraf', 'sæl', 'gås'], ['Det er en dør.', 'dør', 'hat', 'kam'],
  ['Lukas har en kam.', 'kam', 'lås', 'banan'], ['Jonas ser en sæl.', 'sæl', 'giraf', 'ko'], ['Der er en gås.', 'gås', 'kat', 'sæl'], ['Maja har et æg.', 'æg', 'ur', 'får']]));
add('K-223', 'alfabet', 0, [...kinds('start', [['a b _ d', 'c e g'], ['d e _ g', 'f h v'], ['g h _ j', 'i k l'], ['k l _ n', 'm o w'], ['b c _ e', 'd f b']]), ...kinds('slut', [['p q _ s', 'r t n'], ['s t _ v', 'u y w'], ['v w _ y', 'x z k'], ['y z _ ø', 'æ å e'], ['z æ ø _', 'å a o'], ['n o _ q', 'p r b']])]
  .map(({ kind, 0: r, 1: o }) => ({ kind, rekke: w(r), opts: w(o), groot: 1 })));

/* ================================================= højtlæsning */
add('G1-734', 'hvem', 0, hor('hvem', [
  ['Ræven og bjørnen går en tur i skoven. Ræven finder et blåbær og giver det til bjørnen. Hvem får blåbærret?', 'bjørn ræv egern'],
  ['Hønen kalder på hanen. Grisen hører ingenting, for den sover. Hvem sover?', 'gris høne hane'],
  ['Hunden løber efter bolden. Katten ligger på trappen og kigger på. Hvem løber?', 'hund kat ko'],
  ['Løven sidder fast i et net. Musen gnaver i rebet, til løven er fri. Hvem hjælper?', 'mus løve abe'],
  ['Elefanten er ked af det, for dens hat er væk. Aben kravler op i et træ og finder den. Hvem ejer hatten?', 'elefant abe giraf'],
  ['Pingvinen vil gerne lære at flyve. »Det kan jeg vise dig,« siger uglen. Hvem kan flyve?', 'ugle pingvin får'],
  ['Zebraen siger hej. Papegøjen siger også hej, præcis lige sådan. Så griner zebraen. Hvem griner?', 'zebra papegøje abe'],
  ['Krabben går sidelæns ned til vandet. Fisken svømmer rundt derude. Hvem går?', 'krabbe fisk frø'],
  ['Sommerfuglen sidder på en blomst. Edderkoppen spinder et net ved siden af. Hvem spinder?', 'edderkop sommerfugl bi'],
  ['Giraffen og gederne løber om kap. En ged løber den forkerte vej. Hvem løber forkert?', 'ged giraf får'],
  ['Kamelen bærer en sæk. Aben sidder oven på sækken og spiser en banan. Hvem bærer sækken?', 'kamel abe hest']]));
add('G1-735', 'foerst-sidst', 0, [
  ...hor('først', [
    ['Ali var sulten. Først spiste han et æble, så en banan og til sidst en gulerod. Hvad spiste han først?', 'æble banan gulerod'],
    ['Hønen gik en tur. Først mødte den en kat, så en gris og til sidst en hest. Hvem mødte den først?', 'kat gris hest'],
    ['Zara tegnede. Hun begyndte med solen. Så tegnede hun et hus og til sidst en blomst. Hvad tegnede hun først?', 'sol hus blomst'],
    ['Mia sejlede i en båd. Først så hun en sæl, så en hval og til sidst en haj. Hvem så hun først?', 'sæl hval haj'],
    ['Leo pakkede gaver op. Først fik han et tog, så en robot og til sidst en bold. Hvad fik han først?', 'tog robot bold']]),
  ...hor('sidst', [
    ['Karla tog tøj på. Først tog hun sokkerne på, så jakken og til sidst huen. Hvad tog hun på til sidst?', 'hue sok jakke'],
    ['Viggo pakkede sin taske. Først kom der en trøje i, så en bog og til sidst en bold. Hvad kom i til sidst?', 'bold trøje bog'],
    ['Emil gik i skoven. Først så han en frø, så et egern og til sidst en ugle. Hvad så han til sidst?', 'ugle frø egern'],
    ['Omar ryddede op. Først lagde han saksen væk, så limen og til sidst blyanten. Hvad lagde han væk til sidst?', 'blyant saks lim'],
    ['Alma dækkede bord. Først kom glasset, så tallerkenen og til sidst gaflen. Hvad kom på bordet til sidst?', 'gaffel glas tallerken']])]);
add('G1-733', 'titel', 0, hor('titel', [
  ['Bogen hedder »Hvem har spist al min honning?« Hvem handler bogen nok om?', 'bjørn ko fisk'],
  ['Bogen hedder »Tak for mælken!« Hvem handler bogen nok om?', 'ko hund frø'],
  ['Bogen hedder »Tre æg i reden«. Hvem handler bogen nok om?', 'fugl hest kat'],
  ['Bogen hedder »Hele øen rundt på to hjul«. Hvad er der nok på forsiden?', 'cykel båd fly'],
  ['Bogen hedder »Kaptajnen, der blev søsyg«. Hvad er der nok på forsiden?', 'båd bil tog'],
  ['Bogen hedder »Hop, kvæk og plask«. Hvem handler bogen nok om?', 'frø får egern']]));

/* ================================================= læse og skrive ord (trin 8) */
add('G1-882', 'skift', 8, 'lus:l:h hus,bus,is mål:m:b bål,bil,måne ham:h:k kam,hat,kat stil:i:o stol,sol,ske sal:a:o sol,sæl,sok kat:k:h hat,kam,hane lam:a:i lim,lama,ris ros:o:i ris,rose,is ro:r:k ko,ring,kat løs:ø:å lås,løg,gås sko:o:y sky,sok,stol'
  .split(/ (?=\S+:)/).map((x) => { const [a, b] = x.split(' '), [ord, ud, ind] = a.split(':'); return { skift: [ord, ud, ind], kind: /[aeiouyæøå]/.test(ud) ? 'midt' : 'først', pics: b.split(',') }; }));
const to = (s) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, opts: [ok, ...no], kind: /[lr]$/.test(ok) ? 'lr' : 'andet', groot: 1 }; });
/* only pairs to choose from: stol does begin with s too */
add('G1-715', 'to', 0, to('træ:tr,st,kr krone:kr,tr,br brev:br,bl,kr fly:fl,kl,bl frø:fr,fl,kr blomst:bl,br,fl trappe:tr,st,kr klokke:kl,kr,bl stol:st,sl,sn kniv:kn,kr,sn sko:sk,st,sn snegl:sn,sl,st slange:sl,sn,sk spand:sp,st,sk'));
const dele = (s) => s.split(', ').map((l) => { const [b, ...p] = w(l); return { ruder: b.split('-'), kind: b.split('-').length > 2 ? 'tre' : 'to', pics: p }; });
add('G1-331', 'dele', 8, dele('to-mat tomat tog telt, ro-bot robot rose raket, ba-nan banan bamse bus, ka-nin kanin kat kane, lam-pe lampe lama lam, mas-ke maske måne myre, trak-tor traktor tromme træ, ka-mel kamel kat kanin, e-le-fant elefant egern æble, a-na-nas ananas abe and, som-mer-fugl sommerfugl sofa sol'));
const skriv = (kind, s) => w(s).map((p) => ({ pic: p, kind, write: p, boxes: p.length }));
add('G1-301', 'ruder', 8, [...skriv('tre', 'bil sol mus hus bus kam lim kat hat'), ...skriv('fire', 'stol gris glas sten saks mælk skål')]);

/* ================================================= håndskrift: where a letter stands on the lines */
add('K-238', 'linje', 0, [['nedad', 'g j p y'], ['opad', 'l h k b f'], ['stue', 'a n e s']].flatMap(([k, s]) => w(s).map((b) => ({ kind: k, bogstav: b, opts: ['på linjen', 'for højt', 'for lavt'] }))));

const af = (kind, s) => s.split(', ').map((l) => { const p = w(l); return { kind, ord: p[0], opts: p }; });
add('K-311', 'afskrift', 0, [...af('mangler', 'blomst blomt bomst, trappe trape rappe, gaffel gafel gaffl, pensel pesel pensl'), ...af('byttet', 'skole sloke skloe, krone korne kroen, fisk fiks fsik, hest hets hset')]);

/* ================================================= vokaler med flere lyde (trin 11) */
add('G1-170', 'ord', 8, velg('rose ros rosa, måne mål mane, hane han hale, pose pas pote, lampe lama lam, kane kan kone, maske mase mave, krone kone kro, høne høre hø, myre mur mure, næse næste nå').map((x) => ({ ...x, kind: 'to' })));
add('G1-729', 'laengde', 0, ['hus kat bus', 'sol sok hest', 'bil fisk bold', 'sten telt kop', 'pose kost hund', 'gris ring hat', 'ben seng tand', 'måne klokke lampe', 'rose trappe nisse', 'lås kam ost', 'stol bænk kop', 'krone hammer tromme', 'skib fisk sok'].map((x) => ({ kind: 'lang', pics: w(x) })));
const HUS2 = ['sit navn', 'en anden lyd'];
const vok = (i, s) => w(s).map((x) => { const m = /^(\S*)\[(\S)\](\S*)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind: ['navn', 'anden'][i], vok: [m[1], m[2], m[3]], opts: [HUS2[i], HUS2[1 - i]], fast: HUS2 }; });
add('G1-184', 'hus', 11, [...vok(0, 'b[i]l s[o]l st[e]n gr[i]s r[o]se sk[e] kr[o]ne b[e]n'), ...vok(1, 'f[i]sk r[i]ng k[o]p s[o]k h[e]st t[e]lt s[e]ng [o]st')]);
const dob = (kind, s) => s.split(' ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*)$/.exec(x), a = m[2][0]; return { pic: m[1] + m[2] + m[3], kind, hull: [m[1], m[3]], opts: [m[2], m[2].length > 1 ? a : a + a], fast: [a, a + a], groot: 1 }; });
add('G1-806', 'dobbelt', 11, [...dob('to ens', 'tro[mm]e klo[kk]e tra[pp]e ha[mm]er ga[ff]el du[kk]e ja[kk]e'), ...dob('en', 'næ[s]e må[n]e ro[s]e ha[n]e kro[n]e po[s]e va[s]e')]);

/* ================================================= blødt d, ng, nk og de små ord (trin 13) */
const DD = ['hårdt d', 'blødt d'];
add('G1-183', 'd', 0, [['hårdt', 'dør dåse drage delfin due'], ['blødt', 'brød grød pude gulerod fod blad båd']].flatMap(([k, s]) => w(s).map((p) => ({ pic: p, kind: k, opts: [k + ' d', DD.find((x) => x !== k + ' d')], fast: DD }))));
const HULL = (fast) => (s) => s.split(' ').map((x) => { const m = /^(\S*)\[(\S+)\](\S*)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind: m[2], hull: [m[1], m[3]], opts: [m[2], ...fast.filter((v) => v !== m[2])], fast, groot: 1 }; });
add('G1-706', 'ng-nk', 13, HULL(['ng', 'nk', 'n'])('ri[ng] se[ng] ta[ng] sla[ng]e fi[ng]er tu[ng]e gy[ng]e bæ[nk] ski[nk]e bana[n] kani[n] delfi[n] pingvi[n]'));
const lille = (kind, l) => l.map(([z, o]) => ({ kind, setn: z, opts: w(o) }));
add('G1-728', 'smaaord', 13, [
  ...lille('g', [[['Storm gemmer', 'bag en dør.'], 'sig at hvem'], [['Noa vil', 'med på tur.'], 'også mig hvem'], [['Jeg er væk. Kan du finde', '?'], 'mig at også'], [['Hej, Ida! Jeg har en gave til', '.'], 'dig at også'], [['Min lillebror kan', 'løbe.'], 'også af mig'], [['Katten gemmer', 'under min seng.'], 'sig af at']]),
  ...lille('a', [[['Mit hus er lavet', 'sten.'], 'af at også'], [['Jeg kan lide', 'spille bold.'], 'at af mig'], [['Bo faldt ned', 'en stol.'], 'af at dig'], [['Vi skal lære', 'svømme.'], 'at af sig'], [['', 'har spist min bolle?'], 'Hvem Også At'], [['', 'er han i den blå trøje?'], 'Hvem At Af']])]);
add('G1-723', 'diktat', 8, [...kinds('en', [['gul', 'Solen er gul.'], ['bil', 'Bussen holder bag en bil.'], ['mel', 'Der skal mel i dejen.'], ['pil', 'Følg den røde pil.'], ['lim', 'Jeg mangler lim til min tegning.'], ['sæl', 'Der ligger en sæl på stranden.']]), ...kinds('to', [['male', 'Jeg vil male et skib.'], ['løbe', 'Skal vi løbe om kap?'], ['læse', 'Alma kan læse.'], ['rose', 'Der er en rose i haven.'], ['pose', 'Kom det i en pose.'], ['måne', 'Jeg kan se en måne.']])]
  .map(({ kind, 0: a, 1: z }) => ({ says: `Skriv ordet: ${a}. ${z} Skriv: ${a}.`, kind, write: a, wit: 1 })));

/* ================================================= sætninger (trin 14) */
add('G1-718', 'stort', 14, kinds('s', ['Alma har en ny hue.', 'Vi leger i haven.', 'Ali sover.', 'Her er min kat.', 'Bo læser en bog.', 'Bussen er sen.', 'Jeg kan lide suppe.', 'Ida har en bold.'].map((s) => ({ opts: [s, s[0].toLowerCase() + s.slice(1), s.slice(0, -1)] }))));
const RF = ['rigtigt', 'forkert'];
const sandt = (k, l) => l.map(([r, z]) => ({ kind: k, rad: w(r), tekst: [z], opts: [k, RF.find((x) => x !== k)], fast: RF }));
add('G1-341', 'passer', 14, [
  ...sandt('rigtigt', [['hest kat hund', 'Hesten er først.'], ['kat ko kat', 'Koen er i midten.'], ['bold bold sol', 'Der er to bolde.'], ['hus bil hat', 'Hatten er sidst.']]),
  ...sandt('forkert', [['frø gris mus', 'Musen er først.'], ['mus mus kat', 'Der er tre mus.'], ['hue sok hat', 'Sokken er sidst.'], ['æble banan æble', 'Der er to bananer.']])]);
add('G1-350', 'mangler', 14, kinds('w', [
  [['Min fugl kan', '.'], 'flyve læse cykle'], [['Om natten ligger jeg i en', '.'], 'seng kop sok'], [['Når det regner, bliver jeg', '.'], 'våd tør gul'], [['Vi får', 'fra en ko.'], 'mælk æg fisk'],
  [['Hønen lægger', '.'], 'æg mælk uld'], [['Jeg klipper med en', '.'], 'saks pen bold'], [['Jeg drikker vand af et', '.'], 'glas tæppe reb'], [['Ilden er meget', '.'], 'varm våd sur'], [['Fisken svømmer i', '.'], 'vand sengen træet'], [['Jeg sparker til en', '.'], 'bold seng hat'], [['Hesten spiser', '.'], 'græs sko tøj'], [['En hund kan', '.'], 'løbe læse synge']].map(([s, o]) => ({ setn: s, opts: w(o) }))));
const SP = ['Hvem', 'Hvad', 'Hvor'];
add('G1-353', 'hv', 14, [
  ...kinds('Hvem', [['sover på sofaen?', 'Min lillebror.'], ['læser højt?', 'Vores lærer.'], ['har min hue på?', 'Det har Ali.'], ['kommer først i mål?', 'Det gør Freja.']]), ...kinds('Hvad', [['spiser du?', 'En pære.'], ['har du i din taske?', 'Min madpakke.'], ['tegner Ali?', 'En drage.'], ['står der på skiltet?', 'Stop.']]),
  ...kinds('Hvor', [['er min bold?', 'Under din seng.'], ['bor Alma?', 'I et gult hus.'], ['ligger min hue?', 'På bordet.'], ['holder bussen?', 'Ved skolen.']])].map((x) => ({ kind: x.kind, spoerg: [x[0], x[1]], opts: [x.kind, ...SP.filter((v) => v !== x.kind)], fast: SP })));

/* ================================================= små historier (trin 14) */
add('G1-400', 'bagefter', 14, kinds('t', [
  [['Det regner. Alma har ikke støvler på.', 'Hun hopper lige ned i en pyt.'], ['Hun bliver våd om fødderne.', 'Hun tager støvlerne af.', 'Hendes sokker er helt tørre.']],
  [['Ali bygger et højt tårn.', 'Tårnet vipper. Han lægger en klods mere på.'], ['Tårnet vælter.', 'Ali finder klodserne frem.', 'Ali har ikke bygget noget.']],
  [['Ida er sulten. Hun smører en mad', 'og finder et glas.'], ['Hun spiser.', 'Hun finder smørret frem.', 'Hun er mæt, før hun spiser.']],
  [['Leo vil læse en bog i sengen.', 'Men der er for mørkt.'], ['Han tænder lampen.', 'Han slukker lampen.', 'Han læser i mørket.']],
  [['Katten ser en mus. Den ligger helt stille.', 'Så hopper den.'], ['Musen løber ned i et hul.', 'Katten leder efter en mus.', 'Katten har ikke set en mus.']],
  [['Omar puster en ballon op.', 'Den bliver større og større. Omar stopper ikke.'], ['Ballonen springer.', 'Ballonen er helt flad.', 'Omar finder en ballon.']]].map(([tekst, opts]) => ({ tekst, opts }))));
/* krono: the order in which things happened; the card never prints it (the sentences are mixed) */
const del = (kind, q, l) => l.map((o) => ({ kind, q, opts: o, krono: kind === 'først' ? [o[0], o[1], o[2]] : [o[1], o[2], o[0]] }));
add('G1-401', 'foerst-sidst', 14, [
  ...del('først', 'Hvad sker først?', [['Bo bager en kage.', 'Kagen er færdig.', 'Vi spiser kagen.'], ['Jeg får en gave.', 'Jeg åbner gaven.', 'Jeg leger med bilen fra gaven.'], ['Vi venter på bussen.', 'Vi stiger på bussen.', 'Vi stiger af ved skolen.'], ['Ægget ligger i reden.', 'Der kommer hul i ægget.', 'Ungen flyver fra reden.']]),
  ...del('sidst', 'Hvad sker til sidst?', [['Ida tager huen af.', 'Ida tager sin hue på.', 'Ida leger ude i sneen.'], ['Planten har en gul blomst.', 'Vi lægger et frø i jorden.', 'Der kommer et lille blad op.'], ['Ali hænger sin stjerne op.', 'Ali finder en saks.', 'Ali klipper en stjerne.'], ['Vi er hjemme igen.', 'Vi pakker en taske.', 'Vi går i skoven.']])]);
add('G1-739', 'svar', 14, [
  ...kinds('hvad', [[['Omar og Alma er i skoven. Alma finder en stor sten.', 'Omar finder en kogle.'], 'Hvad finder Omar?', ['en kogle', 'en sten', 'en kniv']], [['Zara får en bog. Den handler om en haj.', 'Hendes bror får en bold.'], 'Hvad får Zara?', ['en bog', 'en bold', 'en haj']], [['Leo laver en drage af papir.', 'Hans søster maler en kat.'], 'Hvad laver Leo?', ['en drage', 'en kat', 'en bold']], [['Det er koldt. Ida tager en hue på.', 'Hendes bror tager vanter på.'], 'Hvad tager Ida på?', ['en hue', 'vanter', 'sko']], [['Musen vil have mad. Den ser et brød og en ost.', 'Den tager osten og løber.'], 'Hvad tager musen?', ['osten', 'brødet', 'mælken']], [['Vi har en kat. Den hedder Max.', 'Max kan lide fisk, men ikke ost.'], 'Hvad kan Max lide?', ['fisk', 'ost', 'katte']]]),
  ...kinds('hvor eller hvem', [[['Ida leder efter sin cykel. Den er ikke i skuret.', 'Den står bag huset.'], 'Hvor er cyklen?', ['bag huset', 'i skuret', 'på skolen']], [['Klassen laver suppe. Ali kommer salt i.', 'Mia finder glas frem.'], 'Hvem kommer salt i?', ['Ali', 'Mia', 'ingen']], [['Mor vasker bilen. Emil hjælper.', 'Farfar laver mad til alle.'], 'Hvem laver mad?', ['farfar', 'mor', 'Emil']], [['Klassen er på tur. De spiser ved en sø.', 'Bagefter leger de i skoven.'], 'Hvor spiser de?', ['ved en sø', 'i skoven', 'i klassen']], [['Noa har tabt en nøgle. Den er ikke i lommen.', 'Den ligger under en stol.'], 'Hvor er nøglen?', ['under en stol', 'i lommen', 'i døren']], [['Omar og Ida spiller bold. Ida skyder.', 'Bolden rammer Omar på foden.'], 'Hvem skyder?', ['Ida', 'Omar', 'læreren']]])].map((x) => ({ kind: x.kind, tekst: x[0], q: x[1], opts: x[2] })));
add('G1-582', 'foelelse', 14, kinds('f', [
  [['Det er mørkt. Bo hører en lyd.', 'Han gemmer sig under dynen.'], ['bange', 'glad', 'stolt']], [['Storm har taget Zaras bold.', 'Zara råber og tramper i gulvet.'], ['vred', 'glad', 'træt']],
  [['Leos bedste ven er flyttet.', 'Leo græder lidt.'], ['ked af det', 'glad', 'stolt']], [['Alma kan cykle helt alene!', 'Hun smiler og råber: »Jeg klarede det!«'], ['stolt', 'bange', 'vred']],
  [['I morgen skal Amir på tur. Han tæller timerne.', 'Han kan næsten ikke sidde stille.'], ['spændt', 'vred', 'ked af det']], [['Klokken er mange. Ida gaber.', 'Hun kan ikke holde øjnene åbne.'], ['træt', 'vred', 'bange']]].map(([tekst, opts]) => ({ tekst, opts }))));

/* ================================================= vi skriver selv */
add('G1-730', 'mellemrum', 14, kinds('m', [['Jeg har en bold.', 'Jeg haren bold.', 'Jegharen bold.'], ['Vi leger i skoven.', 'Vileger i skoven.', 'Vi legeri skoven.'], ['Bo bager en kage.', 'Bo bageren kage.', 'Bobager enkage.'], ['Min kat er i træet.', 'Min kater i træet.', 'Minkat er itræet.'], ['Leo læser en bog.', 'Leo læseren bog.', 'Leolæser en bog.'], ['Ida har en ny taske.', 'Ida haren ny taske.', 'Idahar en nytaske.']].map((opts) => ({ opts }))));
add('G1-742', 'ret', 14, [...kinds('stort', [['vi leger ude.', 'Vi leger ude.'], ['jeg er sulten.', 'Jeg er sulten.'], ['ida har en kat.', 'Ida har en kat.'], ['min bil er gul.', 'Min bil er gul.']]), ...kinds('punktum', [['Han har en bil', 'Han har en bil.'], ['Vi spiser nu', 'Vi spiser nu.'], ['Solen er varm', 'Solen er varm.'], ['Jeg kan hoppe', 'Jeg kan hoppe.']])].map((x) => ({ kind: x.kind, tekst: [x[0]], write: x[1], wit: 2 })));
const sed = (kind, q, l) => l.map(([a, b, ok, no], i) => ({ kind, q, tekst: [a, b], opts: [ok, ...no], at: (kind === 'til' ? [0, 1, 2, 1, 2] : [1, 2, 0, 2, 1])[i] }));
add('G1-741', 'seddel', 14, [
  ...sed('til', 'Hvem er sedlen til?', [['Hej Mia! Jeg er ude med Ali.', 'Hilsen Ida', 'Mia', ['Ali', 'Ida']], ['Hej farmor! Omar og jeg vasker bilen.', 'Hilsen Leo', 'farmor', ['Omar', 'Leo']], ['Hej Alma! Bo og jeg er i haven.', 'Hilsen Amir', 'Alma', ['Bo', 'Amir']], ['Hej Leo! Zara og jeg kommer klokken to.', 'Hilsen Noa', 'Leo', ['Zara', 'Noa']], ['Hej Viggo! Karla og jeg har lavet suppe til dig.', 'Hilsen Emil', 'Viggo', ['Karla', 'Emil']]]),
  ...sed('fra', 'Hvem har skrevet sedlen?', [['Hej Storm! Jeg er hjemme hos Alma.', 'Hilsen Zara', 'Zara', ['Storm', 'Alma']], ['Hej Ali! Du må låne min bold. Mia har den.', 'Hilsen Amir', 'Amir', ['Ali', 'Mia']], ['Hej Noa! Leo og jeg er på legepladsen.', 'Hilsen Ida', 'Ida', ['Noa', 'Leo']], ['Hej Karla! Jeg er ude med Omar.', 'Hilsen Emil', 'Emil', ['Karla', 'Omar']], ['Hej Mia! Tak for hjælpen. Ali er også glad.', 'Hilsen Leo', 'Leo', ['Mia', 'Ali']]])]);

/* ================================================= fakta */
const TX = ['historie', 'fagtekst'];
const slags = (k, l) => l.map(([head, tekst]) => ({ kind: k, head, tekst, opts: [k, TX.find((x) => x !== k)], fast: TX }));
add('G1-744', 'slags', 15, [
  ...slags('historie', [['Bjørnen, der var bange', ['»Hjælp mig!« råber bjørnen.', 'Musen giver den et kram.']], ['Frøens nye hat', ['Frøen går i butikken.', '»Jeg vil have en rød hat,« siger den.']], ['Koen i båden', ['Koen sejler ud på søen.', 'Den synger for fiskene.']], ['Myrens tur', ['Myren pakker en lille taske.', '»Farvel!« råber den.']]]),
  ...slags('fagtekst', [['Bjørnen', ['Bjørnen bor i skoven.', 'Den spiser bær og fisk.']], ['Frøen', ['Frøen lægger sine æg i vand.', 'Den har lange bagben.']], ['Koen', ['Koen spiser græs.', 'Vi får mælk fra koen.']], ['Myren', ['Myren har seks ben.', 'Mange myrer bor sammen i en tue.']]])]);
add('G1-745', 'svar', 15, kinds('f', [
  [['Et får har tyk uld. Det spiser græs.', 'Fårets unger hedder lam.'], 'Hvad hedder ungerne?', ['lam', 'uld', 'græs']], [['En ugle sover om dagen. Den flyver om natten.', 'Den spiser mus.'], 'Hvornår sover uglen?', ['om dagen', 'om natten', 'hele tiden']],
  [['En vild kanin har lange ører. Den spiser græs.', 'Den graver et hul og bor der.'], 'Hvor bor kaninen?', ['i et hul', 'i et træ', 'i græsset']], [['En bi har fire vinger. Den laver honning.', 'Mange bier bor sammen.'], 'Hvor mange vinger har en bi?', ['fire', 'to', 'mange']],
  [['Sælen er god til at svømme. Den spiser fisk.', 'Tit ligger den på en sten og hviler.'], 'Hvad spiser sælen?', ['fisk', 'sten', 'græs']], [['Rådyret spiser græs og urter.', 'Om vinteren spiser det også knopper fra træerne.'], 'Hvad får rådyret fra træerne?', ['knopper', 'urter', 'bær']], [['Pindsvinet har pigge. Det spiser biller og snegle.', 'Om vinteren sover det.'], 'Hvad spiser pindsvinet?', ['biller', 'græs', 'pigge']], [['En hest kan sove, mens den står op.', 'Hestens unge hedder et føl.'], 'Hvad hedder hestens unge?', ['et føl', 'en kalv', 'et lam']], [['Edderkoppen har otte ben. Mange laver et net.', 'I nettet fanger de fluer.'], 'Hvad fanger de i nettet?', ['fluer', 'ben', 'fisk']], [['Egernet bor i skoven. Om efteråret gemmer det nødder.', 'Dem spiser det om vinteren.'], 'Hvornår gemmer egernet nødder?', ['om efteråret', 'om vinteren', 'om natten']]].map(([tekst, q, opts]) => ({ tekst, q, opts }))));
add('G1-746', 'overskrift', 15, kinds('o', [
  [['Vi får mælk fra koen. Af mælken laver vi ost.', 'Vi laver også smør af den.'], ['Mad af mælk', 'Koen sover', 'Sådan bager vi']], [['En cykel har to hjul. Den har bremser og lys.', 'Brug hjelm, når du cykler.'], ['Cyklen', 'Bilen', 'Min hjelm er ny']],
  [['En myre er lille, men stærk.', 'Mange myrer bor sammen i en tue.'], ['Myren', 'Edderkoppen', 'Et stort træ']], [['Nogle fugle bliver her hele vinteren.', 'De spiser frø og bær.'], ['Fugle om vinteren', 'Fugle på vej mod syd', 'Sådan laver vi suppe']],
  [['Tænderne børster vi morgen og aften.', 'Vi bruger lidt tandpasta og en blød børste.'], ['Sådan børster vi tænder', 'Sådan vasker vi tøj', 'En bange tand']], [['Æbler er røde, gule eller grønne.', 'De vokser på træer. Der er små kerner i dem.'], ['Æblet', 'Bananen', 'Sådan laver vi saft']]].map(([tekst, opts]) => ({ tekst, opts }))));
add('G1-970', 'skilt', 15, kinds('s', [
  ['Udgang', ['Her kan du gå ud.', 'Her kan du få mad.', 'Her må du ikke løbe.']], ['Sko af!', ['Tag dine sko af.', 'Her får du nye sko.', 'Tag dine sko på.']], ['Åben', ['Du kan gå ind nu.', 'Du kan ikke gå ind nu.', 'Du skal gå hjem.']], ['Is 10 kr.', ['Her kan du købe en is.', 'Her er det koldt.', 'Her er der ti børn.']],
  ['Kun cykler', ['Her må du cykle.', 'Her må biler køre.', 'Her kan du købe en bil.']], ['Vask hænder!', ['Brug vand og sæbe.', 'Tag dine vanter på.', 'Her må du bade.']], ['Ingen hunde', ['En hund må ikke komme med.', 'Her bor en hund.', 'Pas på hunden.']], ['Bank på', ['Slå på døren, før du går ind.', 'Gå bare ind.', 'Døren er malet.']]].map(([skilt, opts]) => ({ skilt, opts }))));

/* ================================================= ordene betyder noget */
add('G1-307', 'modsat', 15, kinds('m', w('gammel:ny,fin,lang våd:tør,kold,blød lang:kort,høj,tynd fuld:tom,stor,tung tyk:tynd,rund,blød åben:lukket,stor,ny glad:trist,sød,ny hurtig:langsom,stærk,let hård:blød,kold,stor ren:snavset,ny,våd').map((x) => { const [a, ...o] = x.split(/[:,]/); return { ord: a, opts: o }; })));
add('G2-651', 'faelles', 15, kinds('f', [['bukser jakke trøje', 'tøj dyr møbler'], ['hest får gris', 'dyr frugt tøj'], ['æble banan pære', 'frugt tøj dyr'], ['bord stol seng', 'møbler værktøj tøj'], ['hammer sav skruetrækker', 'værktøj møbler frugt'], ['hue sok kjole', 'tøj møbler værktøj'], ['appelsin blomme kiwi', 'frugt dyr møbler'], ['ræv ko bjørn', 'dyr værktøj frugt']].map(([r, o]) => ({ rad: w(r), opts: w(o) }))));
const flere = (s) => w(s).map((x) => x.split(':'));
add('K-302', 'flere', 15, [...kinds('en', flere('bil:biler:bilerne båd:både:bådene stol:stole:stolene kat:katte:kattene sok:sokker:sokkerne ring:ringe:ringene').map((o) => ({ pic: o[0], ganger: 1, opts: o }))),
  ...kinds('flere', flere('bold:bolde:bolden hue:huer:huen hund:hunde:hunden hest:heste:hesten kop:kopper:koppen hat:hatte:hatten ko:køer:koen seng:senge:sengen').map(([a, b, c]) => ({ pic: a, ganger: 3, opts: [b, a, c] })))]);
add('K-288', 'en-et', 0, [['en', ['bil hus træ', 'hat glas lam', 'sofa tog tæppe', 'fisk æble telt', 'ring brev får']], ['et', ['hus stol bold', 'træ kat bus', 'lam frø bjørn', 'tog raket bil', 'brev pensel sok', 'æble banan pære', 'fly pingvin hest', 'glas gaffel ring', 'bord lampe stol', 'telt lampe hat']]].flatMap(([k, l]) => l.map((x) => ({ tag: k, kind: k, pics: w(x) }))));

/* ================================================= leg med sproget */
add('G1-003', 'gaade', 15, kinds('g', [
  [['Jeg har fire ben, men jeg kan ikke gå.', 'Du sidder på mig, når du spiser.'], 'stol hest bord'], [['Jeg har to hjul.', 'Du skal træde, for at jeg kan køre.'], 'cykel bil tog'], [['Jeg er rund og flad.', 'Der ligger mad på mig.'], 'tallerken bold glas'],
  [['Jeg bor i vandet.', 'Jeg har ingen ben, men jeg har finner.'], 'fisk frø and'], [['Jeg er gul.', 'Du skal pille mig, før du spiser mig.'], 'banan ost sol'], [['Jeg har blade, men jeg er ikke en bog.', 'En fugl kan bo i mig.'], 'træ bog hus'],
  [['Jeg har tænder, men jeg spiser ikke.', 'Du bruger mig til dit hår.'], 'kam sav løve'], [['Jeg er hvid og blød.', 'Du lægger dit hoved på mig om natten.'], 'pude måne æg'], [['Jeg har en lang snabel', 'og store ører.'], 'elefant giraf kanin'], [['Jeg er meget langsom.', 'Jeg bærer mit hus på ryggen.'], 'snegl myre mus']].map(([tekst, p]) => ({ tekst, pics: w(p) }))));
add('G1-006', 'hilsen', 15, kinds('h', [
  [['Noah bliver syv år i dag.'], ['Tillykke med fødselsdagen!', 'God bedring!', 'God tur!']], [['Karla er syg og ligger i sengen.'], ['God bedring!', 'God jul!', 'Tillykke!']], [['Vores lærer har hjulpet os hele året.'], ['Tak for hjælpen!', 'God bedring!', 'Tillykke med fødselsdagen!']],
  [['Amir skal ud at rejse med toget.'], ['God tur!', 'Godnat!', 'God jul!']], [['Det er den 24. december.'], ['God jul!', 'God sommer!', 'God tur!']], [['Skolen slutter, og solen skinner.'], ['God sommer!', 'God jul!', 'God bedring!']]].map(([tekst, opts]) => ({ tekst, opts, q: 'Hvad skal der stå på kortet?' }))));
const prog = (kind, l) => l.map(([rows, q, opts]) => ({ kind, tekst: rows, q, opts }));
add('G1-007', 'program', 15, [
  ...prog('hvad', [[['Kl. 9 Sang', 'Kl. 10 Leg', 'Kl. 11 Mad'], 'Hvad sker klokken 10?', ['leg', 'sang', 'mad']], [['Kl. 12 Saft og boller', 'Kl. 13 Teater', 'Kl. 14 Dans'], 'Hvad sker klokken 14?', ['dans', 'teater', 'saft og boller']], [['Kl. 15 Kage', 'Kl. 16 Bål', 'Kl. 17 Digt'], 'Hvad sker klokken 15?', ['kage', 'bål', 'digt']]]),
  ...prog('bagefter', [[['Kl. 10 Teater', 'Kl. 11 Boldspil', 'Kl. 12 Mad'], 'Hvad kommer lige efter boldspil?', ['mad', 'teater', 'sang']], [['Kl. 13 Digt', 'Kl. 14 Sang', 'Kl. 15 Leg'], 'Hvad kommer lige efter digtet?', ['sang', 'leg', 'mad']], [['Kl. 9 Sang', 'Kl. 10 Dans', 'Kl. 11 Saft'], 'Hvad kommer lige efter dansen?', ['saft', 'sang', 'leg']]])]);

/* a form of three or four cards takes one card of each kind: a kind that may come twice is split in two */
const TWICE = { 'K-302': ['flere'], 'G1-738': ['raekke'], 'G1-732': ['foerste', 'anden'] };
for (const [type, ks] of Object.entries(TWICE)) for (const k of ks) D.filter((x) => x.type === type && x.kind === k).forEach((x, i) => { x.kind = k + (i % 2 ? ' b' : ' a'); });
/* the right answer stands in every place within a kind, so a form has it in several places; a fixed order (fast) keeps its own places */
const nth = {}, ks = {}; for (const x of D) { const all = x.pics || x.opts; if (x.write || x.fast || x.krono || x.at !== undefined) continue; const t = x.type + x.les, k = t + x.kind; ks[t] = ks[t] || []; if (!ks[t].includes(k)) ks[t].push(k); nth[k] = nth[k] === undefined ? ks[t].indexOf(k) : nth[k] + 1; x.at = nth[k] % all.length; }
/** an open part: the child writes or tells, the teacher looks with the points of rubrics/da.json */
const WRITE = {
  'G1-737': [['vis:ting', 'Vælg en ting i klassen eller i din taske. Vis den, og fortæl: Hvad er det? Hvad bruger man den til? Hvorfor valgte du netop den?'], ['vis:fund', 'Find noget ude i skolegården. Vis det, og fortæl: Hvad er det? Hvor fandt du det? Hvorfor valgte du netop det?']],
  'K-239': [['af:cykel', 'Skriv de to sætninger af på linjerne: Viggo har en ny cykel. Den er grøn og gul.'], ['af:kylling', 'Skriv de to sætninger af på linjerne: Maja har en lille kylling. Den er gul og sød.']],
  'G1-708': [['videre:egern', 'Et egern finder en hue i skoven. Hvad sker der så? Skriv to eller tre sætninger.'], ['videre:and', 'En and går ind i en butik. Hvad sker der så? Skriv to eller tre sætninger.']],
  'G1-692': [['sig:sky', 'Sig digtet »Den lille sky«. Du må gerne lave bevægelserne til.'], ['sig:remse', 'Vælg en remse, du kan uden at kigge. Sig den, og lav bevægelser til.']],
};
module.exports = { ITEMS: D, WRITE };
