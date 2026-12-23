/**
 * _nl-units-1-checks-data.js: the cards of the bloktoetsen taal groep 3 (Daily Teaching System, batch nl-units-1, 2026-12-22).
 * The worksheets of these units are whole-page tasks, so each type gives the unit check cards of its own: one task a card, one
 * right answer, wrong answers that are mistakes six-year-olds make. Written for these checks; nothing here stands on a worksheet.
 *
 *   add(type, tag, n, items)   tag: the lesson of the card (lists/nl.json onlyHtmlLesson: data-nl)
 *                              n: the stap of the letter order (scripts/readers/scope.nl.js) a child must know to read it alone;
 *                                 0 = the child reads nothing but single letters
 *     kind   the kind of task: a form takes one of each kind (kindOnly nk, mixKinds)
 *     pic    the picture the card is about       tag   a letter to look at          mot   a printed word
 *     zin    [before, after] a sentence with an open place for a word;   gat  [before, after] a word with an open place for letters
 *     tekst  the sentences of a short text       q     a question the child reads
 *     blok   the klanken in boxes, to blend      van   [from, to]: the klank to change
 *     pics   picture words, the right one first  opts  words, the right one first;  vast  a fixed order of the options
 *     write  the answer the child writes         boxes the number of letter boxes;  says  what the teacher reads aloud
 */
'use strict';
const D = [];
const add = (type, tag, n, list) => { for (const it of list) D.push({ type, les: tag, n, ...it }); };
const w = (s) => s.split(' ');

/* ================================================= eerste letters: i, k, m, aa, s, v, e, r (stap 2) */
const hoor = (kind, list) => list.map((l) => ({ tag: kind, kind, pics: w(l) }));
add('G1-681', 'i-k', 0, [
  ...hoor('i', ['kip aap boom', 'ring roos zon', 'vinger tafel bal', 'kikker schaap hond', 'spin krab slee', 'vis haan peer', 'vlinder maan hoed', 'spin mand jas', 'kip uil raam', 'ring stoel mes']),
  ...hoor('k', ['kam bal voet', 'boek tent roos', 'sok zon pet', 'koe muis geit', 'hek bed huis', 'kat hond ster', 'slak maan aap', 'klok lamp raam', 'kaas brood ei', 'broek jas muts', 'kip vis uil'])]);
const DOOS = ['2', '3', '4'];
const hak = (s) => s.split(' ').map((x) => { const [p, k] = x.split(':'); return { pic: p, kind: 'k' + k, opts: [k, ...DOOS.filter((d) => d !== k)], vast: DOOS, hokjes: 1, naast: 1 }; });
add('G1-312', 'hakken', 0, hak('koe:2 aap:2 uil:2 oog:2 vis:3 maan:3 boek:3 zon:3 spin:4 slak:4 trap:4 klok:4 oor:2 bij:2 bed:3 roos:3 beer:3 kast:4 ster:4 step:4'));
const eerste = (s) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, kind: ok, opts: [ok, ...no], groot: 1 }; });
add('G1-684', 's-v', 0, eerste('sok:s,m,k soep:s,v,i ster:s,k,aa step:s,m,v slee:s,i,k vork:v,m,s voet:v,s,m vos:v,k,i vogel:v,s,k vuur:v,i,s veer:v,m,i slak:s,m,v spin:s,k,v stoel:s,i,m slang:s,v,k vlinder:v,s,m vis:v,k,m'));
const lees = (s) => s.split(', ').map((l) => { const p = w(l); return { mot: p[0], kind: 'w', pics: p }; });
// five words with these letters only: a fixed row each, so that the right pictures stand in different places
add('G1-686', 'e-r', 2, [['raam', 'maan raam vaas'], ['kaas', 'vaas sok kaas'], ['vaas', 'vaas raam boek'], ['vis', 'mes voet vis'], ['mes', 'net mes vis']]
  .map(([m, r]) => ({ mot: m, kind: 'w', pics: [m, ...w(r).filter((x) => x !== m)], vast: w(r) })));

/* ================================================= nieuwe letters: oo, n, p, t, ee, b, oe, a (stap 4) */
add('G1-688', 'oo-n', 0, eerste('roos:oo,e,k brood:oo,aa,e oog:oo,s,i neus:n,m,v nest:n,m,k noot:n,m,s doos:oo,i,aa boom:oo,e,aa net:n,k,m').map((x) => ({ ...x })));
const plak = (s) => s.split(', ').map((l) => { const [b, ...p] = w(l); return { blok: b.split('-'), kind: b.split('-')[1].length > 1 ? 'lang' : 'kort', pics: p, px: 44 }; });
add('G1-312', 'plakken', 4, plak('p-e-n pen net mes, n-e-t net mes pen, m-e-s mes pen net, k-i-p kip pen mes, m-aa-n maan kaas vaas, k-aa-s kaas vaas maan, v-aa-s vaas maan kaas, n-oo-t noot kaas maan'));
const kies = (s) => s.split(', ').map((l) => { const p = w(l); return { pic: p[0].replace(/\W/g, ''), kind: 'w', opts: p }; });
add('G1-691', 'ee-b', 4, kies('boom boot room, boot boom boek, pet pen net, net nek pet, kam kan kat, kat kam kap, boek boot koek, voet boet vee, been teen boom, tas tak kas, pan pen kan, mes mis mees, maan man baan, kaas kas baas, vaas kaas vat, raam ram raap, roos boos room, vis mis vat, aap aan raap, noot boot noem'));
const zinplaat = (kind, l) => l.map(([z, ...p]) => ({ tekst: [z], kind, pics: p }));
add('G1-693', 'oe-a', 4, zinplaat('z', [
  ['ik roep een koe.', 'koe', 'slak', 'eend'], ['ik tik aan het raam.', 'raam', 'bed', 'deur'], ['ik pak soep.', 'soep', 'ei', 'taart'], ['ik roep een aap.', 'aap', 'hond', 'uil'], ['ik eet soep.', 'soep', 'taart', 'ei'],
  ['ik pak een pan.', 'pan', 'deur', 'bed'], ['mam eet kaas.', 'kaas', 'ei', 'taart'], ['pap neemt een boek.', 'boek', 'pan', 'kam'], ['er is een boot.', 'boot', 'bus', 'step'], ['ik roep een poes.', 'kat', 'hond', 'koe']].filter((x) => !/neemt/.test(x[0])).concat([['ik neem een boek.', 'boek', 'pan', 'kam']])));

