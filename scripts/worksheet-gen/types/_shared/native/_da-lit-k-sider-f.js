/**
 * _da-lit-k-sider-f.js: pages of batch da-lit-k, part f: my name on a Danish keyboard (K-169), a finger rhyme with the old Danish
 * names of the fingers (K-170; the rhyme is written for this page), whether what a small screen shows is true (K-171) and what
 * the mouth does when it says a sound (K-186).
 */
'use strict';
const K = require('./_da-lit-k-kit.js');
const { NA, D, SV, W, T } = K;
const { velg, tabell, fast, tegn, felt, stripe, pickOf } = require('./_da-lit-k-deler.js');
const { P, v } = D;
const S = {};

/* ================================================================ K-169 */
const PX = 47, kbd = () => NA.tastatur(PX), KBH = Math.ceil(kbd().h) + 2;
const tastatur = fast(KBH, () => { const k = kbd(); return `<div data-svk-panel="1" data-dak-tastatur="1" style="width:${W}px;height:${KBH}px;display:flex;justify-content:center;flex-shrink:0;line-height:0">${k.svg}</div>`; });
/** one key as large as wanted; without a letter it is an empty key to write in */
const tast = (b, s = 62, w = s) => `<div data-dk-box ${b ? '' : 'data-vk-draw="1"'} style="box-sizing:border-box;width:${w}px;height:${s}px;border:2.4px solid ${T.ink};border-radius:10px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.round(s * 0.54)}px;line-height:1;color:${T.ink}">${b || ''}</div>`;
const tom = (s = 62, w = s) => tast('', s, w);
const skaerm = (html, h) => `<div style="box-sizing:border-box;flex:1 1 0;min-width:0;height:${h}px;background:#FFFFFF;border:5px solid ${T.ink};border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Nunito',sans-serif;font-weight:700;font-size:44px;color:${T.ink}">${html}</div>`;
const raekke = (h, html, just = 'center') => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;display:flex;align-items:center;justify-content:${just};gap:10px">${html}</div>`;
const barn = (n, px) => `<div data-svk-panel="1" style="line-height:0;flex-shrink:0">${NA.HODE(n, px)}</div>`;
/** a name and three words; the first letters stand in all three rows of the keyboard, once a page Æ, Ø or two of them */
const START = [['Alma', 'ko', 'pære', 'bil'], ['Oscar', 'sol', 'måne', 'æble'], ['Freja', 'ræv', 'hus', 'næse'], ['Noah', 'tog', 'gris', 'ørn'], ['Sofie', 'is', 'lampe', 'vase']];
const PAR = [['Alma', 'Noah'], ['Oscar', 'Sofie'], ['Freja', 'Amina'], ['Yusuf', 'Alma'], ['Noah', 'Oscar']];
const FAELLES = (a, b) => [...new Set([...a.toUpperCase()])].filter((x) => b.toUpperCase().includes(x));
S['K-169'] = {
  mode: 'tastatur', title: 'Mit navn på tastaturet', full: 'Barnet finder bogstaverne i sit eget navn på et dansk tastatur, farver tasterne og skriver navnet på en computer eller tablet. Det lærer, hvad mellemrumstasten gør.', short: 'Finde bogstaverne i sit eget navn på et tastatur',
  maal: 'At lære tastaturet at kende og finde bogstaverne i sit eget navn på det.', vite: 'Det handler ikke om fart. Et navnekort på bordet er en god hjælp. Tasterne viser store bogstaver, men på skærmen kommer der et lille bogstav, hvis man ikke holder skift nede. Æ og Ø sidder til højre for L, og Å sidder til højre for P.',
  l: [
    { i: 'Find tasterne, og farv dem. Find så det første bogstav i dit navn.', t: 'Mit navn på tastaturet: det første bogstav', zo: 'Se på billederne: Ved siden af hvert billede står ordets første bogstav. Barnet finder de samme bogstaver på tastaturet og farver tasterne. Så skriver det sit eget første bogstav på den tomme tast, farver det med en anden farve og trykker på det på et rigtigt tastatur.', navn: false, svar: (e) => { const w = pickOf(START, e.ctx).map((x) => x[0].toUpperCase()); return `Disse bogstaver farves: ${w.slice(0, 3).join(', ')} og ${w[3]}. Desuden barnets eget første bogstav.`; }, etter: 'Hvilke bogstaver begynder navnene i klassen med? Find dem på tastaturet.',
      d: [fast(128, (e) => { const [n, ...w] = pickOf(START, e.ctx); return raekke(128, [[barn(n, 92), n[0]], ...w.map((x) => [K.pic(P(x), 84), x[0].toUpperCase()])].map(([a, b]) => K.cell(`<div style="display:flex;align-items:center;gap:6px">${a}${tast(b, 50)}</div>`, 'flex:1 1 0;height:120px;padding:4px')).join('')); }, {}),
        tastatur, fast(100, () => raekke(100, `${K.small('Mit navn begynder med:', 'font-size:20px')}${tom(88)}`)), tegn('Mig', 200)] },
    { i: 'Skriv dit navn på tasterne. Farv de samme bogstaver på tastaturet.', t: 'Mit navn på tastaturet: hele navnet', zo: 'Se først på eksemplet: Hvert bogstav i navnet har sin egen tast. Barnet skriver sit navn efter navnekortet, ét bogstav på hver tast. Så farver det de samme taster på det store billede og trykker på dem i rækkefølge. Til sidst skriver det navnet på en rigtig computer eller tablet.', svar: 'Navnet er rigtigt, når det har de samme bogstaver i den samme rækkefølge som på navnekortet.', etter: 'Hvor mange forskellige taster er der i dit navn? Kommer et af bogstaverne to gange?',
      d: [fast(124, (e) => { const n = pickOf(['Noah', 'Amina', 'Freja', 'Sofie', 'Yusuf'], e.ctx); return raekke(124, `${barn(n, 104)}${[...n.toUpperCase()].map((b) => tast(b, 56)).join('')}<span style="font-size:34px;font-weight:800;color:${T.ink}">→</span>${skaerm(n, 92)}`); }),
        fast(140, () => `<div style="width:${W}px;height:140px;flex-shrink:0;display:grid;grid-template-columns:repeat(9,64px);grid-auto-rows:64px;gap:12px;justify-content:space-between;align-content:center">${Array.from({ length: 18 }, () => tom(64)).join('')}</div>`), tastatur, fast(126, () => raekke(126, `${K.small('Sådan ser det ud på skærmen:', 'width:118px;flex-shrink:0;white-space:normal;line-height:1.25;font-size:18px')}<div data-dk-box data-vk-draw="1" style="flex:1 1 0;height:118px;box-sizing:border-box;border:6px solid ${T.ink};border-radius:12px;background:#FFFFFF"></div>`))] },
    { i: 'Skriv dit navn og en vens navn. Hvilke bogstaver har I begge to?', t: 'Mit navn på tastaturet: min ven og mig', zo: 'Mellem navnene skal der være et mellemrum. Det laver man med den lange, tomme tast forneden. Barnet skriver de to navne i rækkerne, farver sine egne bogstaver med én farve og vennens med en anden. En tast med begge farver er et fælles bogstav.',
      svar: (e) => { const [a, b] = pickOf(PAR, e.ctx), y = FAELLES(a, b); return `I eksemplet har ${a} og ${b} ${y.length > 1 ? `${y.join(' og ')} til fælles.` : y.length ? `${y[0]} til fælles.` : 'ingen bogstaver til fælles.'} Hvad børnenes egne navne har til fælles, kommer an på navnene.`; }, etter: 'Skriv navnene på en computer eller tablet: først dit navn, så et mellemrum og til sidst vennens navn.',
      d: [fast(108, (e) => { const [a, b] = pickOf(PAR, e.ctx); return raekke(108, `${barn(a, 92)}${barn(b, 92)}<span style="font-size:34px;font-weight:800;color:${T.ink}">→</span>${skaerm(`${a}<span data-dak-mellem="1" style="display:inline-block;width:26px;height:10px;border:3px solid #F0784A;border-top:0;margin:20px 7px 0"></span>${b}`, 84)}`); }),
        fast(176, () => `<div style="width:${W}px;height:176px;flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between">${['Mig', 'Min ven'].map((t) => `<div style="display:flex;align-items:center;gap:8px;height:80px"><div style="width:76px;flex-shrink:0">${K.small(t, 'font-size:20px')}</div>${Array.from({ length: 9 }, () => tom(56)).join('')}</div>`).join('')}</div>`), tastatur, tegn('Vores fælles bogstaver', 130)] },
  ],
};

