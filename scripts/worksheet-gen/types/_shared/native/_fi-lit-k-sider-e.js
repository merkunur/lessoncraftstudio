/**
 * _fi-lit-k-sider-e.js: the secret message of esiopetus (K-857, batch fi-lit-k). A picture of the key stands for one capital
 * letter of two or three short words: the child finds the picture and copies its letter, the adult reads the word aloud. At most
 * seven picture letters a page.
 */
'use strict';
const K = require('./_fi-lit-k-kit.js');
const { SV, W, T } = K;
const { tegn, pickOf } = require('./_fi-lit-k-deler.js');
const { P } = require('../../../data/literacy/fi-lit-k.js');
/** the pictures of the key; none of them is a word of the messages */
const AVAIN = ['sieni', 'omena', 'avain', 'pöllö', 'auto', 'tomaatti', 'rumpu', 'sateenvarjo', 'banaani', 'lentokone', 'porkkana', 'tähti'];
/** the height of a row on each level */
const ROW = { 1: 266, 2: 174, 3: 126 };
/** the words of five copies a level: each copy has words of its own */
const SANAT = {
  1: [['UNI', 'KALA'], ['SUU', 'TALO'], ['LUMI', 'KUU'], ['JÄÄ', 'PUU'], ['OVI', 'KANA']],
  2: [['SAUNA', 'NENÄ', 'SUKKA'], ['PALLO', 'PILLI', 'LAPIO'], ['KISSA', 'TAKKI', 'KATTO'], ['MUNA', 'KANNU', 'MUKI'], ['TUOLI', 'LUU', 'TIE']],
  3: [['TULE', 'TÄNNE', 'NYT'], ['MINÄ', 'NÄIN', 'SINUT'], ['OTA', 'TÄMÄ', 'KUKKA'], ['KAKKU', 'ON', 'UUNISSA'], ['KOTONA', 'ON', 'KISSA']],
};
const kuva = (w, px) => `<div data-vk-look="1" data-svk-again="1" style="line-height:0">${K.again(P(w), px)}</div>`;
/** key strip, then one row a word: pictures above empty boxes, the thing itself never beside its word */
function koodi(e) {
  const sanat = pickOf(SANAT[e.lv], e.ctx), kirj = [...new Set(sanat.join(''))], rng = SV.makeRng(`fik|koodi|${e.lv}|${SV.noOf(e.ctx)}`), vis = rng.shuffle(AVAIN.slice()).slice(0, kirj.length), avain = Object.fromEntries(rng.shuffle(kirj.slice()).map((b, i) => [b, vis[i]]));
  const rek = Object.entries(avain), kw = Math.min(92, Math.floor((W - 24 - (rek.length - 1) * 6) / rek.length)), rowH = ROW[e.lv], s = [0, 104, 82, 60][e.lv], px = [0, 104, 78, 52][e.lv], pisin = Math.max(...sanat.map((w) => w.length));
  const key = `<div class="vk-row" data-fik-avain="1" style="display:flex;justify-content:center;gap:6px;width:${W}px;height:124px;box-sizing:border-box;padding:8px;background:${T.tealSoft};border-radius:14px;flex-shrink:0">${rek.map(([b, w]) => `<div data-dk-box data-fik-merkki="${w}" data-fik-kirjain="${b}" style="width:${kw}px;height:108px;box-sizing:border-box;background:#FFFFFF;border:2px solid #EADFCB;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">${kuva(w, Math.min(kw - 14, 58))}${K.print(b, 28)}</div>`).join('')}</div>`;
  const rivi = (w, i) => `<div class="vk-row" data-fik-sana="${i}" style="display:flex;align-items:center;gap:${e.lv === 3 ? 18 : 10}px;width:${W}px;height:${rowH}px;flex-shrink:0"><div data-dk-box style="width:46px;height:46px;border-radius:50%;border:2.4px solid ${T.ink};display:flex;align-items:center;justify-content:center;flex-shrink:0;background:#FFFFFF"><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;color:${T.ink}">${i + 1}</span></div>${[...w].map((b) => `<div data-fik-koodi="${avain[b]}" style="display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">${kuva(avain[b], px)}<div data-dk-box style="width:${s}px;height:${s}px;box-sizing:border-box;border:2.4px solid ${T.ink};border-radius:8px;background:#FFFFFF"></div></div>`).join('')}${e.lv < 3 ? `<div data-dk-box style="margin-left:auto;width:${W - 66 - pisin * (s + 10)}px;height:${rowH - 16}px;box-sizing:border-box;border:2.4px dashed ${T.orange || '#F0784A'};border-radius:12px;padding:6px 10px;font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;color:#6B6257">Piirrä</div>` : ''}</div>`;
  const vast = e.lv < 3 ? sanat.slice() : `${sanat.join(' ')}${sanat[2] === 'NYT' ? '!' : '.'}`;
  return { sanat, html: `<div style="display:flex;flex-direction:column;gap:12px;width:${W}px">${key}${sanat.map(rivi).join('')}</div>`, vast };
}
const KORKEUS = { 1: 124 + 2 * (12 + ROW[1]), 2: 124 + 3 * (12 + ROW[2]), 3: 124 + 3 * (12 + ROW[3]) };
const osa = (e0) => ({ h: KORKEUS[e0.lv], make: (e) => { const k = koodi(e); return { html: k.html, say: [], key: k.vast, namen: '', ord: k.sanat }; } });
module.exports = {
  'K-857': {
    mode: 'salainenviesti', title: 'Salainen viesti: kuvista kirjaimiksi', full: 'Lapsi ratkaisee salaisen koodin: jokainen kuva tarkoittaa yhtä kirjainta. Hän etsii kuvan avaimesta, jäljentää kirjaimen ja kuulee, mikä sana siihen oli piilotettu.', short: 'Etsiä kuvaa vastaava kirjain ja ratkaista koodi',
    maal: 'Huomata, että kirjaimista syntyy yhdessä sana tai viesti.', vite: 'Kuva on tässä vain salamerkki. Tomaatti voi tarkoittaa vaikka I-kirjainta. Kirjaimet näkyvät avaimessa, joten niitä ei tarvitse osata etukäteen. Muodon jäljentäminen riittää. Sano halutessasi äänne: ”Tämä on S, sss.”',
    l: [
      { i: 'Etsi kuva ylhäältä. Kirjoita sen kirjain kuvan alle.', zo: 'Näytä sanan ensimmäistä kuvaa. Missä sama kuva on ylhäällä? Lapsi jäljentää kirjaimen ruutuun. Kun sana on valmis, lue se ääneen, ja lapsi piirtää sen viereiseen ruutuun.', etter: 'Kirjoita oma nimesi samalla avaimella. Mitkä kirjaimet puuttuvat?', d: (e) => [osa(e)] },
      { i: 'Ratkaise koodi. Kirjoita kirjaimet ja piirrä sanat.', zo: 'Lapsi etsii jokaisen kuvan avaimesta ja jäljentää kirjaimen. Lue sanat lopuksi ääneen. Lapsi piirtää jokaisen sanan viereiseen ruutuun.', etter: 'Tee oma koodi sanalle ”ILO”. Tarvitset kolme uutta kuvaa.', d: (e) => [osa(e)] },
      { i: 'Ratkaise koodi ja löydä salainen viesti.', t: 'Salainen viesti: mitä siinä lukee?', zo: 'Nyt kolmesta sanasta tulee yksi viesti. Lapsi etsii kirjaimet, ja sinä luet viestin ääneen. Mitä siihen voisi vastata?', etter: 'Piilota viesti paikkaan, josta kaveri voi löytää sen.', d: (e) => [osa(e), tegn('Vastaukseni', 130)] },
    ],
  },
};