/* ================================================= letters tot de kerst: d, z, ie, h, o, l, w, ij (stap 6) */
add('G1-694', 'd-z', 0, eerste('das:d,b,p doos:d,b,t duim:d,b,p deur:d,b,p draak:d,b,t zon:z,n,b zaag:z,b,m zwaan:z,b,n'));
const KLANK = (vast) => (s) => s.split(' ').map((x) => { const [p, ok] = x.split(':'); return { pic: p, kind: ok, opts: [ok, ...vast.filter((v) => v !== ok)], vast, groot: 1 }; });
add('G1-697', 'o-l', 0, KLANK(['o', 'oo', 'oe'])('vos:o zon:o rok:o pop:o sok:o boom:oo roos:oo brood:oo oog:oo noot:oo boek:oe koe:oe voet:oe stoel:oe'));
add('G1-330', 'mkm', 6, kies('bel bal wel, bal bel bak, pop pot top, rok rot sok, zon zoon ton, hek hok nek, vos vis los, kok kop bok, haan haak haar, riem rem raam, wiel wil wieg, sok zak son, boom boot boos, maan man haan, doos roos dos, roos doos room, pen pan pet, kam kan kap, mes mis mees, koe koek hoe').filter((x) => x.pic !== 'sok' && x.pic !== 'wiel'));
add('G1-309', 'rijm', 0, [['roos', 'doos', 'raam', 'boom'], ['sok', 'rok', 'soep', 'schoen'], ['boek', 'broek', 'boot', 'pen'], ['muis', 'huis', 'mug', 'kat'], ['hand', 'mand', 'haan', 'oog'], ['maan', 'haan', 'mes', 'ster'], ['beer', 'peer', 'bus', 'vis'], ['mes', 'fles', 'maan', 'brood'], ['slang', 'tang', 'slak', 'hek'], ['kaart', 'taart', 'kaas', 'boek'], ['jas', 'glas', 'juf', 'trui']]
  .map(([p, ...q]) => ({ pic: p, kind: 'r', pics: q, rijm: 1 })));

/* ================================================= laatste letters: u, j, g, ui, uu, f, ou, eu, ei, au (stap 9) */
const tegels = (s) => s.split(' ').map((x) => { const [p, l] = x.split(':'); return { pic: p, kind: 'w', tegels: l.split('-'), write: p, wit: 1 }; });
add('K-231', 'bouwen', 9, tegels('bus:s-u-b jas:s-a-j mug:g-m-u hek:k-h-e pen:n-e-p bal:l-b-a zon:n-z-o kip:i-p-k rok:k-r-o net:t-e-n'));
const LANG = { oo: ['o', 'oo'], o: ['o', 'oo'], aa: ['a', 'aa'], a: ['a', 'aa'] };
const gat2 = (s) => s.split(' ').map((x) => { const m = /^(\w*)\[(\w+)\](\w*)$/.exec(x); return { pic: m[1] + m[2] + m[3], kind: m[2].length > 1 ? 'lang' : 'kort', gat: [m[1], m[3]], opts: [m[2], ...LANG[m[2]].filter((v) => v !== m[2])], vast: LANG[m[2]], groot: 1 }; });
add('G1-495', 'kort-lang', 9, gat2('b[oo]m b[oo]t r[oo]s d[oo]s m[aa]n h[aa]n r[aa]m k[aa]s z[o]n v[o]s r[o]k s[o]k b[a]l k[a]t j[a]s k[a]m'));
add('G1-699', 'lijkt-op', 0, [...KLANK(['ui', 'eu', 'oe'])('muis:ui huis:ui duim:ui trui:ui boek:oe koe:oe soep:oe schoen:oe neus:eu sleutel:eu'), ...KLANK(['b', 'p', 'd'])('bus:b boom:b bal:b pen:p pet:p peer:p')]
  .map((x) => ({ ...x, kind: x.vast[0] === 'ui' ? 'klank' : 'letter' })));
add('G1-705', 'eu-ei-au', 9, zinplaat('z', [
  ['ik voel aan mijn neus.', 'neus', 'voet', 'oog'], ['ik kook een ei.', 'ei', 'vis', 'soep'], ['de reus is boos.', 'reus', 'beer', 'juf'], ['de geit is in de wei.', 'geit', 'koe', 'kip'],
  ['er zit een gat in de sok.', 'sok', 'jas', 'rok'], ['ik doe zout in de pan.', 'pan', 'vaas', 'doos'], ['de muis is heel leuk.', 'muis', 'kat', 'uil'], ['de juf zit in de bus.', 'bus', 'boot', 'trein']]));

/* ================================================= hakken en opschrijven (stap 9) */
const wl = (kind, s, o) => s.split(' ').map((p) => ({ pic: p, kind, write: p, ...o(p) }));
add('G1-301', 'hokjes', 9, [...wl('drie', 'kat kip hek vis rok jas mes pet', (p) => ({ boxes: p.length })), ...wl('vier', 'maan boom boek muis raam kaas doos', (p) => ({ boxes: p.length }))]);
const maakt = (kind, l) => l.map((s) => { const [a, van, b] = s.split(' '); return { mot: a, van: van.split('>'), write: b, kind, wit: 1 }; });
add('G1-882', 'een-klank', 9, [...maakt('voor', ['bak b>t tak', 'doos d>r roos', 'huis h>m muis', 'hoek h>b boek', 'pan p>k kan']), ...maakt('midden', ['hok o>e hek', 'lap a>i lip', 'kom o>a kam', 'vis i>o vos', 'bel e>a bal']), ...maakt('achter', ['pen n>t pet', 'boot t>m boom', 'kaas s>t kaat'].filter((s) => !/kaat/.test(s)).concat(['tak k>s tas', 'zoen n>k zoek', 'weg g>l wel']))]);
add('G1-163', 'dictee', 9, [['bel', 'De bel gaat.'], ['tak', 'De mus zit op een tak.'], ['zeep', 'Pak de zeep.'], ['rug', 'Mijn rug is moe.'], ['dik', 'Dat boek is dik.'], ['voor', 0], ['tuin', 'Wij zijn in de tuin.'], ['kook', 'Ik kook soep.'], ['zoen', 'Oma geeft een zoen.'], ['lief', 'De kat is lief.'], ['pit', 'Er zit een pit in.'], ['wol', 'Mijn trui is van wol.'], ['heet', 'De soep is heet.'], ['bek', 'De hond doet zijn bek open.']]
  .filter((x) => x[1]).map(([a, z]) => ({ says: `Schrijf op: ${a}. ${z} Schrijf op: ${a}.`, kind: /aa|ee|oo|oe|ie|ui|uu/.test(a) ? 'twee' : 'een', write: a, wit: 1 })));
add('G1-260', 'zelf', 9, [...wl('drie', 'bus zon bal pen net sok', () => ({ wit: 1 })), ...wl('vier', 'boot voet soep haan huis duim roos riem neus zaag', () => ({ wit: 1 }))]);