/* ================================================================ K-170 */
const FINGRE = ['Tommeltot', 'Slikkepot', 'Langemand', 'Guldbrand', 'Lille Peter Spillemand'];
/** written for this page; the names are the old ones. Rhymes: åh / gå, sky / ny, and sang / klang inside the last line */
const REMSE = ['Tommeltot vågner og gaber: »Åh, åh!«', 'Slikkepot peger: »Nu skal vi gå!«', 'Langemand rækker helt op til en sky.', 'Guldbrand har fået en ring, der er ny.', 'Lille Peter Spillemand spiller en sang: Kling, klang, kling, klang, klang!'];
/** the pairs of lines stay together, so the rhyme is still a rhyme when the fingers come in another order */
const ORDEN = [[0, 1, 2, 3, 4], [2, 3, 0, 1, 4], [4, 0, 1, 2, 3], [4, 2, 3, 0, 1], [0, 1, 4, 2, 3]];
const FARVE = [['rød', '#D12B2B'], ['blå', '#3D8DB5'], ['gul', '#F4C542'], ['grøn', '#5FAF5B'], ['orange', '#F0883A']];
const FORDEN = [[0, 1, 2, 3, 4], [3, 4, 0, 2, 1], [2, 0, 4, 1, 3], [1, 3, 2, 4, 0], [4, 2, 1, 0, 3]];
const hoejre = (e) => SV.noOf(e.ctx) % 2 === 0, nr5 = (e) => (SV.noOf(e.ctx) - 1) % 5;
const linjer5 = (j) => j.map((i) => REMSE[i]).join('\n');
S['K-170'] = {
  mode: 'fingerremse', title: 'Fingerremse: fra Tommeltot til Lille Peter Spillemand', full: 'Barnet hører en ny fingerremse, bevæger én finger ad gangen og lærer de gamle danske navne på fingrene. Det farver fingrene, sætter tal på dem og finder på sin egen remse.', short: 'Sige en fingerremse og kende navnene på fem fingre',
  maal: 'At lære fingrenes navne og forbinde ord, rytme og håndens bevægelse.', vite: 'Remsen er skrevet til dette ark, men navnene er gamle. Fingrene hedder også tommelfinger, pegefinger, langefinger, ringfinger og lillefinger. Er det svært at bevæge én finger ad gangen, kan barnet røre ved fingeren med den anden hånd. Kender familierne en fingerremse på et andet sprog?',
  l: [
    { i: 'Lyt til remsen, og bevæg fingrene. Farv fingrene.', zo: 'Læs remsen langsomt. Barnet bevæger den finger, vi hører om. Læs så farverne op, én ad gangen. Farverne kan også ses øverst på arket.', les: [['Fingerremse', linjer5([0, 1, 2, 3, 4])]], lesL: 'Læs højt', etter: 'Sig remsen en gang til med den anden hånd.',
      d: [fast(92, (e) => raekke(92, FORDEN[nr5(e)].map((c, i) => K.cell(`<div style="display:flex;align-items:center;gap:10px">${NA.zonder(`<div>${NA.kasi(66, { oikea: hoejre(e), mista: i + 1 })}</div>`)}<span data-dk-box data-dak-farve="${FARVE[c][0]}" style="display:block;width:36px;height:36px;border-radius:50%;border:2.4px solid ${T.ink};background:${FARVE[c][1]}"></span></div>`, 'flex:1 1 0;height:88px;padding:3px')).join(''))),
        { h: 584, make: (e) => { const o = FORDEN[nr5(e)]; return { html: `<div data-vk-draw="1" style="width:${W}px;height:584px;flex-shrink:0;display:flex;justify-content:center;line-height:0">${NA.kasi(584, { oikea: hoejre(e) })}</div>`, say: o.map((c, i) => `Farv ${FINGRE[i]} ${FARVE[c][0]}.`), key: o.map((c, i) => `${FINGRE[i]}: ${FARVE[c][0]}`), namen: '', ord: ['farver' + nr5(e)] }; } }] },
    { i: 'Lyt. Hvilken finger kommer først? Skriv 1–5 i ruderne.', zo: 'Læs remsen. Fingrene kan komme i en anden rækkefølge end på hånden. Barnet lytter efter fingerens navn og skriver tallet i ruden ved spidsen af den finger. Læs igen, og lad børnene gøre bevægelserne og sige med.', les: (e) => [['Fingerremse', linjer5(ORDEN[nr5(e)])]], lesL: 'Læs højt', etter: 'Er der nogen, der kan remsen udenad? Så må de vise den for de andre.',
      d: [{ h: 690, make: (e) => { const j = ORDEN[nr5(e)], o = hoejre(e), q = 600, spids = NA.SORMI.map(([x, y, a, l]) => [x + Math.sin(a * Math.PI / 180) * (l + 6.5), y - Math.cos(a * Math.PI / 180) * (l + 6.5)]), boxes = spids.map(([x, y], i) => `<div data-vk-opt="${i}" data-vk-w="${FINGRE[i]}" data-vk-right="1" data-vk-order="${j.indexOf(i) + 1}" style="position:absolute;left:${Math.round((o ? 100 - x : x) / 100 * q - 24)}px;top:${Math.round(y / 100 * q - 24)}px">${K.box}</div>`).join('');
        return { html: `<div class="vk-row" data-vk-row="0" data-vk-need="5" style="width:${W}px;height:690px;flex-shrink:0;display:flex;justify-content:center;align-items:flex-start"><div style="position:relative;width:${q}px;height:${q}px;line-height:0;margin-top:48px">${NA.kasi(q, { oikea: o })}${boxes}</div></div>`, say: [], key: j.map((i, n) => `${n + 1}: ${FINGRE[i]}`).join('\n'), namen: '', ord: ['remse' + nr5(e)], rad: 1 }; } }] },
    { i: 'Lav jeres egen fingerremse. Tegn et billede til hver finger.', t: 'Fingerremse: vores egen', zo: 'Hver finger får et billede og et ord. To af ordene skal rime. Øverst er der et rimpar, I kan bruge, men find gerne på jeres eget. Vrøvleord er tilladt. Du skriver ordene på linjerne.', svar: (e) => { const [a, b] = pickOf([['hus', 'mus'], ['sol', 'stol'], ['kat', 'hat'], ['ko', 'sko'], ['is', 'gris']], e.ctx); return `Rimparret på billederne: ${a} – ${b}. Alle jeres egne remser er rigtige.`; }, etter: 'Vis remsen for en anden klasse, eller lær den fra jer derhjemme.',
      d: [stripe([['hus', 'mus'], ['sol', 'stol'], ['kat', 'hat'], ['ko', 'sko'], ['is', 'gris']], 96),
        fast(582, (e) => `<div style="width:${W}px;height:582px;flex-shrink:0;display:flex;flex-direction:column;gap:10px">${[0, 1, 2, 3, 4].map((i) => `<div style="display:flex;align-items:center;gap:14px;height:108px;flex-shrink:0">${NA.zonder(`<div style="line-height:0">${NA.kasi(100, { oikea: hoejre(e), mista: i + 1 })}</div>`)}<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:210px;height:108px;flex-shrink:0"></div><div style="flex:1 1 0;min-width:0;border-bottom:2px solid #8B8479;height:78px"></div></div>`).join('')}</div>`)] },
  ],
};

/* ================================================================ K-171 */
const rr = (id, w, say, key) => ({ w, pic: 'd:ruutu-' + id, say, key: `${w}: ${key}` });
const SANDT = [['karhu', 'bjørnen', 'Bjørnen sover i sin hule om vinteren.'], ['kala', 'fisken', 'Fisken svømmer i vandet.'], ['vene', 'båden', 'Båden flyder på søen.'], ['hevonen', 'hesten', 'Hesten står på marken.'], ['lumiukko', 'snemanden', 'Børnene har lavet en snemand.'], ['sieni', 'pindsvinet', 'Pindsvinet går forbi svampen.']];
const OPFUNDET = [['kissa', 'katten med vinger', 'Katten har vinger og flyver.', 'Katte har ikke vinger.'], ['orava', 'egernet, der taler', 'Egernet fortæller med ord, hvordan det har det.', 'Egern kan ikke tale.'], ['talo', 'huset, der går', 'Huset går en tur.', 'Huse har ikke ben.'], ['pyora', 'fisken på cykel', 'Fisken cykler hen ad gaden.', 'Fisk lever i vandet.'], ['lehma', 'koen, der hopper', 'Koen hopper over månen.', 'Så højt kan ingen hoppe.'], ['hiiri', 'kæmpemusen', 'Musen er meget større end elefanten.', 'Mus er små.']];
const REKLAME = [['auto', 'legetøjsbilen', '»Køb bilen i dag, og få en bil gratis!«'], ['keksi', 'småkagen', '»Verdens bedste småkage!«'], ['nalle', 'bamsen', '»Alle vil have denne bamse!«'], ['kenka', 'skoen', '»Med disse sko løber du hurtigere end alle andre!«'], ['mehu', 'saften', '»Drik den, så er du altid glad!«'], ['reppu', 'rygsækken', '»Køb nu, før der ikke er flere tilbage!«']];
const sandt = SANDT.map(([id, w, s]) => rr(id, w, s, 'det passer')), opfundet = OPFUNDET.map(([id, w, s, y]) => rr(id, w, s, `fundet på. ${y}`)), reklame = REKLAME.map(([id, w, s]) => rr(id, w, s, 'reklame'));
const K3 = [{ id: 'det passer', w: 'det passer', p: 'd:media-totta' }, { id: 'fundet på', w: 'fundet på', p: 'd:media-keksitty' }, { id: 'reklame', w: 'reklame', p: 'd:media-mainos' }];
S['K-171'] = {
  mode: 'passerdet', title: 'Passer det? Billede, video og reklame', full: 'Barnet ser på små skærme og tænker: Kan det ske i virkeligheden, har nogen fundet på det, eller vil nogen sælge os noget? Det fortæller, hvordan man kan se det.', short: 'Tænke over, om noget på en skærm passer eller er reklame',
  maal: 'At opdage, at et billede, en video eller en reklame er lavet af nogen, og at man må spørge.', vite: 'Billeder og videoer kan laves om, og en computer kan finde på dem, så de ser rigtige ud. Også voksne kan have svært ved at se forskel. Det vigtigste spørgsmål er: »Hvem kan jeg spørge?« Historier, som nogen har fundet på, er sjove, og der er ikke noget galt med dem.',
  l: [
    { i: 'Kan det ske i virkeligheden? Farv ringen under ja eller nej.', zo: 'Se på skærmen sammen. Læs sætningen. Barnet tænker over, om det kan ske i virkeligheden, og fortæller, hvordan det ved det.', etter: 'Find på en skør video, som ikke kan passe. Spil den for de andre.', d: [tabell({ n: 4, leadW: 200, cols: K.tommel, pools: [sandt, opfundet] })] },
    { i: 'Passer det, er det fundet på, eller er det reklame? Farv ringen.', zo: 'Læs, hvad der vises eller siges på skærmen. En reklame vil have os til at købe noget, og derfor fortæller den kun gode ting. Barnet leder efter spor: et prisskilt, stjerner eller noget umuligt.', svar: 'Hvis barnet giver en god grund til et andet svar, så tal om det.', etter: 'Hvor har I set reklamer i dag?', d: [tabell({ n: 6, leadW: 142, cols: K3, pools: [sandt, opfundet, reklame] })] },
    { i: 'Se på skærmen. Tegn det samme, men så det ikke passer mere.', t: 'Passer det? Jeg laver billedet om', zo: 'På den øverste skærm er der noget, som godt kan passe. På den nederste tegner barnet det samme, men laver én ting om. En ven finder det, der er lavet om. Tal til sidst om, hvem man kan spørge, når man er i tvivl.', svar: 'Alt, hvad barnet laver om, er rigtigt, når det kan fortælle, hvad der ikke passer.', etter: 'Slå noget op, I er i tvivl om, i en fagbog eller på biblioteket.',
      d: [fast(268, (e) => raekke(268, K.pic('d:ruutu-' + pickOf(['hevonen', 'vene', 'kala', 'lumiukko', 'sieni'], e.ctx), 356))), fast(360, () => raekke(360, `<div data-dk-box data-vk-draw="1" style="width:560px;height:356px;box-sizing:border-box;border:14px solid ${T.ink};border-radius:18px;background:#FFFFFF"></div>`)), felt('Jeg kan spørge')] },
  ],
};

/* ================================================================ K-186 */
const LYDEN = {
  s: ['sss', 's', 'Tænderne er tæt sammen, og luften hvisler ud.'], m: ['mmm', 'm', 'Læberne er lukkede. Læg en finger på næsen: Den summer.'], f: ['fff', 'f', 'Tænderne foroven rører ved underlæben, og du puster.'], l: ['lll', 'l', 'Tungens spids rører lige bag tænderne foroven.'],
  i: ['iii', 'ie', 'Mundvigene går ud til siden, som når du smiler.'], o: ['ooo', 'oo', 'Læberne er små og runde.'], å: ['ååå', 'aa2', 'Læberne er runde, og munden er mere åben, end når du siger »ooo«.'],
};
/** a sound, the word that has it, words that do not have it anywhere */
const HVOR = [['s', 'sol', 'kat lampe måne'], ['s', 'hus', 'ko bil hund'], ['m', 'mus', 'hest sol kat'], ['m', 'lampe', 'bold saks ost'], ['m', 'kam', 'ske lås pude'], ['f', 'fisk', 'gris is hund'], ['f', 'sofa', 'stol bord seng'], ['f', 'fly', 'bil bus tog'], ['l', 'løve', 'ko giraf tiger'], ['l', 'bil', 'bus tog hest'], ['l', 'lam', 'gris ko and'], ['i', 'bi', 'mus snegl myre'], ['i', 'gris', 'ko hund hest'], ['i', 'is', 'kage ost æg'], ['o', 'ko', 'hund hest kat'], ['o', 'sko', 'hue vest hat'], ['o', 'sol', 'sky hus træ'], ['å', 'gås', 'høne and kat'], ['å', 'bål', 'bil hus is'], ['å', 'skål', 'ske glas gryde']];
const MUNDE = HVOR.map(([l, r, x]) => v(`»${LYDEN[l][0]}«. ${LYDEN[l][2]} I hvilket ord hører du »${LYDEN[l][0]}«?`, r, x, { lead: 'd:mond-' + LYDEN[l][1], l, key: `»${LYDEN[l][0]}« hører du i ${r}` }));
const LYDMUND = (l) => ({ id: l, w: '', html: (px) => `<div style="display:flex;align-items:center;gap:8px;line-height:0">${K.pic('d:mond-' + LYDEN[l][1], px)}${K.pic(P({ o: 'ko', å: 'gås' }[l]), px)}</div>` });
S['K-186'] = {
  mode: 'mundlyd', title: 'Hvad gør munden, når du siger s, m og f?', full: 'Barnet ser i et spejl og mærker, hvad læber, tænder og tunge gør, når det siger en lyd. Så finder det lyden i et ord. Til sidst skelner det mellem »ooo« og »ååå«.', short: 'Mærke, hvad munden gør, og finde lyden i et ord',
  maal: 'At sige en lyd tydeligt og mærke, hvad læber, tænder og tunge gør.', vite: 'Sig lyden, ikke bogstavets navn: »sss«, ikke »ess«. Alle lyde på arket kan holdes længe. Kan barnet ikke sige en lyd endnu, så sig bare selv ordet tydeligt igen. Er du i tvivl om barnets udtale, så spørg skolens tale-hørelærer.',
  l: [
    { i: 'Gør som munden på billedet, og sig lyden. Sæt ring om ordet med lyden.', zo: 'Stil et spejl på bordet. Se på munden, og gør det samme. Sig så de to ord langsomt: I hvilket ord hører du lyden? Barnet sætter ring om billedet.', etter: 'Sig en lyd uden stemme, kun med munden. Kan de andre se, hvilken det er?', d: [velg({ n: 4, k: 2, bank: MUNDE, together: (x, out) => !out.some((o) => o.l === x.l), free: true })] },
    { i: 'Se på munden, og sig lyden. Hvilket af de tre ord har lyden?', t: 'Hvad gør munden? Find lyden i tre ord', zo: 'Sig lyden længe, og sig så de tre ord. Lyden kan være først, i midten eller til sidst i ordet. Barnet sætter ring om billedet.', etter: 'Find et ord mere med hver lyd.', d: [velg({ n: 5, k: 3, picMax: 112, bank: MUNDE, together: (x, out) => !out.some((o) => o.l === x.l), free: true })] },
    { i: 'Hører du »ooo« som i ko eller »ååå« som i gås? Farv ringen.', t: 'Hvad gør munden? Hør forskel på o og å', zo: 'Se jer i spejlet: Ved »ooo« er munden lille og rund, ved »ååå« er den mere åben. Sig ordet, og lad barnet sige det efter. Hvilken mund passer?', etter: 'Sig »ko« og »gås« med meget lange lyde. Hvem kan holde dem længst?',
      d: [tabell({ n: 6, headH: 128, colPx: 96, cols: ['o', 'å'].map(LYDMUND), pools: ['sol sko stol krone rose telefon', 'bål lås skål måne måge båd'].map((q, j) => q.split(' ').map((w) => ({ w, pic: P(w), say: w, key: `${w}: »${j ? 'ååå' : 'ooo'}«` }))) })] },
  ],
};
module.exports = S;
