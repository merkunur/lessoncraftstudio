/**
 * _fi-world-1-laske.js: the answers of batch fi-world-1 that a drawing or a sum decides, worked out a second time from the finished
 * page (thermometers, hours of light, votes, birds, deposits, maps, coins, weeks of saving, paper clips, the hours of a day), and
 * the order of the steps, written a second time. Used by verify-fi-world-1.js.
 */
'use strict';
const path = require('path'), cheerio = require('cheerio');
const { norm, low, bare } = require('./_fi-world-1-read.js');
const K = require(path.join(__dirname, '..', 'types/_shared/native/_fi-world-1-kit.js'));

/* ---------------------------------------------------------------- the order of things (text #picture) */
const RUIS = ['pelto #maehdrescher', 'jauhot #fi1-om-jauhosakki', 'taikina #fi1-om-taikina', 'uuni #bakery/oven', 'leipä #fi1-om-reikaleipa'];
const RUISL = ['Viljelijä pui ruista pellolla.', 'Mylly jauhaa jyvät jauhoiksi.', 'Leipuri tekee taikinan.', 'Leipä paistuu uunissa.', 'Leipä on valmis.'];
const SEQ = {
  'G1-018': [['aluspaita', 'villapaita', 'takki']],
  'G1-973': [['otan tarjottimen', 'otan ruokaa', 'istun ja syön', 'vien astiat']],
  'G1-855': [RUIS.map((x) => x.replace(/ #.*/, '')), RUISL, ['Viljelijä kylvää jyvät peltoon.', 'Ruis kasvaa ja kypsyy.', 'Mylly tekee jyvistä jauhoja.', 'Leipuri leipoo jauhoista leipiä.', 'Kuljettaja vie leivät kauppaan.']],
  'G1-629': [['Panen lelun laatikkoon.', 'Suljen luukun ja kurkistan.', 'Avaan luukun. Kurkistan taas.', 'Piirrän, mitä näin.'], ['Suljen luukun.', 'Kurkistan. On pimeää.', 'Avaan luukun.', 'Nyt näen lelun.']],
  'G1-767': [['Pysähdyn.', 'Katson molempiin suuntiin.', 'Odotan, että auto pysähtyy.', 'Kävelen rauhassa yli.']],
  'G1-950': [['Menen turvalliseen paikkaan ja soitan 112.', 'Kerron, mitä on tapahtunut ja missä olen.', 'Vastaan kysymyksiin ja teen, mitä neuvotaan.', 'Lopetan puhelun, kun saan luvan.']],
  'G1-651': ['Sanon kovaa: ”Lopeta!”', 'Sanon: ”Älä ota kuvaa.”', 'Sanon ei.', 'Sanon: ”En halua halata.”', 'Sanon: ”En lupaa.”'].map((x) => [x, 'Lähden pois.', 'Kerron aikuiselle.']),
  'G1-896': [['Näytölle tulee outo kuva.', 'Panen laitteen pöydälle.', 'Menen aikuisen luo.', 'Puhumme siitä.']],
  'G1-041': [['Avain on repussa.', 'Avaan oven.', 'Suljen oven ja lukitsen sen.', 'Viestitän: ”Olen sisällä.”', 'Syön välipalan, kun viesti on lähetetty.']],
  'G1-042': ['aluspaita', 'kerrasto', 'ohut pitkähihainen paita'].flatMap((a) => ['villapaita', 'huppari'].flatMap((b) => ['talvitakki', 'toppahaalari'].map((d) => [a, b, d]))),
  'G1-012': [['Tyhjennän tölkin.', 'Vien pakkaukset koneeseen.', 'Kuorma-auto hakee ne.', 'Metalli sulatetaan.', 'Siitä tehdään uusi tölkki.']],
  'G1-628': [['Aikuinen tekee mukin pohjaan reiän.', 'Pujotan narun ja teen solmun.', 'Puhumme vuorotellen ja kuuntelemme.'], ['Otamme kaksi mukia ja narun.', 'Kiinnitämme narun mukeihin.', 'Kokeilemme puhelinta.']],
  'G1-899': [['Pisara sataa metsään.', 'Pisara valuu pieneen puroon.', 'Puro vie pisaran jokeen.', 'Joki vie pisaran mereen.'], ['lätäkkö', 'lampi', 'järvi', 'meri'], ['#fi1-sw-pol', '#fi1-sm-lampi', '#fi1-sx2-sjo', '#fi1-sw-hav']],
  'G1-955': [['Teen multaan kuopan.', 'Panen siemenet kuoppaan.', 'Peitän siemenet mullalla.', 'Taimet nousevat mullasta.', 'Retiisit ovat valmiita.'], ['Teen kuopan.', 'Panen taimen kuoppaan.', 'Painan mullan kiinni.'], ['Panen herneen multaan.', 'Herne itää.', 'Taimi nousee mullasta.', 'Herne kukkii.', 'Herneeseen tulee palkoja.'], ['Täytän kannun.', 'Kastelen kylvöksen.', 'Vien kannun paikalleen.'], ['Panen multaa ruukkuun.', 'Kylvän siemenet.', 'Ruukussa kasvaa taimi.']],
  'G1-836': [['Lapset riitelevät keinusta.', 'He pysähtyvät.', 'He puhuvat asiasta.', 'He keinuvat vuorotellen.']],
  'G1-756': [['Elli syntyy.', 'Elli konttaa.', 'Elli oppii kävelemään.', 'Elli on päiväkodissa.', 'Elli aloittaa koulun.'], ['Elli oppi kävelemään 1-vuotiaana.', 'Elli aloitti päiväkodin 3-vuotiaana.', 'Pikkuveli syntyi, kun Elli oli 4-vuotias.', 'Elli oppi pyöräilemään 5-vuotiaana.', 'Elli aloitti koulun 7-vuotiaana.'],
    ['Iida konttaa.', 'Iida oppii kävelemään.', 'Iida oppii pyöräilemään.'], ['Iida syntyy.', 'Iida oppii kävelemään.', 'Iida aloittaa esikoulun.', 'Iida aloittaa 1. luokan.', 'Iida lukee koulussa kaverille.'], ['Iida oppi kävelemään 1-vuotiaana.', 'Pikkusisko syntyi, kun Iida oli 2-vuotias.', 'Iida aloitti päiväkodin 4-vuotiaana.', 'Iida oppi pyöräilemään 6-vuotiaana.', 'Iida aloitti koulun 7-vuotiaana.']],
  'G1-766': [['Laskiainen', 'Pääsiäinen', 'Vappu', 'Äitienpäivä', 'Juhannus', 'Itsenäisyyspäivä', 'Joulu'], ['Itsenäisyyspäivä', 'Joulu', 'Laskiainen', 'Pääsiäinen', 'Vappu', 'Äitienpäivä', 'Juhannus']],
  'G1-776': [['Maria kuulee, että hän saa lapsen.', 'Maria ja Joosef matkustavat Betlehemiin.', 'Jeesus syntyy ja nukkuu seimessä.', 'Paimenet kuulevat uutisen.', 'Tietäjät seuraavat tähteä.'], ['Enkeli tulee Marian luo.', 'Maria ja Joosef matkustavat.', 'Majatalossa ei ole tilaa.', 'Jeesus syntyy.', 'Paimenet kuulevat uutisen.', 'Tietäjät tuovat lahjoja.']],
  'G1-044': [['Koulussa juhlitaan jo ennen juhlapäivää.', 'Aamulla lippu nostetaan salkoon.', 'Kello 18 sytytetään kynttilät.', 'Myöhään illalla katsotaan Linnan juhlia.'], ['Koulu juhlii jo ennen juhlapäivää.', 'Aamulla lippu nostetaan salkoon.', 'Kello 18 sytytetään kynttilät.', 'Myöhään illalla katsotaan Linnan juhlia.']],
  'G1-024': [['Palmusunnuntai: Jeesus ratsastaa Jerusalemiin.', 'Kiirastorstai: Jeesus syö ystäviensä kanssa.', 'Pitkäperjantai: Jeesus kuolee ristillä.', 'Pääsiäispäivä: Hauta on tyhjä.']],
  'G1-023': [['Perhe syö ennen aamunkoittoa.', 'Päivällä aikuiset paastoavat.', 'Auringon laskettua kaikki syövät yhdessä.', 'Kuukausi on ohi. Nyt juhlitaan!']],
  'G1-026': [['Vappu', 'Äitienpäivä', 'Koulun kevätjuhla', 'Juhannus']],
  'G1-983': [['Kameli itkee puutarhassa.', 'Kameli rauhoittuu.', 'Omistaja kuuntelee, mitä hänelle sanotaan.'], ['Kameli näkee Muhammadin ja itkee.', 'Kameli lakkaa itkemästä.', 'Nuori mies tulee esiin.'], ['Muhammad tulee puutarhaan.', 'Hän silittää kamelia.', 'Hän kysyy, kenen kameli on.', 'Omistaja saa neuvon.'], ['Kameli alkaa itkeä.', 'Kameli rauhoittuu.', 'Omistaja tulee esiin.', 'Muhammad puhuu eläimen hoidosta.']],
  'G1-984': [['Nuoli osuu joutseneen.', 'Siddhartha löytää joutsenen ja hoitaa sitä.', 'Pojat kysyvät neuvoa viisaalta mieheltä.', 'Joutsen on terve ja lentää pois.']],
};
/** the picture that a step must carry, where the words alone do not say it */
const KUVA = { 'aluspaita': 'fi1-ow-linne', 'villapaita': 'fi1-ow-stickad', takki: 'clothing/jacket', huppari: 'clothing/hoodie', talvitakki: 'clothing/coat', toppahaalari: 'fi1-ow-overall', jauhot: 'fi1-om-jauhosakki', taikina: 'fi1-om-taikina', uuni: 'bakery/oven', pelto: 'maehdrescher', Laskiainen: 'fi1-om-laskiaispulla', Vappu: 'fi1-om-ylioppilaslakki', Joulu: 'fi1-om-juletre' };

/* ---------------------------------------------------------------- where a letter stands in the drawing (measured on the picture) */
const PLACE = {
  'G1-754': { juuret: [54, 220], oksa: [246, 68], latvus: [54, 40], runko: [54, 144] },
  'G1-769': { lakki: [82, 50], heltat: [346, 124], jalka: [92, 142], 'maan alla kasvavat rihmat': [350, 210], rihmat: [350, 210] },
  'G1-065': { kaula: [306, 34], nilkka: [340, 218], polvi: [104, 172], 'kyynärpää': [344, 140], ranne: [62, 54], 'olkapää': [112, 52] },
  'G1-019': { 'laiturin vieressä': [484, 192], kaislikossa: [160, 156], 'puron suulla': [392, 66] },
  'G1-022': { pesusoikko: [520, 158], 'öljylamppu': [272, 104], puuhella: [152, 78], 'vesiämpäri': [252, 220], ulkohuussi: [624, 44], puusohva: [350, 104] },
  'G1-046': { 'kirkko ulkoa': { kirkko: [96, 72], tapuli: [470, 84], ovi: [96, 220], ikkuna: [330, 220], hautausmaa: [548, 134], risti: [292, 26] }, 'kirkko sisältä': { saarnatuoli: [500, 102], risti: [292, 66], penkit: [336, 238], urut: [58, 42], alttari: [250, 124], numerotaulu: [632, 76], kastemalja: [204, 122] } },
};
const KK = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];
/** hours of light in the middle of the month, from the height of the sun (a second formula, apart from the drawing's table) */
const VALO = (lat, m) => { const n = 30.4 * m + 15, d = -23.44 * Math.cos(2 * Math.PI * (n + 10) / 365) * Math.PI / 180, p = lat * Math.PI / 180, c = (Math.sin(-0.0145) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d)); return c >= 1 ? 0 : c <= -1 ? 24 : 24 * Math.acos(c) / Math.PI; };
const LINTU = { punatulkkuja: 'w:domherre', keltasirkkuja: '!keltasirkku', talitiaisia: 'w:talgoxe', sinitiaisia: 'P:blames', harakoita: '!skjaere' };
const PANTTI = { 'fi1-ow-laskburk': 15, 'fi1-ow-petliten': 20, 'fi1-ow-petstor': 40 };
const GEN = { pesuallas: 'pesualtaan', hylly: 'hyllyn', sohva: 'sohvan', kasvi: 'kasvin', 'pyöreä pöytä': 'pyöreän pöydän', tietokone: 'tietokoneen', matto: 'maton' };
const PAIKKA = { kauppa: ['kaupan', 'affar'], leikkipuisto: ['leikkipuiston', 'parken'], kirjasto: ['kirjaston', 'bibliotek'], kirkko: ['kirkon', 'kyrkan'], kioski: ['kioskin', 'kioski'] };
const PUKU = { sol: ['lippis', 't-paita', 'lenkkarit', 'shortsit'], regn: ['kuravaatteet', 'kuratakki', 'kumisaappaat', 'sydvesti'], sno: ['pipo ja lapaset', 'toppahaalari', 'talvikengät', 'kaulaliina'] };
const MERKKI = { keinu: 'keinut', kiipeily: 'kiipeilyteline', tanko: 'lipputanko', pyorateline: 'pyöräteline', puu: 'puu', hiekka: 'hiekkalaatikko', penkki: 'penkki' };
const OSTO = { donitsi: 'donitsin', porkkanat: 'porkkanat', 'leipä': 'leivän', kurkku: 'kurkun', mansikat: 'mansikat', tomaatit: 'tomaatit', kaali: 'kaalin', juusto: 'juuston', 'päärynät': 'päärynät', omenat: 'omenat' };
const NIMI = { Elsa: 'Elsan', Omar: 'Omarin', Aino: 'Ainon', Leo: 'Leon', Iida: 'Iidan', Venla: 'Venlan', Samir: 'Samirin', Elli: 'Ellin', Onni: 'Onnin', Iris: 'Iriksen', Sofia: 'Sofian', Aatu: 'Aatun', Helmi: 'Helmin', Amir: 'Amirin', Maya: 'Mayan' };

/** true for a question whose answer is worked out here */
function PIIRROS(id, kind, q, h = '') {
  if (PLACE[id] && ['letters', 'fill'].includes(kind) && (kind === 'letters' ? true : /^[A-Fa-f]$/.test(q))) return true;
  if (id === 'G1-012') return kind === 'art'; if (id === 'G1-018') return kind === 'pick' && /Mitä puet/.test(h);
  if (id === 'G1-042') return (kind === 'sort' && /Kumpi lapsi/.test(h)) || (kind === 'ask' && /^(Kuka tarvitsee|Kenen luona)/.test(q));
  if (id === 'G1-044') return /Montako vuotta Suomi täytti vuonna/.test(q); if (id === 'G1-047') return kind === 'ask'; if (id === 'G1-067') return kind === 'fill';
  if (id === 'G1-162') return kind === 'ask'; if (id === 'G1-530') return kind === 'ask'; if (id === 'G1-637') return /lyhin|pisin/.test(q); if (id === 'G1-668') return kind === 'fill';
  if (id === 'G1-670') return true; if (id === 'G1-773') return ['art', 'ask'].includes(kind); if (id === 'G1-777') return kind === 'letters' || (kind === 'ask' && /ohi/.test(q));
  if (id === 'G1-852') return true; if (id === 'G1-957') return kind === 'letters'; return false;
}
const texts = (svg) => [...String(svg || '').matchAll(/<text([^>]*)>([^<]*)</g)].map((m) => { const g = (k) => +((m[1].match(new RegExp(' ' + k + '="(-?[\\d.]+)"')) || [])[1]); return { x: g('x'), y: g('y'), t: norm(m[2].replace(/&nbsp;/g, ' ')) }; });
const yksi = (L) => (L.length === 1 ? L[0] : L.length + ' answers');
const paras = (rows, f) => { const v = f(...rows.map((r) => r[1])); return yksi(rows.filter((r) => r[1] === v).map((r) => r[0])); };
const eur = (s) => { const m = /(\d+)(?:,(\d\d))? €/.exec(norm(s)); return m ? +m[1] * 100 + +(m[2] || 0) : NaN; };
/** where a picture of the batch stands in a big drawing: the shift before its own markup */
function missa(svg, name) {
  const inner = K.ME.fiSvg(name === 'parken' ? K.PT.SC.parken() : name === 'kioski' ? K.ME.OWN.kioski() : K.ART.OWN[name]()), i0 = svg.indexOf(cheerio.load(`<svg>${inner}</svg>`, null, false)('svg').html()); if (i0 < 0) return null; const f = svg.slice(0, i0);
  if (name === 'parken') { const m = [...f.matchAll(/<svg x="(-?[\d.]+)" y="(-?[\d.]+)" width="92"/g)].pop(); return m && { x: +m[1] + 46, y: +m[2] + 35 }; }
  const m = [...f.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\) scale\(([\d.]+)\)/g)].pop(); return m && { x: +m[1] + 50 * m[3], y: +m[2] + 50 * m[3] };
}
const FARG = { nukun: '#7FA8DB', liikun: '#E98A7C' };
/** the answer that the page itself gives; undefined = the facts decide */
function laske(p, it) {
  const { id, big } = p, q = it.t || '';
  if (!PIIRROS(id, it.kind, it.q, it.h)) return undefined;
  if (id === 'G1-012') { const L = p.$(`[data-c3-item="${it.id}"]`).closest('.l2-card').find('[data-w1-own]').get().map((e) => PANTTI[p.$(e).attr('data-w1-own')]); return L.length ? String(L.reduce((a, b) => a + b, 0)) : '?'; }
  if (id === 'G1-042') {
    const t = texts(big.mittarit), nimet = t.filter((x) => /^[A-Z]/.test(x.t)); let T;
    if (p.lv === 3) { T = [...big.mittarit.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="8"/g)].map((m) => [+m[1], Math.round((116 - m[2]) / 2.7 - 20)]); } else T = t.filter((x) => /°C$/.test(x.t)).map((x) => [x.x, parseInt(x.t.replace('−', '-'), 10)]);
    if (T.length !== nimet.length) return '?'; const R = nimet.slice().sort((a, b) => a.x - b.x).map((n, i) => [n.t, T.slice().sort((a, b) => a[0] - b[0])[i][1]]);
    if (it.kind === 'ask') return /eniten kerroksia/.test(q) ? paras(R, Math.min) : yksi(R.filter((r) => r[1] > 0).map((r) => r[0]));
    const kylma = /toppahaalari|pipo|kaulaliina|talvikengät/.test(q); return kylma ? paras(R, Math.min) : yksi(R.filter((r) => r[1] > 0).map((r) => r[0])); }
  if (id === 'G1-044') { const m = /Vuonna 2017 Suomi täytti.*vuonna (\d+)/.exec(q); return String(+m[1] - 1917); }
  if (id === 'G1-047') { const svg = big.pulkat, n = texts(svg).map((x) => [x.t, x.y]), H = [...svg.matchAll(/data-liitin="([^"]+)"/g)].map((m) => m[1]), R = n.map(([w]) => [w, H.filter((h) => h === w).length]); if (R.some((r) => !r[1])) return 'no paper clips'; if (/Montako/.test(q)) { const m = /pidemmälle (\S+) pulkka liukui kuin (\S+)\?/.exec(q); return String(R.find((r) => r[0] === m[1])[1] - R.find((r) => r[0] === m[2])[1]); } return paras(R, Math.max); }
  if (id === 'G1-067') { const c = (v) => (big.paiva.match(new RegExp(`fill="${v}"`, 'g')) || []).length; return String(/nukkuu/.test(q) ? c(FARG.nukun) : c(FARG.liikun)); }
  if (id === 'G1-162') { const t = texts(big.asteet), G = t.filter((x) => /°$/.test(x.t)).map((x) => parseInt(x.t.replace('−', '-'), 10)), M = t.filter((x) => KK.includes(x.t)).map((x) => x.t), y = [...big.asteet.matchAll(/<rect x="[\d.]+" y="(-?[\d.]+)" width="9"/g)].map((m) => +m[1]);
    if (G.length !== 4 || M.length !== 4 || y.length !== 4) return '?'; if (G.some((g, i) => Math.abs(114 - (g + 10) * 3.2 - y[i]) > 0.2)) return 'the red column and the number differ'; const ast = /oli (\d+) astetta/.exec(q); if (ast) { const h = M.filter((m, i) => G[i] === +ast[1]); return h.length === 1 ? h[0] + 'ssa' : 'no single month'; } if (!/kylmintä|lämpimintä/.test(q)) return '?'; return paras(M.map((m, i) => [m + 'ssa', G[i]]), /kylmintä/.test(q) ? Math.min : Math.max); }
  if (id === 'G1-530') { const svg = big.piha, nm = Object.entries(MERKKI).map(([k, n]) => { const s = cheerio.load(`<svg>${K.ME.OWN['m-' + k]()}</svg>`, null, false)('svg').html(), i = svg.indexOf(s); if (i < 0) return [n, null]; const m = [...svg.slice(0, i).matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\) scale\(([\d.]+)\)/g)].pop(); return [n, { x: +m[1] + 38, y: +m[2] + 38 }]; });
    { const n = /^Missä (.+) on nyt\?$/.exec(q); if (n) { const w = (nm.find((x) => x[0] === n[1]) || [])[1]; return !w ? '?' : `${w.y < 150 ? 'alhaalla' : 'ylhäällä'} ${w.x < 230 ? 'oikealla' : w.x > 430 ? 'vasemmalla' : 'keskellä'}`; } }
    if (/puuttuu/.test(q)) return yksi(nm.filter((x) => !x[1]).map((x) => x[0])); const Y = nm.filter((x) => x[1] && x[1].y < 110).sort((a, b) => a[1].x - b[1].x).map((x) => x[0]); return Y.length !== 3 ? '?' : /vasemmalla/.test(q) ? Y[0] : /oikealla/.test(q) ? Y[2] : /keskellä/.test(q) ? Y[1] : '?'; }
  if (id === 'G1-637') { const t = texts(big.valonauha), L = t.filter((x) => KK.includes(x.t)), H = t.filter((x) => /tuntia$/.test(x.t)).map((x) => parseInt(x.t, 10)); if (L.length !== H.length || L.length < 3) return '?'; for (let i = 0; i < L.length; i++) if (Math.abs(VALO(60.17, KK.indexOf(L[i].t)) - H[i]) > 1) return `${L[i].t} has not ${H[i]} hours of light in Helsinki`; return paras(L.map((x, i) => [x.t + 'ssa', H[i]]), /lyhin/.test(q) ? Math.min : Math.max); }
  if (id === 'G1-668') { const n = /^(\S+) pitää/.exec(q), s = Object.entries(NIMI).find((x) => x[1] === (n || [])[1]), m = s && new RegExp(`${s[0]} säästää joka viikko (\\d+) euroa\\. \\S+ maksaa (\\d+) euroa`).exec(p.child); return m ? (m[2] % m[1] ? 'no whole weeks' : String(m[2] / m[1])) : '?'; }
  if (id === 'G1-670') {
    const R = p.items.filter((x) => x.kind === 'art').map((x) => { const m = /^(.*?)(\d.*€)$/.exec(x.t); return [norm(m[1]), eur(m[2])]; });
    if (it.kind === 'art') { const S = String(p.$(`[data-c3-item="${it.id}"]`).attr('data-rahat')).split(',').map(Number), hinta = R[Number(it.id.slice(1)) - 1][1], ok = S.map((x, i) => (x === hinta ? 'AB'[i] : '')).join(''); return S.length === 2 && ok.length === 1 && it.opts.findIndex((o) => o.right) === 'AB'.indexOf(ok) ? ok : `${S} for ${hinta}`; }
    if (/eniten/.test(q)) return paras(R, Math.max); if (/vähiten/.test(q)) return paras(R, Math.min); const m = /Ostat torilta (\S+) ja (\S+)\./.exec(q), v = m && [m[1], m[2]].map((w) => (R.find((r) => OSTO[r[0]] === w) || [])[1]); if (!v || v.some((x) => !x)) return 'a thing that is not on the page'; const s = v[0] + v[1]; return (s / 100).toFixed(s % 100 ? 2 : 0).replace('.', ',') + ' €'; }
  if (id === 'G1-773') { if (it.kind === 'art') return String(p.votes[Number(it.id.slice(1)) - 1]); const L = p.items.filter((x) => x.kind === 'art').map((x, i) => [x.t, p.votes[i]]); if (/yhteensä/.test(q)) return String(L.reduce((a, x) => a + x[1], 0)); { const m = /enemmän (.+) sai kuin (.+)\?/.exec(q); if (m) return String(L.find((x) => x[0] === m[1])[1] - L.find((x) => x[0] === m[2])[1]); } return paras(L, /eniten/.test(q) ? Math.max : Math.min); }
  if (id === 'G1-777') {
    const svg = big.koulutie, nr = texts(svg).filter((x) => /^[1-4]$/.test(x.t)), koti = texts(svg).find((x) => x.t === 'koti'), P = {}; for (const [n, [, f]] of Object.entries(PAIKKA)) { const w = missa(svg, f); if (w) P[n] = w; }
    const kou = [...svg.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\) scale\(0\.76\)/g)].map((m) => [+m[1], +m[2]]).filter((m) => m[1] === 272).pop(); if (!kou || !koti || Object.keys(P).length !== 3) return `? ${Object.keys(P)}`; P.koulu = { x: kou[0] + 42, y: kou[1] - 24 };
    if (it.kind === 'letters') { const w = P[q]; if (!w) return '?'; const s = nr.map((n) => [n.t, Math.hypot(n.x - w.x, n.y - w.y)]).sort((a, b) => a[1] - b[1]); return s[0][1] < 75 && s[1][1] > s[0][1] + 20 ? s[0][0] : `? ${s.map((x) => x[0] + ' ' + Math.round(x[1]))}`; }
    const vei = svg.match(/M([\d.]+),206 L\1,186 L([\d.]+),186 L\2,206/), a = +vei[1], b = +vei[2]; if (Math.abs(a - koti.x) > 20 || Math.abs(b - P.koulu.x) > 40) return 'the line does not go from home to school';
    const ohi = Object.entries(P).filter(([n, w]) => n !== 'koulu' && w.y > 160 && (w.x - a) * (w.x - b) < 0).sort((m, n) => Math.abs(m[1].x - a) - Math.abs(n[1].x - a)).map((x) => x[0]), ei = Object.keys(P).filter((n) => n !== 'koulu' && !ohi.includes(n)); if (/koulusta kotiin/.test(q)) return PAIKKA[ohi[ohi.length - 1]][0]; return /ei kulje/.test(q) ? (ei.length === 1 ? PAIKKA[ei[0]][0] : '?') : PAIKKA[ohi[0]][0]; }
  if (id === 'G1-852') {
    const L = texts(big.luokka).filter((x) => GEN[x.t]), v = (n) => (L.find((x) => x.t === n) || {}).x < 200, W = Object.fromEntries(L.map((x) => [x.t, x]));
    const vier = (a, b) => W[a] && W[b] && v(a) === v(b) && Math.abs(W[a].y - W[b].y) < 100; if (it.kind === 'sort') return W[q] ? (v(q) ? 'vasemmalla' : 'oikealla') : '?';
    const name = (g) => (Object.entries(GEN).find((x) => x[1] === g) || [])[0]; { const n = /^Missä (.+) on nyt\?$/.exec(q); if (n) return W[n[1]] ? (v(n[1]) ? 'oikealla' : 'vasemmalla') : '?'; } let m = /^Mikä on (.+) vieressä\?$/.exec(q); if (m) return yksi(it.opts.map((o) => o.w).filter((o) => vier(o, name(m[1]))));
    m = /^(.+) on kartalla (vasemmalla|oikealla)\.$/.exec(q); if (m) return v(low(m[1])) === (m[2] === 'vasemmalla') ? 'kyllä' : 'ei'; m = /^(.+) on (.+) vieressä\.$/.exec(q); return m && name(m[2]) ? (vier(low(m[1]), name(m[2])) ? 'kyllä' : 'ei') : '?'; }
  if (id === 'G1-957') return String((big.ruokinta.match(new RegExp(`data-lintu="${LINTU[q]}"`, 'g')) || []).length);
  return undefined;
}
/** which clothes belong to the weather that the page tells */
const saa = (p) => (/Aurinko paistaa/.test(p.child) ? 'sol' : /Sataa ja tuulee/.test(p.child) ? 'regn' : /Sataa lunta/.test(p.child) ? 'sno' : null);
module.exports = { SEQ, KUVA, PLACE, PUKU, GEN, PAIKKA, OSTO, NIMI, KK, VALO, PIIRROS, laske, saa, texts, bare };