/* ================================================= twee medeklinkers, ng en nk, d achteraan (stap 12) */
const drie = (s, o = {}) => s.split(' ').map((x) => { const [p, ok, ...no] = x.split(/[:,]/); return { pic: p, opts: [ok, ...no], kind: o.kind ? o.kind(ok) : 'w', groot: 1 }; });
add('G1-493', 'vooraan', 0, drie('stoel:st,sl,sp ster:st,sl,sp slak:sl,st,sn slee:sl,sn,st spin:sp,st,sl trap:tr,kr,dr trein:tr,dr,br trui:tr,kr,dr krab:kr,kl,tr kroon:kr,kl,gr kraan:kr,gr,tr klok:kl,kr,gl fles:fl,sl,bl brug:br,bl,dr broek:br,kr,bl bloem:bl,br,fl glas:gl,kl,gr zwaan:zw,sl,kw draak:dr,tr,br', { kind: (ok) => (/[lr]$/.test(ok) ? 'lr' : 'ander') }));
const eind = (s) => s.split(' ').map((x) => { const [p, a, ok, ...no] = x.split(/[:,]/); if (p !== a + ok) throw new Error(x); return { pic: p, gat: [a, ''], opts: [ok, ...no], kind: 'w', groot: 1 }; });
add('G1-591', 'achteraan', 12, eind('kast:ka,st,t,ts tent:te,nt,t,mt lamp:la,mp,p,m nest:ne,st,ts,t muts:mu,ts,st,s fiets:fie,ts,s,st hark:ha,rk,k,lk wolf:wo,lf,f,rf wolk:wo,lk,k,rk hert:he,rt,t,lt rups:ru,ps,s,ts gans:ga,ns,s,ms melk:me,lk,k,rk arm:a,rm,m,r kaars:kaa,rs,s,r'));
const NN = ['ng', 'nk', 'n'];
add('G1-166', 'ng-nk', 12, 'ring:ri slang:sla tong:to tang:ta bank:ba vink:vi'.split(' ').map((x) => { const [p, a] = x.split(':'), ok = p.slice(a.length); return { pic: p, kind: ok, gat: [a, ''], opts: [ok, ...NN.filter((v) => v !== ok)], vast: NN, groot: 1 }; }));
add('G1-172', 'd', 12, zinplaat('z', [
  ['het paard staat in de wei.', 'paard', 'schaap', 'hond'], ['de hond kijkt naar mij.', 'hond', 'eend', 'kat'], ['ik bak een brood.', 'brood', 'taart', 'ei'], ['opa heeft een hoed op.', 'hoed', 'pet', 'muts'],
  ['ik was mijn hand.', 'hand', 'voet', 'mond'], ['een eend loopt langs de sloot.', 'eend', 'paard', 'zwaan'], ['mijn mond is nat.', 'mond', 'hand', 'neus'], ['opa pakt de mand.', 'mand', 'doos', 'vaas'],
  ['de hond is nat.', 'hond', 'geit', 'schaap'], ['het paard drinkt.', 'paard', 'koe', 'kip'], ['het brood is warm.', 'brood', 'soep', 'taart'], ['mijn hoed is nat.', 'hoed', 'muts', 'jas'], ['er ligt een pen in mijn hand.', 'hand', 'neus', 'voet'], ['de eend zwemt.', 'eend', 'uil', 'mug']]));

/* ================================================= hoofdletters en het alfabet (stap 12, hoofdletters) */
add('K-222', 'groot-klein', 0, 'G:g,c,p D:d,b,p B:b,d,p E:e,a,c R:r,n,p H:h,n,b L:l,i,j A:a,o,e M:m,n,w T:t,f,l N:n,m,u F:f,t,j J:j,i,g Q:q,g,p'.split(' ').map((x) => { const [a, l] = x.split(':'); return { tag: a, kind: 'x', opts: l.split(','), groot: 1 }; }));
const punt = (z) => { const c = z[0].toUpperCase() + z.slice(1); return [c + '.', z + '.', c]; };
add('G1-718', 'hoofdletter', 12, ['de kat zit op de mat', 'het is koud in de tent', 'ik lees een boek', 'wij gaan naar het bos', 'de bus stopt bij de brug', 'er ligt een sok op bed', 'opa bakt een taart', 'de slak kruipt op een blad'].map((z) => ({ kind: 'x', opts: punt(z), rij: 1 })));
add('K-223', 'alfabet', 0, [['a b _ d', 'c', 'e', 'f'], ['d e _ g', 'f', 'h', 'c'], ['h i _ k', 'j', 'g', 'l'], ['k l _ n', 'm', 'o', 'p'], ['n o _ q', 'p', 'm', 'r'], ['r s _ u', 't', 'q', 'v'], ['u v _ x', 'w', 'y', 't'], ['f g _ i', 'h', 'j', 'e'], ['s t _ v', 'u', 'w', 'r'], ['w x _ z', 'y', 'v', 'u']]
  .map(([r, ...o]) => ({ reeks: r.split(' '), kind: 'x', opts: o, groot: 1 })));
add('G1-262', 'abc', 12, ['bal kat vis', 'aap hek net', 'doos ring sok', 'eend lamp trui', 'fiets mes pop', 'boom juf roos', 'dak kip zon', 'geit maan wolf', 'huis pen vos', 'ei soep trein'].map((l) => ({ kind: 'x', opts: w(l) })));

/* ================================================= haai, beer, leeuw (stap 14) */
const drieletter = (vast) => (l) => l.map(([a, ok, z]) => ({ zingat: [a, z || ''], kind: ok, opts: [ok, ...vast.filter((v) => v !== ok)], vast, groot: 1 }));
add('G1-167', 'aai-ooi-oei', 13, drieletter(['aai', 'ooi', 'oei'])([
  ['De h', 'aai', ' zwemt in de zee.'], ['Een kr', 'aai', ' zit op het dak.'], ['Ik zw', 'aai', ' naar oma.'], ['Ik dr', 'aai', ' de dop van de fles.'],
  ['Het paard eet h', 'ooi', '.'], ['Ik g', 'ooi', ' de bal naar jou.'], ['Die jas is m', 'ooi', '.'], ['De haan zit in een k', 'ooi', '.'],
  ['De plant staat in bl', 'oei', '.'], ['Ik r', 'oei', ' met de boot.'], ['Een b', 'oei', ' drijft in de zee.'], ['Het gras gr', 'oei', 't snel.']]).map((x) => ({ ...x })));
add('G1-168', 'eer-oor-eur', 13, drieletter(['eer', 'oor', 'eur'])([
  ['Ik eet een p', 'eer', '.'], ['De b', 'eer', ' slaapt in zijn hol.'], ['Ik klop drie k', 'eer', '.'], ['Een v', 'eer', ' is zacht.'],
  ['Ik zit v', 'oor', ' het raam.'], ['Oma zingt in een k', 'oor', '.'], ['De trein rijdt op het sp', 'oor', '.'], ['Ik h', 'oor', ' een uil.'],
  ['Klop op de d', 'eur', '.'], ['Rood is een kl', 'eur', '.'], ['De roos heeft een g', 'eur', '.'], ['Nu is het mijn b', 'eur', 't.']]));
add('G1-169', 'eeuw-ieuw-uw', 14, drieletter(['eeuw', 'ieuw', 'uw'])([
  ['De l', 'eeuw', ' ligt in het gras.'], ['Het dak is wit van de sn', 'eeuw', '.'], ['Een m', 'eeuw', ' vliegt langs de zee.'], ['Ik heb slaap en ik g', 'eeuw', '.'],
  ['Mijn fiets is n', 'ieuw', '.'], ['Oma koopt een n', 'ieuw', 'e tas.'], ['Mijn step is oud, die van jou is n', 'ieuw', '.'], ['Een vis heeft een k', 'ieuw', '.'],
  ['Ik geef de step een d', 'uw', '.'], ['Die steen is niet glad, maar r', 'uw', '.'], ['Dag juf, is dit ', 'uw', ' tas?'], ['De kat is bang en sch', 'uw', '.']]).filter((x) => !/^Oma koopt/.test(x.zingat[0])));
