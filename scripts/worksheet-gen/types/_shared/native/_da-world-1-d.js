/**
 * _da-world-1-d.js: 1. klasse, ting og teknologi (egenskaber, pant, mekanismer, tømmerflåde, opfindelse) og foråret.
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'];

  P.push({ id: 'G1-898', per: 2, title: 'Sortér efter egenskab: blød, hård, glat eller ru', but: 'Mærke på ting og sortere dem efter én egenskab ad gangen.',
    ins: ['Er tingen blød eller hård? Sæt ring om. Find ting i klassen, og tegn.', 'Blød eller hård? Glat eller ru? Sæt ring om.', 'Glat eller ru? Sæt ring om. Hvad passer ikke? Sæt kryds. Skriv.'],
    how: 'Læg ting i en pose. Barnet mærker uden at kigge og siger ét ord: blød, hård, glat eller ru. Sortér derefter de samme ting på to måder.',
    know: 'En egenskab fortæller, hvordan en ting er: blød, hård, glat, ru, bøjelig eller stiv. Den samme ting kan have flere egenskaber. Glas er både hårdt og glat.',
    lv: (lv, c) => {
      const bl = [['!ull', 'uld'], ['w:kudde', 'en pude'], ['2:ullvante', 'en vante'], ['toys/teddy_bear', 'en bamse'], ['!bomull', 'vat']], ha = [['w:sten', 'en sten'], ['!nokkel', 'en nøgle'], ['around the house/hammer', 'en hammer'], ['2:planka', 'et bræt'], ['around the house/spoon', 'en ske']];
      const gl = [['su/glas', 'et glas'], ['around the house/mirror', 'et spejl'], ['around the house/plate', 'en tallerken'], ['classroom/ruler', 'en lineal']], ru = [['1:ecorce', 'bark'], ['!sandpapir', 'sandpapir'], ['camping/pinecone', 'en kogle'], ['!doermatte', 'en dørmåtte']];
      const bh = (n, a, b) => c.tri('Er tingen blød eller hård? Sæt ring om.', ['blød', 'hård'], [bl, ha], n, { min: a, max: b }), gr = (n, a, b) => c.tri('Er tingen glat eller ru? Sæt ring om.', ['glat', 'ru'], [gl, ru], n, { min: a, max: b });
      const q = [['Tre ting er bløde. Hvad passer ikke?', 'sømmet', ['puden', 'ulden', 'bamsen']], ['Tre ting er hårde. Hvad passer ikke?', 'halstørklædet', ['stenen', 'hammeren', 'nøglen']], ['Tre ting er glatte. Hvad passer ikke?', 'barken', ['spejlet', 'glasset', 'ruden']], ['Tre ting er ru. Hvad passer ikke?', 'spejlet', ['barken', 'sandpapiret', 'koglen']]];
      if (lv === 1) return [bh(4, 64, 84), c.dessine('Find ting i klassen. Tegn dem på den rigtige side.', ['blød', 'hård'], { min: 180, max: 300 })];
      if (lv === 2) return [bh(4, 56, 66), gr(4, 56, 66)];
      return [gr(3, 54, 64), c.q('Hvad passer ikke? Sæt kryds.', q, 3), c.ecris(`Hvordan er ${c.un(['en svamp', 'en lineal', 'en sten', 'en stofpose', 'en elastik'])}? Skriv to egenskaber.`, 1, 'Den er')];
    } });

  P.push({ id: 'G1-012', per: 2, title: 'Pant: Dåsens og flaskens rejse', but: 'Fortælle, hvad der sker med en dåse med pant, og regne pant ud.',
    ins: ['Hvad sker først? Skriv 1, 2 og 3. Hvad er der pant på? Sæt kryds.', 'Skriv 1 til 5. Hvad er der pant på? Sæt kryds. Regn ud.', 'Regn panten ud. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: 'Tag tomme flasker og dåser med i klassen, og find pantmærket med A, B eller C. Leg derefter flaskeautomat og butik.',
    know: 'Pant A er 1 krone for dåser og glasflasker under en liter. Pant B er 1,50 kr. for små plastflasker, og pant C er 3 kroner for flasker på en liter og mere. Gamle dåser bliver smeltet om til nye dåser. Dåsen skal være hel, så automaten kan læse stregkoden.',
    safe: 'Saml kun hele flasker og dåser. Knust glas er en opgave for en voksen.',
    lv: (lv, c) => {
      const S = [['w:tomburk', 'Vi drikker dåsen tom.'], ['su/pantautomat', 'Vi lægger den i automaten.'], ['w:lastbil', 'En lastbil henter dåserne.'], ['w:smaltugn', 'Metallet bliver smeltet.'], ['w:laskburk', 'Den bliver til en ny dåse.']];
      const ja = [['w:laskburk', 'dåse med sodavand'], ['w:petliten', 'lille flaske med vand'], ['w:petstor', 'stor flaske med vand']], nej = [['w:mjolk', 'mælk i karton'], ['w:glasburk', 'glas med syltetøj'], ['w:konserv', 'dåse med majs'], ['w:tub', 'tube med creme']];
      const pant = (n, a, b) => c.coche('Hvad er der pant på? Sæt tre krydser.', ja, nej, 3, 3, { cols: n, min: a, max: b, figMax: n > 3 ? 78 : 88 });
      const AR = { A: ['w:laskburk', 1], B: ['w:petliten', 1.5], C: ['w:petstor', 3] }, regel = c.regle('Pant: dåse 1 krone, lille plastflaske 1,50 kr., stor flaske 3 kroner.');
      const kr = (s) => s, sum = (id) => id.split('').reduce((a, k) => a + AR[k][1], 0);
      const pose = (id, nr) => `<div class="l2-card" style="flex:1 1 0;display:flex;align-items:center;gap:6px;padding:0 12px;min-width:0">${id.split('').map((k, i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:68px;line-height:1">${K.S.fig(K.fig(AR[k][0]), { A: 46, B: 40, C: 66 }[k], i)}</div>`).join('')}<span class="s1-word" data-dk-box style="font-size:22px;margin-left:auto">=</span><div data-c3-item="p${nr}" data-c3-key="${sum(id)}">${K.N.S.numBox(48)}</div><span class="s1-word" data-dk-box style="font-size:18px">kroner</span></div>`;
      const regn = (L, rows) => c.art('Hvor meget pant får man? Regn ud, og skriv.', (px) => { const h = Math.floor((px - 6 * (rows - 1)) / rows); return `<div style="display:flex;flex-direction:column;gap:6px;width:675px">${rows === 1 ? `<div style="display:flex;gap:10px;height:${h}px">${L.map((x, i) => pose(x, i + 1)).join('')}</div>` : L.map((x, i) => `<div style="display:flex;height:${h}px">${pose(x, i + 1)}</div>`).join('')}</div>`; }, { min: rows * 78, max: rows * 92, key: L.map((x, i) => `${i + 1}: ${kr(sum(x))} kroner`).join(' · '), words: L });
      const L2 = [['AA', 'CA'], ['BB', 'CC'], ['CA', 'BB'], ['CC', 'AA'], ['AC', 'BB']][(c.no - 1) % 5], L3 = [['BBA', 'CCA'], ['AAA', 'CBB'], ['CAC', 'BAB'], ['BBC', 'AAC'], ['CCC', 'ABB']][(c.no - 1) % 5];
      if (lv === 1) return [c.ordre('Hvad sker først? Skriv 1, 2 og 3.', [S[0], S[1], S[4]], { max: 230 }), pant(3, 104, 150)];
      if (lv === 2) return [c.ordre('Hvad sker først? Skriv 1 til 5.', S, { cols: 5, max: 200 }), pant(6, 116, 150), regel, regn(L2, 1)];
      return [regel, regn(L3, 2), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Automaten læser stregkoden.', 'Flasken skal være tom.', 'En gammel dåse kan blive til en ny.', 'Man får penge tilbage i butikken.'], ['Syltetøjsglasset hører til i automaten.', 'Der er pant på mælkekartonen.', 'Dåsen giver mere end den store flaske.', 'Man må gerne mase dåsen flad først.'], 4, { min: 42, max: 50 }), c.ecris('Hvorfor er der pant på flasker og dåser, tror du?', 2, 'Der er pant, fordi')];
    } });

  P.push({ id: 'G1-013', per: 2, title: 'Hvordan åbner den? Hængsel, lås og lynlås', but: 'Undersøge, hvilken del der hjælper med at åbne og lukke ting.',
    ins: ['Hvilken del hører til? Træk streger. Hvordan åbner du? Sæt kryds.', 'Hvilken del hører til? Træk streger. Hvad kan der ske? Sæt kryds.', 'Hvad hedder delen? Skriv. Hvordan virker den? Sæt kryds. Tegn.'],
    how: 'Åbn og luk rigtige ting først: en skabslåge, en jakke, en taske og en drikkedunk. Hvilken del bevæger sig?',
    know: 'Et hængsel lader en dør dreje. Lynlåsens skyder presser tænderne ind i hinanden. En burrelukning har små kroge på den ene side og bløde løkker på den anden. En lås holder noget lukket, til man bruger nøglen eller koden.',
    safe: 'Pas på fingrene ved døre og låger. Den farlige side er den med hængslet.',
    lv: (lv, c) => {
      const R = [['w:dorr', 'dør', 'w:gangjarn', 'hængsel'], ['w:jackzip', 'jakke', 'w:kuggar', 'lynlås'], ['w:kardsko', 'sko', 'w:krokar', 'burrelukning'], ['w:skruvflaska', 'flaske', 'w:ganga', 'skruelåg'], ['w:ryggsack', 'rygsæk', 'w:spanne', 'klikspænde'], ['toys/bicycle', 'cykel', 'around the house/lock', 'lås']].map((x) => [...x, x[1], x[3]]);
      const q = [['Hvordan åbner du flasken?', 'Jeg drejer på låget.', ['Jeg trækker en skyder ned.', 'Jeg klemmer på et spænde.']], ['Hvad åbner du en cykellås med?', 'en nøgle', ['en dåseåbner', 'en snor']], ['Hvilken del lader døren dreje?', 'hængslet', ['dørmåtten', 'ruden']], ['Hvad hører du, når du åbner en burrelukning?', 'en flænsende lyd', ['musik', 'vand, der løber']], ['Hvordan åbner du lynlåsen?', 'Jeg trækker skyderen ned.', ['Jeg drejer den rundt.', 'Jeg drejer håndtaget rundt.']]];
      const dele = [['w:gangjarn', 'Døren drejer på et', 'hængsel'], ['w:kuggar', 'Jakken lukkes med en', 'lynlås'], ['w:spanne', 'Rygsækken klikker med et', 'klikspænde'], ['around the house/lock', 'Cyklen er låst med en', 'lås'], ['w:krokar', 'Skoen lukkes med en', 'burrelukning']];
      const HVIS = [['Låget på flasken er løst. Hvad kan der ske?', 'Vandet løber ud.', ['Flasken bliver låst.', 'Vandet fryser til is.']], ['Du glemmer at låse cyklen. Hvad kan der ske?', 'Nogen kan tage den.', ['Den kan ikke køre mere.', 'Dækkene bliver flade.']], ['Rygsækken er ikke lukket. Hvad kan der ske?', 'Noget kan falde ud.', ['Den bliver meget tungere.', 'Den bliver låst.']], ['Burrelukningen er fuld af fnug. Hvad sker der?', 'Skoen går let op.', ['Skoen bliver for lille.', 'Skoen sidder bedre fast.']], ['Lynlåsen er i stykker. Hvad sker der?', 'Jakken står åben.', ['Jakken bliver varmere.', 'Jakken bliver låst.']]];
      const h = 'Hvilken del hører til? Træk streger.';
      if (lv === 1) return [c.relie(h, R.slice(0, 5), 4, { min: 76, max: 104, lw: 230, rw: 290 }), c.q('Hvordan gør du? Sæt kryds.', q, 1)];
      if (lv === 2) return [c.relie(h, R, 6, { min: 54, max: 66, lw: 230, rw: 290 }), c.q('Hvad sker der? Sæt kryds.', HVIS, 1)];
      return [c.mots('Hvad hedder delen? Skriv.', dele, 4, { min: 52, max: 62 }), c.q('Hvordan virker den? Sæt kryds.', q, 1), c.dessine(c.un(['Tegn en madkasse, som er let at åbne med kolde fingre.', 'Tegn en taske, som ikke kan gå op af sig selv.', 'Tegn en æske med et hemmeligt låg.', 'Tegn en jakke, som er let at lukke.', 'Tegn et skab med en lås, du selv finder på.']), '', { min: 120, max: 230 })];
    } });

  P.push({ id: 'G1-642', replaces: true, per: 2, title: 'Vi bygger en tømmerflåde', but: 'Tegne, bygge og prøve en flåde, der kan bære en last.',
    ins: ['Hvad flyder? Sæt to krydser. Byg og tegn flåden. Skriv tallet.', 'Vælg materialer. Tegn flåden. Sæt ring om. Byg, prøv, og skriv tallet.', 'Tegn, og skriv delenes navne. Sæt ring om. Byg, prøv, og skriv.'],
    how: 'Arbejd i grupper på to eller tre. Tegn først, byg derefter, og prøv flåden i en balje med vand. Læg små sten på én ad gangen, til flåden synker. Ret den, og prøv igen.',
    know: 'En bred flåde bærer mere og vælter ikke så let som en smal. En tom og lukket mælkekarton flyder godt, fordi den er fuld af luft.',
    safe: 'En voksen er altid ved baljen, og den tømmes, når I er færdige. Tør vand på gulvet op med det samme.',
    lv: (lv, c) => {
      const fl = [['w:korkar', 'propper'], ['w:pinnar', 'træpinde'], ['P:mjolk', 'tom mælkekarton'], ['2:planka', 'et bræt']], sy = [['w:sten', 'en sten'], ['!nokkel', 'en nøgle'], ['2:spikar', 'søm'], ['!mutter', 'en møtrik']];
      const mat = [['w:korkar', 'propper'], ['w:pinnar', 'træpinde'], ['P:mjolk', 'kartoner'], ['w:snore', 'snor'], ['w:tejp', 'tape'], ['2:sugror', 'sugerør']];
      const r = ['En bred flåde vælter ikke så let.', 'En prop flyder.', 'Snoren holder pindene sammen.', 'En tom og lukket karton flyder.'], f = ['En sten flyder lige så godt som en prop.', 'Flåden stiger, når jeg lægger sten på.', 'En nøgle flyder.', 'Et jernsøm flyder.'];
      const tal = c.mots('Læg små sten på, én ad gangen.', [['', 'Så mange sten kunne flåden bære:', '']], 1, { nobank: true, min: 52, max: 60 }); tal.key = 'gruppens eget tal';
      if (lv === 1) return [c.coche('Hvad flyder? Sæt to krydser.', fl, sy, 2, 2, { cols: 4, min: 120, max: 160 }), c.dessine(c.un(['Byg en flåde. Tegn den.', 'Byg en bred flåde. Tegn den.', 'Byg en flåde med sejl. Tegn den.', 'Byg en flåde af pinde. Tegn den.', 'Byg en flåde med plads til en figur. Tegn den.']), '', { min: 230, max: 380 }), tal];
      if (lv === 2) return [c.liste('Hvad vil I bruge? Sæt kryds.', c.melange(mat), { cols: 3, min: 58, max: 74 }), c.dessine('Tegn flåden, før I bygger den.', '', { min: 150, max: 260 }), c.vf('Rigtigt eller forkert? Sæt ring om.', r, f, 3, { min: 42, max: 50 }), tal];
      return [c.dessine('Tegn flåden. Skriv, hvad delene hedder.', '', { min: 170, max: 280 }), c.vf('Rigtigt eller forkert? Sæt ring om.', r, f, 3, { min: 42, max: 50 }), tal, c.ecris('Hvordan kan flåden blive bedre?', 2, 'Næste gang vil vi')];
    } });

  P.push({ id: 'G1-975', per: 2, title: 'Min opfindelse', but: 'Finde på en løsning på et lille problem og fortælle, hvordan den virker.',
    ins: ['Hvad hjælper? Træk streger. Vælg et problem. Tegn en opfindelse.', 'Hvad hjælper? Træk streger. Tegn en opfindelse med to pile. Giv den navn.', 'Vælg et problem. Tegn, og sæt to pile. Skriv, hvad opfindelsen kan.'],
    how: 'Tal om små problemer på en skoledag. Lad børnene tegne først og bygge en model af papir og karton bagefter. Lad dem spørge to andre: »Hvad kan blive bedre?«',
    know: 'En opfinder ser et problem, får en idé, prøver og retter. Næsten ingen opfindelser er helt gode første gang.',
    lv: (lv, c) => {
      const R = [['!votteborte', 'Vanten bliver væk.', '!nimilappu', 'en navnelap'], ['6:laitrenverse', 'Mælken vælter.', '!kopplokk', 'et låg, der slutter tæt'], ['!tungsekk', 'Tasken er tung.', '!hjulsekk', 'hjul og håndtag'], ['o:stjarnor', 'Skolevejen er mørk.', 'su/refleks', 'en refleks']].map((x) => [...x, x[1], x[3]]);
      const PR = [['!votteborte', 'Vanten bliver væk.'], ['6:laitrenverse', 'Mælken vælter.'], ['!tungsekk', 'Tasken er tung.'], ['o:stjarnor', 'Skolevejen er mørk.'], ['!vaatsko', 'Skoen bliver våd.'], ['!blyanttrill', 'Blyanten triller ned.']];
      if (lv === 1) return [c.relie('Hvad hjælper? Træk streger.', R, 3, { min: 74, max: 92 }), c.choix('Vælg et problem. Sæt kryds.', c.prends(PR, 2), { cols: 2, max: 150 }), c.dessine('Tegn en opfindelse, der hjælper.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Hvad hjælper? Træk streger.', R, 4, { min: 62, max: 70 }), c.dessine(`${c.un(['Skoen bliver våd.', 'Blyanten triller ned.', 'Huen bliver væk.', 'Cykellygten er løbet tør for strøm.', 'Isen smelter for hurtigt.'])} Tegn en opfindelse, der hjælper. Sæt to pile.`, '', { min: 170, max: 290 }), c.ecris('Hvad hedder din opfindelse?', 1, 'Den hedder')];
      return [c.choix('Vælg et problem, eller find selv på et.', c.prends(PR, 3), { cols: 3, max: 130 }), c.dessine('Tegn opfindelsen. Vis med to pile, hvad delene gør.', '', { min: 165, max: 260 }), c.ecris('Hvad hedder den, og hvad kan den?', 2, 'Den hedder'), c.ecris('Hvordan kan den blive endnu bedre?', 1, 'Den bliver bedre, når')];
    } });

  P.push({ id: 'G1-765', per: 2, title: 'Forårstegn: vintergæk, erantis og anemone', but: 'Kende de første forårsblomster og andre tegn på forår.',
    ins: ['Hvad hedder forårstegnet? Træk streger. Tegn et, du har set.', 'Hvad passer til forårstegnet? Træk streger. Er det forår? Sæt ring om.', 'Hvad hedder blomsten? Skriv. Hvad kommer først? Skriv 1, 2 og 3.'],
    how: 'Gå en tur med forårstegn på en liste, og sæt en streg, hver gang I ser et. Gå den samme tur igen to uger senere. Slut af med at klippe gækkebreve med en vintergæk i.',
    know: 'Vintergækken er hvid og kan blomstre allerede i februar. Erantis er gul og blomstrer fra februar til april. Den hvide anemone blomstrer i skoven, før bøgen får blade omkring den 1. maj. Et gækkebrev har prikker i stedet for et navn: Den, der gætter forkert, giver et påskeæg.',
    safe: 'I ser på blomsterne og smager ikke. Vask hænder bagefter.',
    lv: (lv, c) => {
      const M = { vg: ['su/schneegloeckchen', 'vintergæk', 'en hvid blomst, der hænger'], er: ['!erantis', 'erantis', 'en lille, gul blomst i haven'], an: ['su/vitsippa', 'anemone', 'en hvid blomst i skoven'], kr: ['su/krokus', 'krokus', 'en blomst, der ligner et bæger'], hu: ['su/humla-ovan', 'humlebi', 'brummer fra blomst til blomst'], vi: ['w:sadesarla', 'vipstjert', 'vipper med sin lange hale'], kn: ['w:knoppkvist', 'knopper', 'folder sig ud til blade'], gb: ['su/da-gaekkebrev', 'gækkebrev', 'har prikker i stedet for et navn'] };
      const FI = [['vg', 'er', 'hu', 'vi'], ['an', 'kr', 'kn', 'gb'], ['er', 'an', 'gb', 'vi'], ['vg', 'kr', 'hu', 'kn'], ['er', 'kr', 'kn', 'vi']][(c.no - 1 + (lv === 2 ? 1 : 0)) % 5];
      const JA = { vg: 'Vintergækken titter frem.', er: 'Erantis lyser gult i haven.', an: 'Anemonen blomstrer i skoven.', kr: 'Krokus springer ud i græsset.', hu: 'Den første humlebi brummer.', vi: 'Vipstjerten kommer tilbage.', kn: 'Knopperne folder sig ud.' }, ja = Object.keys(JA).filter((k) => !FI.includes(k)).map((k) => [M[k][0], JA[k]]), nej = [['su/kastanie', 'Kastanjerne falder ned.'], ['su/lovhog', 'Bladene ligger i en stor bunke.'], ['su/luciatag', 'Vi går i luciaoptog.']];
      if (lv === 1) return [c.relie('Hvad hedder forårstegnet? Træk streger.', FI.map((k) => [M[k][0], '', '', M[k][1], M[k][1], M[k][1]]), 4, { min: 78, max: 108, lw: 230, rw: 270 }), c.dessine('Tegn et forårstegn, du har set.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Hvad passer til forårstegnet? Træk streger.', FI.map((k) => [M[k][0], M[k][1], '', M[k][2], M[k][1], '']), 4, { min: 60, max: 70, lw: 260, rw: 320 }), c.vf('Er det et tegn på forår? Sæt ring om.', ja, nej, 4, { labels: JN, min: 58, max: 68 })];
      const S3 = [[['su/schneegloeckchen', 'Vintergækken blomstrer.'], ['su/vitsippa', 'Anemonen blomstrer i skoven.'], ['su/buchenzweig', 'Bøgen har fået blade.']], [['!erantis', 'Erantis blomstrer i februar.'], ['su/buchenzweig', 'Bøgen får blade i maj.'], ['su/sankthans-baal', 'Vi ser på sankthansbålet i juni.']]][c.no % 2];
      return [c.mots('Hvad hedder blomsten? Skriv.', ['vg', 'er', 'an', 'kr'].map((k) => [M[k][0], '', M[k][1]]), 4, { cols: 2, min: 66, max: 82 }), c.ordre('Hvad kommer først? Skriv 1, 2 og 3.', S3, { min: 170, max: 220 }), c.ecris('Hvilket forårstegn har du set? Hvor?', 2, 'Jeg har set')];
    } });

  P.push({ id: 'G1-955', per: 2, title: 'Så og plante: Hvad gør vi først?', but: 'Så frø i den rigtige rækkefølge og kende redskaberne.',
    ins: ['Hvad gør vi først? Skriv 1, 2 og 3. Tegn det, du såede.', 'Skriv 1, 2, 3 og 4. Hvad bruger vi redskabet til? Træk streger.', 'Skriv 1 til 5. Hvad hedder redskabet? Skriv. Fortæl, hvordan man sår.'],
    how: 'Så karse på vat: Den kan klippes efter cirka en uge. Så ærter eller solsikker i potter i vindueskarmen i april, og plant dem ud, når nattefrosten er forbi.',
    know: 'Et frø skal bruge vand, luft og varme for at spire. Planten skal også bruge lys. Der kan være nattefrost langt ind i maj, så de små planter skal først ud, når nætterne er lune.',
    safe: 'Vask hænder, når I har rørt ved jord. Frø fra en frøpose er ikke mad.',
    lv: (lv, c) => {
      const RAD = [['w:sa1', 'Jeg laver et hul i jorden.', 'hul'], ['w:sa2', 'Jeg lægger frøene i hullet.', 'frø'], ['w:sa3', 'Jeg dækker frøene med jord.', 'dækker'], ['!taimirivi', 'De små planter kommer op.', 'planter'], ['w:sa5', 'Radiserne er klar.', 'klar']];
      const AERT = [['!hernemaa', 'Jeg lægger en ært i jorden.', 'jorden'], ['!herneitaa', 'Ærten spirer.', 'spirer'], ['!hernetaimi', 'Planten kommer op af jorden.', 'op'], ['!hernekukka', 'Planten blomstrer.', 'blomstrer'], ['!hernepalko', 'Der kommer bælge med ærter.', 'bælge']];
      const S3 = [RAD.slice(0, 3), [['w:sa1', 'Jeg laver et hul.', 'hul'], ['!istutus', 'Jeg sætter planten i hullet.', 'plante'], ['!painallus', 'Jeg trykker jorden fast.', 'trykker']], AERT.slice(0, 3), [['!kannuhana', 'Jeg fylder vandkanden.', 'fylder'], ['w:sa4', 'Jeg vander frøene.', 'vander'], ['!kannuhylly', 'Jeg stiller kanden på plads.', 'plads']], [['!multaruukku', 'Jeg kommer jord i potten.', 'jord'], ['!siemenruukku', 'Jeg sår frøene.', 'sår'], ['!taimiruukku', 'Der vokser en plante i potten.', 'plante']]][(c.no - 1) % 5];
      const S4 = c.no % 2 ? [AERT[0], AERT[1], AERT[2], AERT[4]] : [RAD[0], RAD[1], RAD[2], RAD[4]], S5 = c.no % 2 ? RAD : AERT;
      const RE = [['1:beche', 'spade', 'graver et dybt hul'], ['1:rateau', 'rive', 'gør jorden jævn'], ['1:arrosoir', 'vandkande', 'giver planterne vand'], ['1:terre', 'potte', 'er plantens lille hjem']];
      if (lv === 1) return [c.ordre('Hvad gør vi først? Skriv 1, 2 og 3.', S3, { max: 240 }), c.dessine('Tegn det, du såede. Tegn også, hvad det bliver til.', '', { min: 210, max: 340 })];
      if (lv === 2) return [c.ordre('Hvad sker først? Skriv 1, 2, 3 og 4.', S4, { max: 210 }), c.relie('Hvad bruger vi redskabet til? Træk streger.', RE.map(([a, n, t]) => [a, n, '', t]), 4, { min: 56, max: 72, lw: 260, rw: 310 })];
      return [c.ordre('Hvad sker først? Skriv 1 til 5.', S5, { cols: 5, max: 190 }), c.mots('Hvad hedder redskabet? Skriv.', RE.map(([a, n]) => [a, '', n]), 4, { cols: 2, min: 58, max: 72 }), c.ecris('Fortæl, hvordan man sår et frø.', 3, 'Først')];
    } });

  P.push({ id: 'G1-068', per: 2, title: 'Min første iagttagelsestegning: et smådyr', but: 'Tegne et lille dyr, som det er, og ikke som i en tegnefilm.',
    ins: ['Hvilken tegning ligner dyret? Sæt kryds. Sæt ring om. Tegn færdig.', 'Hvilken tegning ligner dyret? Sæt kryds. Skriv bogstaver. Tegn dyret.', 'Se dyret i lup. Tegn det med tre ord. Sæt ring om. Skriv det nye.'],
    how: 'Find en bænkebider under en sten eller en snegl i det våde græs. Læg den i et glas med hul i låget og lidt fugtig jord. Se på den i lup i ti minutter, og tegn det, I ser.',
    know: 'Bænkebideren er et krebsdyr. Den har mange korte ben og skjold som en rustning, og den lever, hvor der er fugtigt og mørkt. Sneglen har to par følehorn, og øjnene sidder på de lange.',
    safe: 'Sæt dyret tilbage samme sted efter ti minutter. Vask hænder bagefter.',
    lv: (lv, c) => {
      const sn = c.no % 2 === 1, n = sn ? 'escargot' : 'cloporte', navn = sn ? 'sneglen' : 'bænkebideren';
      const tre = (h, o) => { const L = c.melange([['1:' + n + 'A', true], ['1:' + n + 'B', false], ['1:' + n + 'C', false]]); return K.S.pick(h, L.map(([f, r], i) => ({ f: K.fig(f), text: 'tegning ' + (i + 1), right: r })), { cols: 3, ...o }); };
      const lab = sn ? { sneglehus: [292, 118], 'følehorn': [172, 62], fod: [228, 200] } : { 'følehorn': [176, 21], ben: [268, 160], skjold: [208, 108] };
      const r = sn ? [['Huset er snoet.', 'Øjnene sidder på de lange følehorn.', 'Den kryber på en flad fod.', 'Den laver et blankt spor.'], ['Den har seks ben.', 'Den har vinger.', 'Huset er blødt.', 'Den har store ører.']] : [['Den har mange ben.', 'Den har to lange følehorn.', 'Kroppen har skjold som en rustning.', 'Den er grå.'], ['Den har vinger.', 'Den har et hus på ryggen.', 'Den har fire ben.', 'Den er blød som en orm.']];
      const V = (k, a, b) => c.vf('Rigtigt eller forkert? Sæt ring om.', lv === 3 ? r[0].filter((x) => !['Huset er snoet.', 'Den kryber på en flad fod.', 'Den har to lange følehorn.', 'Kroppen har skjold som en rustning.'].includes(x)) : r[0], r[1], k, { min: a, max: b });
      if (lv === 1) return [tre(`Se på ${navn}. Hvilken tegning ligner? Sæt kryds.`, { min: 150, max: 180, figMax: 120 }), V(2, 44, 54), c.art(`Tegn ${navn} færdig. Hvad mangler?`, (px) => K.big('halvt', [320, 260], () => require('./_fr-world-1-art2.js').demi(n), px), { min: 236, max: 340, key: sn ? 'der mangler et langt følehorn og de små følehorn' : 'der mangler fire ben på hver side' })];
      const L = c.melange(Object.keys(lab)), at = Object.fromEntries(L.map((x, i) => [x, 'ABC'[i]]));
      if (lv === 2) return [tre(`Hvilken tegning ligner ${navn} bedst? Sæt kryds.`, { min: 140, max: 150, figMax: 110 }), c.grand('Skriv bogstavet ved ordet.', 'delene', [420, 250], () => require('./_fr-world-1-art2.js').legende(n, lab, at), { min: 126, max: 150 }), { ...c.lettres('', Object.entries(at).map(([t, a]) => [t, a]), { cols: 3, min: 42 }) }, c.dessine(`Se på ${navn}, og tegn den stort.`, '', { min: 164, max: 260 })];
      return [c.dessine(`Se på ${navn} i lup. Tegn den, og skriv tre ord ved tegningen.`, '', { min: 190, max: 320 }), c.liste('Kig igen. Sæt kryds, og ret din tegning.', sn ? ['Huset er snoet.', 'Der er fire følehorn.', 'Foden er flad.', 'Jeg har skrevet tre ord.'] : ['Der er skjold på ryggen.', 'Der er to lange følehorn.', 'Der er ben på begge sider.', 'Jeg har skrevet tre ord.'], { cols: 2, min: 44, max: 54 }), V(2, 42, 50), c.ecris('Hvad så du, som du ikke vidste før?', 1, 'Jeg så, at')];
    } });

  P.push({ id: 'G1-640', replaces: true, per: 2, title: 'Ungen ligner den voksne, men ikke helt', but: 'Sammenligne et dyr og dets unge: Hvad er ens, og hvad er forskelligt?',
    ins: ['Hvilken unge hører til dyret? Træk streger. Tegn et dyr og dets unge.', 'Hvilken unge hører til? Træk streger. Ens eller forskelligt? Sæt ring om.', 'Hvad hedder ungen? Skriv. Ens eller forskelligt? Sæt ring om. Skriv.'],
    how: 'Se på billeder af et dyr og dets unge. Børnene finder først tre ting, der er ens, og så tre ting, der er forskellige.',
    know: 'Rådyrets unge hedder et rålam. Det bliver født i maj eller juni og har hvide pletter, som gør det svært at se i skoven. Unge måger er brune og plettede og får først de voksnes fjer senere.',
    safe: 'Finder I et rålam i græsset, så rør det ikke. Moren er i nærheden.',
    lv: (lv, c) => {
      const R = [['farm animals/sheep', 'får', 'farm animals/lamb', 'lam'], ['farm animals/cow', 'ko', 'farm animals/calf', 'kalv'], ['su/raadyr-hun', 'rådyr', 'forest creatures/deer', 'rålam'], ['farm animals/hen', 'høne', 'farm animals/chick', 'kylling'], ['farm animals/duck', 'and', 'farm animals/duckling', 'ælling'], ['birds 2/seagull', 'måge', '!maakeunge', 'mågeunge']].map(([a, b, d, e]) => [a, b, d, '', b, e]);
      const ens = ['Mågen og dens unge har begge et næb.', 'Fåret og lammet har begge fire ben.', 'Koen og kalven har begge klove.', 'Hønen og kyllingen har begge vinger.', 'Rådyret og rålammet har begge lange ben.'], fors = ['Mågen er hvid og grå. Ungen er plettet.', 'Hønen har fjer. Kyllingen har dun.', 'Koen har et yver. Den lille kalv har ikke.', 'Rådyret har ingen pletter. Rålammet har pletter.', 'Fåret er tungt. Det lille lam er let.'];
      const nv = [['farm animals/lamb', 'Fårets unge hedder et', 'lam'], ['farm animals/calf', 'Koens unge hedder en', 'kalv'], ['forest creatures/deer', 'Rådyrets unge hedder et', 'rålam'], ['farm animals/chick', 'Hønens unge hedder en', 'kylling'], ['farm animals/duckling', 'Andens unge er en', 'ælling'], ['w:fol', 'Hestens unge hedder et', 'føl']];
      const h = 'Hvilken unge hører til dyret? Træk streger.', LB = ['ens', 'forskelligt'];
      if (lv === 1) return [c.relie(h, R, 4, { min: 74, max: 98 }), c.dessine(c.un(['Tegn et dyr og dets unge.', 'Tegn en ko og dens kalv.', 'Tegn en svane og dens unger.', 'Tegn en kat og dens killinger.', 'Tegn en hest og dens føl.']), '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie(h, R, 5, { min: 58, max: 70 }), c.vf('Er det ens eller forskelligt? Sæt ring om.', ens, fors, 4, { labels: LB, min: 42, max: 54 })];
      return [c.mots('Hvad hedder ungen? Skriv.', nv, 4, { min: 50, max: 66 }), c.vf('Er det ens eller forskelligt? Sæt ring om.', ens, fors, 3, { labels: LB, min: 42, max: 52 }), c.ecris('Vælg et dyr. Hvad er ens, og hvad er forskelligt hos ungen?', 2, 'Ungen')];
    } });

  return P;
};