const zinwoord = (kind, l) => l.map(([a, ok, z, ...no]) => ({ zin: [a, z], kind, opts: [ok, ...no] }));
add('G1-967', 'flits', 14, zinwoord('x', [
  ['Ik loop', 'naar', 'huis.', 'nog', 'hij'], ['Dit boek is', 'voor', 'jou.', 'zijn', 'en'], ['Hij speelt', 'met', 'de bal.', 'is', 'dat'], ['Ik ben ziek, ik kan', 'niet', 'naar school.', 'een', 'van'],
  ['Wij', 'zijn', 'in de klas.', 'is', 'naar'], ['De staart', 'van', 'de kat is lang.', 'is', 'hij'], ['Ik wil', 'nog', 'een koek.', 'zijn', 'van'], ['Mijn jas is oud,', 'maar', 'hij is mooi.', 'met', 'het']]));

/* ================================================= verhalen lezen (stap 14) */
const verhaal = (kind, l) => l.map(([t, q, ...o]) => ({ tekst: t, q, kind, opts: o }));
add('G1-579', 'antwoord', 14, verhaal('x', [
  [['De step van Saar is nieuw.', 'Hij is geel.', 'Saar stept naar oma.'], 'Hoe is de step?', 'geel', 'blauw', 'oud'],
  [['Mam zoekt haar bril.', 'Hij ligt niet op bed.', 'Hij zit op haar neus!'], 'Waar is de bril?', 'op haar neus', 'op bed', 'in haar tas'],
  [['Tim plukt een peer.', 'Er zit een worm in.', 'De peer is voor de worm.'], 'Wie krijgt de peer?', 'de worm', 'Tim', 'mam'],
  [['De juf leest voor.', 'Het sneeuwt.', 'De klas wil naar het raam.'], 'Wat doet de juf?', 'zij leest voor', 'zij gaat weg', 'zij zingt'],
  [['Opa kookt soep.', 'Noor snijdt de prei.', 'Bas legt het brood klaar.'], 'Wat doet Bas?', 'hij legt brood klaar', 'hij snijdt de prei', 'hij kookt soep'],
  [['De boot is van Ming.', 'Hij is van hout.', 'De boot vaart in de sloot.'], 'Waar vaart de boot?', 'in de sloot', 'in zee', 'in bad'],
  [['Lot is moe.', 'Zij gaat naar bed.', 'De kat ligt er al!'], 'Wie ligt er in bed?', 'de kat', 'de hond', 'opa'],
  [['Daan wacht op de bus.', 'Er komt een fiets langs.', 'Dan komt de bus.'], 'Wat komt er het eerst?', 'een fiets', 'de bus', 'de trein'],
  [['Oma en ik zijn op het strand.', 'Ik zoek een schelp.', 'Oma leest een boek.'], 'Wat doet oma?', 'zij leest', 'zij zwemt', 'zij slaapt'],
  [['Bram heeft een poes.', 'Zij heet Stip.', 'Stip slaapt op de bank.'], 'Hoe heet de poes?', 'Stip', 'Bram', 'Saar'],
  [['De bel gaat.', 'De klas loopt het plein op.', 'Saar pakt de bal.'], 'Wie pakt de bal?', 'Saar', 'de juf', 'Tim'],
  [['Het is koud.', 'Tim trekt zijn jas aan.', 'Zijn muts ligt nog op school.'], 'Waar is de muts?', 'op school', 'op zijn hoofd', 'in de tuin'],
  [['Pap bakt een koek.', 'Hij is klaar.', 'Noor eet hem op.'], 'Wat eet Noor?', 'koek', 'soep', 'brood']]));
add('G1-580', 'wie-waar', 14, [
  ...verhaal('wie', [[['Roos en Sem zijn op het strand.', 'Sem graaft een kuil.', 'Plons, de kuil is vol!'], 'Wie doen er mee?', 'Roos en Sem', 'Roos en opa', 'Sem en Kim'], [['Amal zit met pap in de trein.', 'Pap slaapt.', 'Amal kijkt uit het raam.'], 'Wie doen er mee?', 'Amal en pap', 'Amal en Bas', 'pap en mam'], [['Hassan en oma zijn in de tuin.', 'Oma harkt.', 'Hassan zoekt een worm.'], 'Wie doen er mee?', 'Hassan en oma', 'Hassan en Tim', 'oma en opa']]),
  ...verhaal('waar', [[['Kim klimt in een boom.', 'De tak is nat.', 'Een uil kijkt haar aan.'], 'Waar is Kim?', 'in het bos', 'in de klas', 'op zee'], [['Tom hangt zijn jas op.', 'De juf zegt: kom in de kring.', 'Zij leest een boek voor.'], 'Waar is Tom?', 'op school', 'op het strand', 'in bed'], [['Er komt een golf.', 'Zara springt hoog op.', 'Haar haar is nat.'], 'Waar is Zara?', 'in de zee', 'in de trein', 'in huis']])]);
add('G1-400', 'daarna', 14, verhaal('x', [
  [['Kim blaast een bel.', 'De bel komt bij een doorn.'], 'En dan?', 'De bel spat stuk.', 'Kim blaast de bel.', 'Kim pakt het sop.'],
  [['Het zaad zit in de grond.', 'Het krijgt zon.'], 'En dan?', 'Er groeit een plant.', 'Oma koopt het zaad.', 'Oma graaft een gat.'],
  [['Noor doet haar jas uit.', 'Zij gaat naar bed.'], 'En dan?', 'Zij slaapt.', 'Zij loopt naar huis.', 'Zij doet haar jas uit.'],
  [['Daan rolt een bal van sneeuw.', 'Hij zet er een bal op.'], 'En dan?', 'De pop krijgt een neus.', 'Daan rolt de bal.', 'Daan ligt nog in bed.'],
  [['Pap bakt een taart.', 'Hij snijdt de taart.'], 'En dan?', 'Ik eet een stuk.', 'Pap koopt meel.', 'Pap mengt het deeg.'],
  [['Mijn fiets is vuil.', 'Ik pak een spons en sop.'], 'En dan?', 'Ik maak de fiets schoon.', 'De fiets wordt vuil.', 'Ik fiets door de plas.'],
  [['Tim schrijft een brief.', 'Hij doet hem in de bus.'], 'En dan?', 'Oma leest de brief.', 'Tim zoekt een pen.', 'Tim pakt een blad.']]));
add('G1-401', 'begin-eind', 14, [
  ...verhaal('begin', [['Tim breekt een ei.', 'Hij bakt het ei.', 'Hij eet het ei op.'], ['Kim vult het bad.', 'Zij gaat in het bad.', 'Zij droogt zich af.'], ['Lot pakt een blad.', 'Zij knipt er een haai uit.', 'Zij hangt de haai op.'], ['Mam koopt een plank.', 'Zij zaagt de plank.', 'Nu is het een bank.']].map(([a, b, c]) => [[], 'Wat komt het eerst?', a, b, c])),
  ...verhaal('eind', [['Saar pakt het deeg.', 'Zij bakt een koek.', 'Zij eet de koek op.'], ['Er valt een vaas.', 'Pap pakt de lijm.', 'De vaas is weer heel.'], ['De poes klimt in de boom.', 'De poes durft niet meer.', 'Pap tilt de poes op de grond.'], ['Tom zoekt zijn schoen.', 'Hij kijkt in de kast.', 'Hij doet de schoen aan.']].map(([a, b, c]) => [[], 'Wat komt het laatst?', c, a, b]))]);

/* ================================================= lange woorden (stap 16) */
const EEN = ['1', '2', '3'];
add('G1-305', 'klappen', 0, 'boom:1 trein:1 huis:1 klok:1 stoel:1 tafel:2 konijn:2 kikker:2 vogel:2 ballon:2 banaan:2 paraplu:3 pannenkoek:3 aardappel:3 paddenstoel:3 eekhoorn:2'.split(' ').map((x) => { const [p, k] = x.split(':'); return { pic: p, kind: 's' + k, opts: [k, ...EEN.filter((d) => d !== k)], vast: EEN, stippen: 1 }; }));
add('G1-326', 'ontbreekt', 16, ['vlin-der:der,ger,ker', 'em-mer:mer,ner,mel', 'ha-mer:mer,ker,nel', 'le-pel:pel,ter,ke', 'ko-nijn:nijn,mijn,naar', 'bal-lon:lon,lak,ron', 'rug-zak:zak,zon,sap', 'spie-gel:gel,ker,pel', 'ket-ting:ting,ring,ten', 'var-ken:ken,ker,pen', 'pot-lood:lood,lot,brood', 'vo-gel:gel,ger,bel'].map((x) => { const [d, o] = x.split(':'), [a, b] = d.split('-'); return { pic: a + b, kind: 'x', gat: [a + '-', ''], opts: o.split(','), som: a + b }; }));
add('G1-602', 'samen', 16, [['fles', 'bier', 0], ['voet', 'bal', 'voetbal', 'balvoet', 'voetbad'], ['hand', 'tas', 'handtas', 'tashand', 'handdoek'], ['soep', 'kom', 'soepkom', 'komsoep', 'soeplepel'], ['sneeuw', 'pop', 0], ['boom', 'hut', 'boomhut', 'hutboom', 'boomtak'], ['huis', 'deur', 'huisdeur', 'deurhuis', 'huisdier'], ['bloem', 'pot', 'bloempot', 'potbloem', 'bloemblad'], ['mand', 'fiets', 0], ['fiets', 'tas', 'fietstas', 'tasfiets', 'fietsbel'], ['kaas', 'mes', 'kaasmes', 'meskaas', 'kaasbrood'], ['brood', 'mand', 'broodmand', 'mandbrood', 'broodmes']]
  .filter((x) => x[2]).map(([a, b, ...o]) => ({ som: [a, b], kind: 'x', opts: o })));
add('G1-170', 'zachte-e', 16, zinwoord('x', [
  ['De', 'bakker', 'bakt brood.', 'ladder', 'winter'], ['Het', 'varken', 'rolt in de modder.', 'water', 'kussen'], ['Ik drink een glas', 'water.', '', 'kamer.', 'dokter.'], ['Ik ben ziek. Ik ga naar de', 'dokter.', '', 'emmer.', 'wortel.'],
  ['Mijn hoofd ligt op een', 'kussen.', '', 'hamer.', 'vogel.'], ['In de', 'winter', 'is het koud.', 'lepel', 'kikker'], ['Ik eet soep met een', 'lepel.', '', 'ladder.', 'ketting.'], ['Ik sla de spijker in het hout met een', 'hamer.', '', 'appel.', 'tafel.'],
  ['De', 'vogel', 'zit in een nest.', 'zomer', 'deksel'], ['Ik zit aan de', 'tafel.', '', 'regen.', 'winter.'], ['De boot vaart op het', 'water.', '', 'kussen.', 'varken.'], ['In de', 'zomer', 'is het warm.', 'vinger', 'emmer']]));

/* ================================================= zinnen lezen en doen (stap 16) */
add('G1-338', 'doe', 16, [
  ['Zet een kring om het dier dat kan vliegen.', 'vogel', 'varken', 'konijn'], ['Zet een kring om het fruit.', 'banaan', 'wortel', 'brood'], ['Zet een kring om wat je op je hoofd zet.', 'pet', 'sok', 'schoen'],
  ['Zet een kring om wat in de zee vaart.', 'boot', 'bus', 'fiets'], ['Zet een kring om het dier dat melk geeft.', 'koe', 'slak', 'eend'], ['Zet een kring om het ding waar je op zit.', 'stoel', 'lamp', 'klok'], ['Zet een kring om wat je aan je voet doet.', 'schoen', 'muts', 'trui'], ['Zet een kring om wat je kunt lezen.', 'boek', 'bal', 'bloem']]
  .filter((x) => x.length).map(([q, ...p]) => ({ tekst: [q], kind: 'z', pics: p })));
add('G1-350', 'past', 16, zinwoord('x', [
  ['Met een', 'schaar', 'knip je papier.', 'lepel', 'bezem'], ['De', 'hond', 'blaft hard.', 'vis', 'slak'], ['In de lucht vliegt een', 'raket.', '', 'trein.', 'boot.'], ['Ik poets mijn', 'tanden.', '', 'oren.', 'sokken.'],
  ['De', 'slak', 'draagt zijn huis op zijn rug.', 'kikker', 'mug'], ['Een', 'paraplu', 'houdt je droog.', 'lepel', 'tafel'], ['De', 'brug', 'gaat over het water.', 'lamp', 'jas'], ['In een', 'vaas', 'zet je bloemen.', 'schoen', 'zak']]));
add('G1-341', 'waar', 16, [
  [['kat', 'hond', 'vis'], 'De kat staat vooraan.', 1], [['bal', 'pop', 'step'], 'De step staat achteraan.', 1], [['appel', 'appel', 'peer'], 'Er zijn twee appels.', 1], [['bus', 'fiets', 'trein'], 'De fiets staat in het midden.', 1], [['sok', 'sok', 'sok'], 'Er zijn drie sokken.', 1],
  [['koe', 'eend', 'geit'], 'De koe staat achteraan.', 0], [['boom', 'bloem', 'bloem'], 'Er zijn drie bloemen.', 0], [['lamp', 'stoel', 'klok'], 'De klok staat vooraan.', 0], [['muis', 'uil', 'kip'], 'De kip staat in het midden.', 0], [['ster', 'ster', 'maan'], 'Er is maar een ster.', 0]]
  .map(([rij, z, ok]) => ({ rij, tekst: [z], kind: ok ? 'wel' : 'niet', opts: ok ? ['waar', 'niet waar'] : ['niet waar', 'waar'], vast: ['waar', 'niet waar'] })));
const WWW = ['wie', 'wat', 'waar'];
add('G1-353', 'vraagwoord', 16, [['wie', 'zit er op de stoel?', 'Lotte.'], ['wie', 'bakt er een taart?', 'De bakker.'], ['wie', 'leest er voor?', 'Mijn vader.'], ['wat', 'eet het konijn?', 'Een wortel.'], ['wat', 'zit er in de doos?', 'Een nieuwe jas.'], ['wat', 'koopt oma?', 'Een plant.'], ['waar', 'woont de beer?', 'In het bos.'], ['waar', 'ligt mijn boek?', 'Onder je bed.'], ['waar', 'gaat de bus heen?', 'Naar het strand.'],
  ['wie', 'gaat er mee naar zee?', 'Oma en Daan.'], ['wie', 'woont er naast jou?', 'Mijn vriend Bas.'], ['wat', 'drinkt de kat?', 'Water.'], ['wat', 'maakt de juf?', 'Een tekening.'], ['waar', 'slaapt de kat?', 'Op de bank.'], ['waar', 'staat je fiets?', 'Bij het hek.']]
  .map(([k, v, a]) => ({ vraag: [v, a], kind: k, opts: [k, ...WWW.filter((x) => x !== k)], vast: WWW })));

/* ================================================= de of het, meervoud, tegenstellingen (stap 17) */
add('G1-292', 'de-het', 17, ['het huis boom lamp', 'het boek tafel kast', 'het paard koe geit', 'het raam deur stoel', 'het bed bank klok', 'het konijn hond kip', 'de kat varken schaap', 'de boom huis blad', 'de tafel bed raam', 'de fiets paard boek', 'de lamp raam huis', 'de vogel konijn paard', 'de maan bed boek'].map((l) => { const [t, ...o] = w(l); return { tag: t, kind: t, opts: o }; }));
add('K-287', 'meer', 17, [['hond', 'honden', 'hondes', 'hond', 3], ['boom', 'bomen', 'booms', 'boom', 2], ['kip', 'kippen', 'kips', 'kip', 3], ['stoel', 'stoelen', 'stoels', 'stoel', 2], ['appel', 'appels', 'appelen', 0], ['fiets', 'fietsen', 'fiets', 'fietsje', 3], ['ballon', 'ballonnen', 'ballon', 'ballonnetje', 3], ['vogel', 'vogels', 'vogel', 'vogeltje', 2], ['huis', 'huizen', 'huis', 'huisje', 2], ['schaap', 'schapen', 'schaap', 'schaapje', 3], ['lepel', 'lepels', 'lepel', 'lepeltje', 3]].filter((x) => x[4])
  .map(([p, a, b, c, f]) => ({ pic: p, fois: f, kind: 'x', opts: /s$/.test(b) && b !== 'huis' && b !== 'fiets' ? [a, c, { hond: 'hondje', boom: 'boompje', kip: 'kippetje', stoel: 'stoeltje' }[p]] : [a, b, c] })));
add('G1-307', 'tegen', 17, [['warm', 'koud', 'heet', 'zacht'], ['open', 'dicht', 'wijd', 'groot'], ['vroeg', 'laat', 'snel', 'klein'], ['hard', 'zacht', 'stevig', 'rond'], ['dik', 'dun', 'zwaar', 'groot'], ['blij', 'verdrietig', 'vrolijk', 'mooi'], ['hoog', 'laag', 'lang', 'ver'], ['vol', 'leeg', 'rond', 'veel'], ['nieuw', 'oud', 'mooi', 'schoon'], ['droog', 'nat', 'warm', 'schoon']].map(([m, ...o]) => ({ mot: m, kind: 'x', opts: o })));
add('G1-608', 'groep', 17, [['Een zwaan is', 'een vogel met een lange hals', 'een vogel die niet kan zwemmen', 'een meubel met veren'], ['Een muts is', 'kleding voor je hoofd', 'kleding voor je voeten', 'een dier met wol'], ['Een bank is', 'een meubel waarop je zit', 'een meubel waarin je kookt', 'een dier met poten'], ['Een banaan is', 'fruit met een gele schil', 'fruit met een harde pit', 'een vogel die geel is'],
  ['Een bus is', 'een voertuig met veel plaatsen', 'een voertuig dat vliegt', 'een dier op wielen'], ['Een schaap is', 'een dier dat wol geeft', 'een dier dat eieren legt', 'een meubel van wol'], ['Een fiets is', 'een voertuig met trappers', 'een voertuig met zes wielen', 'een vogel met een bel'], ['Een kast is', 'een meubel met een deur', 'een meubel dat je opeet', 'een voertuig van hout']].map(([a, ...o]) => ({ tekst: [a + ' …'], kind: 'x', opts: o, rij: 1 })));

/* ================================================= weetjes lezen (stap 17) */
const VW = ['verhaal', 'weetjes'];
add('G1-792', 'soort-tekst', 17, [
  ...[['‘Ik wil een muts!’ zegt Slak.', 'Muis breit er een van wol.', 'Nu heeft Slak het warm.'], ['Kikker koopt een fiets.', '‘Wat ben ik snel!’ roept hij.', 'Eend moet erom lachen.'], ['Beer maakt soep voor Haas.', '‘Er zit te veel zout in,’ zegt Haas.', 'Beer lacht en pakt brood.'], ['De maan wil ook naar bed.', '‘Nog even,’ zegt de ster.', 'Dan gaapt de maan heel diep.']].map((t) => ({ tekst: t, kind: 'verhaal', opts: ['verhaal', 'weetjes'], vast: VW })),
  ...[['Een koe eet gras.', 'Zij geeft melk.', 'Een jonge koe heet een kalf.'], ['Een konijn heeft lange oren.', 'Het woont in een hol.', 'Het eet gras en planten.'], ['De zon is een ster.', 'Zij geeft licht en warmte.', 'De aarde draait om de zon.'], ['Een boom heeft wortels.', 'Die zitten in de grond.', 'Zo krijgt de boom water.']].map((t) => ({ tekst: t, kind: 'weetjes', opts: ['weetjes', 'verhaal'], vast: VW }))]);
add('G1-575', 'weetje', 17, verhaal('x', [
  [['Een worm heeft geen poten.', 'Hij leeft in de grond.', 'Een merel eet graag wormen.'], 'Waar leeft een worm?', 'in de grond', 'in de boom', 'in zee'],
  [['Een spin heeft acht poten.', 'Een mier heeft er zes.', 'Een koe heeft er vier.'], 'Hoeveel poten heeft een spin?', 'acht', 'zes', 'vier'],
  [['Een kip legt eieren.', 'Zij slaapt op een stok.', 'Zij kan maar een klein stukje vliegen.'], 'Waar slaapt een kip?', 'op een stok', 'in het water', 'in een hol'],
  [['Een zwaluw is een vogel.', 'In de herfst vliegt hij weg.', 'Hij gaat naar een warm land.'], 'Waar gaat de zwaluw heen?', 'naar een warm land', 'naar de noordpool', 'naar een hol'],
  [['Een paard slaapt vaak staand.', 'Zijn jong heet een veulen.', 'Hij eet gras en hooi.'], 'Hoe heet het jong van een paard?', 'een veulen', 'een lam', 'een kalf'],
  [['Een mier is klein maar sterk.', 'Zij leeft in een nest.', 'In het nest wonen heel veel mieren.'], 'Hoe is een mier?', 'klein maar sterk', 'groot en sterk', 'groot en lui'],
  [['Een egel heeft stekels.', 'In de winter slaapt hij.', 'Hij eet slakken en wormen.'], 'Wat doet een egel in de winter?', 'hij slaapt', 'hij vliegt weg', 'hij zwemt'],
  [['Een kikker begint als ei.', 'Eerst heeft hij een staart.', 'Later krijgt hij poten.'], 'Wat krijgt de kikker later?', 'poten', 'vleugels', 'haren'],
  [['Een konijn heeft lange oren.', 'Zo hoort het goed.', 'Zijn hol is onder de grond.'], 'Waar is het hol van een konijn?', 'onder de grond', 'in een boom', 'op het dak']]));
add('G1-749', 'stappen', 17, [
  ...[['Je tanden poetsen', 'Doe tandpasta op je borstel.', 'Poets al je tanden.', 'Spoel de borstel af.'], ['Een brief versturen', 'Schrijf je brief.', 'Doe hem in een envelop.', 'Doe hem in de brievenbus.'], ['Een plant water geven', 'Vul de gieter met water.', 'Giet water bij de plant.', 'Zet de gieter terug.'], ['Je bed opmaken', 'Trek het laken recht.', 'Leg het dekbed erop.', 'Leg je knuffel op bed.']].slice(0, 3).map(([t, a, b, c]) => ({ titel: t, q: 'Welke stap komt het eerst?', kind: 'eerst', opts: [a, b, c], rij: 1 })),
  ...[['Een tekening ophangen', 'Maak een tekening.', 'Schrijf je naam erop.', 'Hang hem aan de muur.'], ['Een banaan eten', 'Pak een banaan.', 'Haal de schil eraf.', 'Gooi de schil weg.'], ['Een boek lenen', 'Zoek een boek uit.', 'Lees het boek uit.', 'Breng het boek terug.']].map(([t, a, b, c]) => ({ titel: t, q: 'Welke stap komt het laatst?', kind: 'laatst', opts: [c, a, b], rij: 1 }))]);
const kaart = (naam, eet, woont, l) => l.map(([q, ...o]) => ({ kaart: [['Dier', naam], ['Eet', eet], ['Woont', woont]], q, kind: /eet/.test(q) ? 'eet' : 'woont', opts: o }));
add('G1-801', 'opzoeken', 17, [
  ...kaart('mol', 'wormen', 'onder de grond', [['Wat eet de mol?', 'wormen', 'gras', 'vis'], ['Waar woont de mol?', 'onder de grond', 'in de boom', 'in het water']]), ...kaart('reiger', 'vis en kikkers', 'bij het water', [['Wat eet de reiger?', 'vis en kikkers', 'noten', 'brood'], ['Waar woont de reiger?', 'bij het water', 'onder de grond', 'in een stal']]),
  ...kaart('specht', 'larven en zaden', 'in een gat in de boom', [['Wat eet de specht?', 'larven en zaden', 'vis', 'melk'], ['Waar woont de specht?', 'in een gat in de boom', 'in het gras', 'in de sloot']]), ...kaart('geit', 'gras en blaadjes', 'in een stal', [['Wat eet de geit?', 'gras en blaadjes', 'wormen', 'muizen'], ['Waar woont de geit?', 'in een stal', 'in een nest', 'in zee']])]);

/* ================================================= zelf zinnen en verhaaltjes schrijven (stap 17) */
add('G1-708', 'zin', 17, [[['hond', 'bal'], 'De hond speelt met de bal.', 'De hond eet uit een bak.', 'De kat speelt met de bal.'], [['kat', 'stoel'], 'De kat ligt op de stoel.', 'De kat zit in de boom.', 'De hond ligt op de stoel.'], [['uil', 'boom'], 'De uil zit in de boom.', 'De uil vliegt over zee.', 'De eend zit in de boom.'], [['konijn', 'wortel'], 'Het konijn eet een wortel.', 'Het konijn eet een appel.', 'Het paard eet een wortel.'],
  [['juf', 'boek'], 'De juf leest een boek.', 'De juf zoekt haar bril.', 'De bakker leest een boek.'], [['eend', 'brood'], 'De eend pikt in het brood.', 'De eend zwemt in de zee.', 'De muis pikt in het brood.']].map(([p, ...o]) => ({ rij: p, kind: 'x', opts: o, rij1: 1 })));
add('G1-344', 'rijmpje', 17, [[['Een muis', 'woont in een klein'], 'huis', 'hol', 'nest'], [['Kijk, die beer', 'eet een dikke'], 'peer', 'appel', 'vis'], [['Op de maan', 'staat een grote'], 'haan', 'ster', 'raket'], [['Mijn jas', 'ligt in het natte'], 'gras', 'zand', 'bos'], [['Onder de boom', 'heb ik een fijne'], 'droom', 'dag', 'plek'], [['De slak', 'kruipt over het'], 'dak', 'gras', 'huis'], [['Een geit', 'die nooit een kindje'], 'bijt', 'ziet', 'duwt'], [['Lieve kat,', 'waarom ben je zo'], 'nat', 'blij', 'moe']]
  .map(([r, ...o]) => ({ rijmpje: r, kind: 'x', opts: o })));
add('G1-618', 'reden', 17, [['Ik vind zwemmen leuk,', 'omdat ik van water houd.', 'omdat de tafel rond is.', 'omdat mijn broer zes is.'], ['Ik vind mijn bed fijn,', 'omdat het lekker zacht is.', 'omdat het regent in de zee.', 'omdat een vis zwemt.'], ['Ik vind spruitjes vies,', 'omdat ze bitter smaken.', 'omdat de maan schijnt.', 'omdat het woensdag is.'], ['Ik vind de zomer leuk,', 'omdat ik dan buiten speel.', 'omdat de stoel hoog is.', 'omdat een jaar lang is.'],
  ['Ik vind tekenen fijn,', 'omdat ik iets kan verzinnen.', 'omdat de deur dicht is.', 'omdat brood zacht is.'], ['Ik vind wachten saai,', 'omdat er dan niets gebeurt.', 'omdat een klok rond is.', 'omdat de bus rood is.']].map(([a, ...o]) => ({ tekst: [a], kind: 'x', opts: o, rij: 1 })));
add('G1-742', 'nakijken', 17, [['ik eet een ei.', 0], ['de poes slaapt.', 0], ['wij gaan naar bed.', 0], ['het is laat.', 0], ['Het is koud', 1], ['De bus is laat', 1], ['Ik lees een boek', 1], ['Mijn jas is nat', 1]]
  .map(([z, i]) => ({ tekst: [z], kind: 'm' + i, write: i ? z + '.' : z[0].toUpperCase() + z.slice(1), wit: 2 })));
/* ================================================= start: luisteren, praten en je potlood (niets te lezen); letters schrijven; luisteren en vertellen */
const plek = (kind, s) => s.split(' ').map((x) => { const [p, k] = x.split(':'); return { pic: p, kind, says: `${p[0].toUpperCase() + p.slice(1)}. Waar hoor je de klank ${k}?`, opts: [kind, ...['voor', 'midden', 'achter'].filter((y) => y !== kind)], vast: ['voor', 'midden', 'achter'], plek: 1, naast: 1 }; });
add('G1-624', 'plek', 0, [...plek('voor', 'vis:v maan:m roos:r zon:z bus:b'), ...plek('midden', 'kip:i bed:e boom:oo vos:o kam:a'), ...plek('achter', 'muis:s hek:k wiel:l raam:m boot:t')]);
/** scene: a drawing of the page (the child on the right); hand = steekt een vinger op, look = kijkt en luistert; interrupt = praat erdoorheen, away = kijkt weg, shout = schreeuwt */
add('G1-679', 'afspraken', 0, [['hand', 1], ['look', 2], ['hand', 4], ['look', 5]].map(([scene, v]) => ({ kind: 'goed', scene, v, opts: ['goed', 'niet goed'], vast: ['goed', 'niet goed'], oordeel: 1 }))
  .concat([['interrupt', 3], ['shout', 1], ['away', 6], ['interrupt', 5], ['shout', 4]].map(([scene, v]) => ({ kind: 'fout', scene, v, opts: ['niet goed', 'goed'], vast: ['goed', 'niet goed'], oordeel: 1 }))));
/** lijn: a letter on the writing lines: op = where it belongs, hoog = floating above the line, laag = through the line */
add('G1-731', 'lijn', 4, [...w('a e m n s v').map((lijn) => ({ kind: 'romp', lijn, opts: ['op', 'hoog', 'laag'].map((x) => lijn + '-' + x) })), ...w('k b t').map((lijn) => ({ kind: 'stok', lijn, opts: ['op', 'hoog', 'laag'].map((x) => lijn + '-' + x) }))]);
add('G1-903', 'ruimte', 4, [
  ['ik pak een pen.', 'ik pakeen pen.', 'ik pak een p en.'], ['mam is moe.', 'mamis moe.', 'm am is moe.'], ['ik neem soep.', 'ikneem soep.', 'ik neem so ep.'],
  ['ik roep een aap.', 'ik roep eenaap.', 'ik r oep een aap.'], ['ik eet een boon.', 'ik eeteen boon.', 'ik eet een bo on.'], ['ik maak een boot.', 'ik maakeen boot.', 'ik ma ak een boot.']].map((opts) => ({ kind: 'ruimte', opts, los: 1 })));
const luister = (kind, l) => l.map((x) => { const [says, pics] = x.split('|'); return { kind, says, pics: w(pics) }; });
add('G1-738', 'opdracht', 0, [
  ...luister('twee', ['Zoek een dier met vleugels. Het kan ook zwemmen.|eend vogel vis', 'Zoek iets wat je aan je voeten doet. Het is zacht en gaat in je schoen.|sok laarzen muts', 'Zoek iets met wielen. Er kunnen veel mensen in.|bus fiets boot', 'Zoek een dier. Het draagt zijn huisje op zijn rug.|slak kat huis', 'Zoek iets wat je op je hoofd zet. Er zit een bolletje op.|muts hoed bal']),
  ...luister('niet', ['Zoek iets wat je kunt eten. Het is geen fruit.|kaas appel peer', 'Zoek een dier. Het is geen vogel.|koe uil haan', 'Zoek iets wat je aantrekt. Het hoort niet aan je voeten.|trui sok schoen', 'Zoek een dier met vier poten. Het is geen hond.|kat hond vis', 'Zoek iets wat kan vliegen. Het is geen dier.|raket uil vlinder'])]);
/** the child hears two questions and circles 1 or 2 */
const vraag12 = (l) => l.map(([pic, zegt, een, twee, ok]) => ({ kind: 'vraag' + ok, pic, says: `${zegt} Vraag 1: ${een} Vraag 2: ${twee}`, opts: ok === 1 ? ['1', '2'] : ['2', '1'], vast: ['1', '2'], groot: 1, cijfer: 1 }));
add('G1-795', 'vraag', 0, [
  ...vraag12([['juf', 'Juf zegt: De gymzaal is gesloten. Jij weet niet wat gesloten is.', 'Wat betekent gesloten?', 'Mag ik een koek?', 1], ['vaas', 'Opa zegt: Zet de vaas op de vensterbank. Jij weet niet wat een vensterbank is.', 'Van wie is die vaas?', 'Wat is een vensterbank?', 2], ['hamer', 'Meester zegt: Pak je gereedschap. Jij weet niet wat gereedschap is.', 'Wat is gereedschap?', 'Hoe laat is het?', 1], ['jas', 'Oma zegt: Hang je jas aan de kapstok. Jij weet niet wat een kapstok is.', 'Wie is er buiten?', 'Wat is een kapstok?', 2]]),
  ...vraag12([['potlood', 'Noor zegt: Geef mij die even. Er liggen drie potloden.', 'Welk potlood bedoel je?', 'Hoe heet jouw hond?', 1], ['doos', 'Papa zegt: Zet de doos maar daar. Jij ziet niet waar hij wijst.', 'Is die doos oud?', 'Waar moet de doos staan?', 2], ['deur', 'Juf zegt: Ga maar met hem mee. Er staan vier kinderen bij de deur.', 'Met wie ga ik mee?', 'Wat gaan we morgen doen?', 1], ['boek', 'Meester zegt: Haal het boek. Er liggen twee boeken.', 'Is lezen leuk?', 'Welk boek bedoelt u?', 2]])]);
add('G1-692', 'versje', 0, luister('rijm', ['Ik loop op straat met oom Koos. In zijn hand heeft hij een …|roos tas bal', 'Het regent op mijn nieuwe jas. De regen drupt ook op mijn …|tas neus hoed', 'Ik kijk omhoog en zie de maan. Daar op het dak zit nog een …|haan kat uil', 'Straks moet ik naar mijn bed. Maar eerst zoek ik nog mijn …|pet pop beer', 'Wij lopen samen over het strand. De schelpen doe ik in mijn …|mand emmer tas', 'Kijk, daar vaart een witte boot. De kapitein eet een …|noot appel ei', 'Op de stoel ligt een groene sok. Ernaast ligt een …|rok jas pet']));

/* ================================================= de opdrachten van de delen die de leerkracht zelf beoordeelt (scripts/assessments/rubrics/nl.json): [id, opdracht, model om over te schrijven] */
const WRITE = {
  'G1-679': [['kring:buiten', 'Teken wat jij graag buiten doet. Vertel er daarna over.'], ['kring:dier', 'Teken een dier dat jij leuk vindt. Vertel er daarna over.']],
  'G1-731': [['over:tas', 'ik pak een tas.', 1], ['over:pet', 'mam koopt een pet.', 1]],
  'G1-737': [['laatzien:leuk', 'Laat iets zien wat jij heel leuk vindt, en vertel erover.'], ['laatzien:gekregen', 'Laat iets zien wat jij hebt gevonden of gekregen, en vertel erover.']],
};
module.exports = { ITEMS: D, WRITE };
