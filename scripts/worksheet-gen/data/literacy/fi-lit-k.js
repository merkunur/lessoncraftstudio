/**
 * fi-lit-k.js: words and pictures of the Finnish pages for the language of esiopetus (6-year-olds, batch fi-lit-k, Daily
 * Teaching System, 2026-12-24). A word stands for exactly one picture. Syllables (tavut) and sounds are worked out from the
 * spelling: in Finnish a letter is a sound, a double letter one long sound, ng and nk hide the äng sound (never counted here).
 * SAUMA: the seam of a compound, where a syllable ends whatever the letters say (lumi|ukko, kirja|hylly).
 */
'use strict';
const PICS = {
  // eläimet
  tiikeri: 'animals/tiger',
  kissa: 'animals/cat', koira: 'animals/dog', lehmä: 'farm animals/cow', sika: 'farm animals/pig', lammas: 'farm animals/sheep', karitsa: 'farm animals/lamb', hevonen: 'farm animals/horse', kana: 'farm animals/hen', kukko: 'farm animals/rooster', tipu: 'farm animals/chick',
  ankka: 'farm animals/duck', vuohi: 'farm animals/goat', kani: 'animals/rabbit', jänis: 'art:hare', kettu: 'animals/fox', karhu: 'forest creatures/bear', susi: 'animals/wolf', hirvi: 'animals/moose', poro: 'animals/reindeer', orava: 'camping/squirrel', siili: 'forest creatures/hedgehog', hiiri: 'forest creatures/mouse', sammakko: 'forest creatures/frog',
  kala: 'animals/fish', lokki: 'animals/seagull', pöllö: 'camping/owl', norsu: 'animals/elephant', muurahainen: 'insects and bugs/ant', leppäkerttu: 'insects and bugs/ladybug', perhonen: 'insects and bugs/butterfly', toukka: 'insects and bugs/caterpillar', hämähäkki: 'insects and bugs/spider', mehiläinen: 'insects and bugs/bee', kimalainen: 'art:humla-ovan',
  etana: 'art:snigel', kotilo: 'forest creatures/snail', kilpikonna: 'forest creatures/turtle', lintu: 'spring/bird', varis: 'birds 2/crow', harakka: 'birds 2/magpie', tikka: 'birds 2/woodpecker', joutsen: 'animals/swan', valas: 'ocean life/whale', hylje: 'ocean life/seal', hai: 'ocean life/shark', leijona: 'zoo animals/lion', apina: 'zoo animals/monkey', kirahvi: 'zoo animals/giraffe', seepra: 'zoo animals/zebra', krokotiili: 'reptiles and Amphibians/alligator',
  pingviini: 'animals/penguin', papukaija: 'birds/parrot', jääkarhu: 'winter/polar_bear', lepakko: 'animals/bat', meritähti: 'beach/starfish', rapu: 'beach/crab', mato: 'insects and bugs/worm', possu: 'farm animals/pig', heppa: 'farm animals/horse', kultakala: 'pets/goldfish', dinosaurus: 'toys/dinosaur', ilves: 'art:gaupe',
  // luonto ja sää
  aurinko: 'beach/sun', kuu: 'camping/moon', tähti: 'christmas/star', pilvi: 'spring/cloud', sade: 'spring/rain', sateenkaari: 'spring/rainbow', lumihiutale: 'winter/snowflake', lumiukko: 'winter/snowman', jää: 'winter/ice', puu: 'tree/apple', kuusi_puu: 'camping/pine_tree', kuusi: 'camping/pine_tree', koivu: 'art:bjork', lehti: 'spring/leaf', kukka: 'spring/flower', ruusu: 'flowers/rose', sieni: 'art:karljohan',
  käpy: 'camping/pinecone', tammenterho: 'miscellaneous/acorn', metsä: 'camping/forest', järvi: 'camping/lake', joki: 'camping/river', vuori: 'camping/mountain', saari: 'beach/island', ranta: 'd:strand-1', kivi: 'd:stein-1', oksa: 'd:ord-kvist', kanto: 'd:ord-kanto', pesä: 'camping/nest', simpukka: 'beach/seashell', aalto: 'beach/wave', maapallo: 'classroom/globe', lätäkkö: 'spring/puddle', lehtikasa: 'art:lovhog', muurahaiskeko: 'art:myrstack', hämähäkinverkko: 'art:edderkoppnett',
  // ruoka
  ananas: 'fruits/pineapple', suklaa: 'easter/chocolate',
  omena: 'fruits/apple', banaani: 'fruits/banana', päärynä: 'fruits/pear', appelsiini: 'fruits/orange', mansikka: 'fruits/strawberry', mustikka: 'art:blabarsris', marja: 'art:blabarsris', vadelma: 'fruits/raspberry', sitruuna: 'fruits/lemon', vesimeloni: 'fruits/watermelon', viinirypäleet: 'breakfast/grapes', luumu: 'fruits/plum', porkkana: 'vegetables/carrot', peruna: 'vegetables/potato', kurkku: 'vegetables/cucumber', tomaatti: 'vegetables/tomato', sipuli: 'vegetables/onion',
  leipä: 'At the Supermarket/bread', juusto: 'At the Supermarket/cheese', muna: 'bakery/egg', maito: 'art:mjolkpaket-ensam', voi: 'At the Supermarket/butter', puuro: 'breakfast/porridge', lettu: 'd:pannekake-1', kakku: 'bakery/cake', keksi: 'bakery/cookie', jäätelö: 'desserts and sweets/ice_cream', hunaja: 'breakfast/honey', mehu: 'breakfast/juice', vohveli: 'bakery/waffle', kaakao: 'winter/cocoa', makkara: 'At the Supermarket/sausage', suola: 'At the Supermarket/salt', hillo: 'At the Supermarket/jam', piparkakku: 'christmas/gingerbread',
  // koti
  höyhen: 'easter/feather', pesuallas: 'around the house/sink',
  talo: 'miscellaneous/house', mökki: 'winter/cabin', ovi: 'around the house/door', ikkuna: 'around the house/window', pöytä: 'around the house/table', tuoli: 'around the house/chair', sänky: 'around the house/bed', matto: 'around the house/rug', lamppu: 'around the house/lamp', peili: 'around the house/mirror', kello: 'around the house/clock', avain: 'around the house/key', lukko: 'around the house/lock', portaat: 'around the house/stairs', kaappi: 'around the house/closet', jääkaappi: 'around the house/fridge', hana: 'around the house/faucet',
  pannu: 'kitchen tools/pan', kattila: 'kitchen tools/pot', kannu: 'kitchen tools/pitcher', muki: 'kitchen tools/mug', kulho: 'kitchen tools/bowl', lautanen: 'around the house/plate', lusikka: 'kitchen tools/spoon', haarukka: 'kitchen tools/fork', veitsi: 'kitchen tools/knife', lasi: 'kitchen tools/glass', pullo: 'kitchen tools/bottle', teekannu: 'kitchen tools/teapot', pesusieni: 'kitchen tools/sponge', tyyny: 'around the house/pillow', luuta: 'around the house/broom', harava: 'around the house/rake', lapio: 'beach/shovel', ämpäri: 'beach/bucket', kampa: 'around the house/comb', hammasharja: 'around the house/toothbrush',
  sakset: 'around the house/scissors', sateenvarjo: 'spring/umbrella', puhelin: 'art:alypuhelin', televisio: 'art:platt-tv', imuri: 'art:dammsugare', vasara: 'around the house/hammer', saha: 'tools/handsaw', naula: 'tools/nail', tikkaat: 'tools/ladder', tiili: 'art:ziegel', taskulamppu: 'camping/flashlight', kynttilä: 'christmas/candle', lyhty: 'camping/lantern', kori: 'bakery/basket', laatikko: 'post office/package', lahja: 'christmas/present', kirjahylly: 'around the house/bookshelf', hylly: 'furniture/shelf', maljakko: 'around the house/vase', portti: 'around the house/gate', roskakori: 'around the house/trash_can', herätyskello: 'around the house/alarm_clock', sauna: 'art:sauna', linnunpönttö: 'spring/birdhouse',
  // vaatteet ja vartalo
  pipo: 'accessories/beanie', huivi: 'accessories/scarf', lapaset: 'winter/mittens', lapanen: 'accessories/mitten', sukka: 'accessories/sock', kenkä: 'clothing/shoe', kengät: 'clothing/shoe', tossu: 'd:ord-tossu', saappaat: 'spring/rain_boots', hattu: 'accessories/hat', takki: 'clothing/jacket', sadetakki: 'art:regnjacka', housut: 'clothing/pants', paita: 'clothing/shirt', mekko: 'clothing/dress', reppu: 'camping/backpack', kruunu: 'accessories/crown', aurinkolasit: 'accessories/sunglasses', aurinkohattu: 'accessories/sun_hat', heijastin: 'art:refleks', pyöräilykypärä: 'art:casque-velo', sormus: 'accessories/ring', nappi: 'd:ord-nappi',
  korva: 'body parts/ear', silmä: 'body parts/eye', nenä: 'body parts/nose', suu: 'body parts/mouth', käsi: 'body parts/hand', jalka: 'body parts/foot', sormi: 'body parts/finger', hammas: 'body parts/tooth', kieli: 'body parts/tongue', varpaat: 'd:taer-1', pää: 'body parts/head', polvi: 'body parts/knee',
  // kulkeminen
  bussinkuljettaja: 'd:ord-kuski', lastenhoitaja: 'd:ord-hoitaja', istuinalusta: 'd:ord-istuinalusta', pelastusliivit: 'summer/life_jacket',
  auto: 'toys/car', bussi: 'vehicles/bus', juna: 'vehicles/train', pyörä: 'toys/bicycle', polkupyörä: 'toys/bicycle', vene: 'vehicles/boat', laiva: 'vehicles/ship', lentokone: 'vehicles/airplane', raketti: 'space/rocket', traktori: 'vehicles/tractor', paloauto: 'art:brannbil', ambulanssi: 'art:ambulans-norden', lautta: 'art:skargardsfarja', purjevene: 'vehicles/sailboat', helikopteri: 'vehicles/helicopter', autotalli: 'around the house/garage', kelkka: 'd:kjelke-1', sukset: 'activities/skiing',
  // leikki ja tarvikkeet
  pallo: 'toys/ball', nukke: 'toys/doll', nalle: 'toys/teddy_bear', palikat: 'toys/blocks', leija: 'toys/kite', robotti: 'toys/robot', noppa: 'toys/dice', palapeli: 'activities/puzzle', keinu: 'toys/swing', liukumäki: 'toys/slide', hiekkalaatikko: 'toys/sandbox', hyppynaru: 'd:hoppetau-1', ilmapallo: 'toys/balloon', rumpu: 'music/drum', kitara: 'music/guitar', huilu: 'music/flute', piano: 'music/piano', trumpetti: 'music/trumpet', jalkapallo: 'd:ding-voetbal', rantapallo: 'beach/beach_ball', hiekkalinna: 'beach/sandcastle', verkko: 'beach/net',
  kirja: 'classroom/book', kynä: 'around the house/pencil', lyijykynä: 'around the house/pencil', pensseli: 'around the house/brush', liitu: 'classroom/crayon', liima: 'classroom/glue', paperi: 'classroom/paper', eväsrasia: 'classroom/lunchbox', kartta: 'camping/map', kiikari: 'camping/binoculars', teltta: 'camping/tent', nuotio: 'camping/campfire', köysi: 'camping/rope', makuupussi: 'camping/sleeping_bag', airo: 'camping/oar', juomapullo: 'art:trinkflasche', kirje: 'post office/letter', postilaatikko: 'post office/mailbox', postimerkki: 'post office/stamp', laastari: 'art:pflaster', kuumemittari: 'hospital/thermometer', lippu: 'art:suomen-lippu', onki: 'camping/fishing_rod', vapa: 'camping/fishing_rod', uimari: 'activities/swimming', vauva: 'toys/baby', uuni: 'around the house/oven', ruukku: 'd:ord-ruukku', soutuvene: 'sachunterricht/soutuvene',
  // väki
  opettaja: 'occupations/teacher', kirjastonhoitaja: 'occupations/librarian', kokki: 'occupations/chef', leipuri: 'occupations/baker', lääkäri: 'hospital/doctor', terveydenhoitaja: 'art:skolskoterska', palomies: 'art:brandman-norden', poliisi: 'd:ord-poliisi', maanviljelijä: 'occupations/farmer', eläinlääkäri: 'occupations/veterinarian', postinkantaja: 'art:brevbarare-norden', kiinteistönhoitaja: 'art:vaktmastare', vaari: 'd:mens-papi', ukki: 'd:mens-papi', mummo: 'd:mens-mamie', tonttu: 'christmas/elf', peikko: 'art:ogre', noita: 'art:sorciere', prinsessa: 'd:kind-princesse',
  // paikat
  kirjasto: 'art:buecherei', linna: 'art:burg', silta: 'art:holzbruecke', kirkko: 'art:kirche',
  // tunteet
  iloinen: 'emotions/happy', surullinen: 'emotions/sad', vihainen: 'emotions/angry', peloissaan: 'emotions/scared', väsynyt: 'emotions/tired', yllättynyt: 'emotions/surprised',
};
/** a word without a picture never stops the module from loading: its path has no file, so only the page that needs it fails when it is built */
const P = (w) => (PICS[w] || 'no picture for/' + w).replace(/^art:/, 'sachunterricht/');
/** "kissa" -> ['kissa', path]; "x=map/fil" gives the path itself; an underscore is a space, two in a path as well */
const p = (t) => { const i = t.indexOf('='); return i > 0 ? [t.slice(0, i).replace(/_/g, ' '), t.slice(i + 1).replace(/^art:/, 'sachunterricht/').replace(/__/g, ' ')] : [t.replace(/_/g, ' '), P(t)]; };
const ps = (s) => (Array.isArray(s) ? s : s.split(/\s+/).filter(Boolean)).map((x) => (Array.isArray(x) ? x : p(x)));
/** one right picture among wrong ones: v('Kuka sanoo muu?', 'lehmä', 'hevonen lammas') */
const v = (say, r, x, more = {}) => ({ say, r: Array.isArray(r) ? r : p(r), x: ps(x), ...more });

/* ---------------------------------------------------------------- tavut ja äänteet */
const VOK = /[aeiouyäöå]/i;
const DIFT = new Set('ai ei oi ui yi äi öi au eu iu ou ey iy äy öy ie uo yö'.split(' '));
/** the seam of a compound, and the boundary the spelling hides */
const SAUMA = Object.fromEntries(('lumi|ukko jalka|pallo sade|takki kirja|hylly auto|talli lumi|hiutale jää|karhu jää|kaappi meri|tähti leppä|kerttu taskulamppu:tasku|lamppu herätys|kello hiekka|linna hiekka|laatikko aurinko|lasit aurinko|hattu ' +
  'sateen|varjo sateen|kaari vesi|meloni polku|pyörä palo|auto ilma|pallo linnun|pönttö eväs|rasia hammas|harja kilpi|konna liuku|mäki maa|pallo papukaija:papu|kaija pesu|sieni kulta|kala tee|kannu juoma|pullo muurahais|keko hämähäkin|verkko lento|kone purje|vene silmä|lasit palo|mies talon|mies meri|rosvo juna|rata perhos|toukka').split(' ').map((s) => (s.includes(':') ? s.split(':') : [s.replace('|', ''), s])));
const part = (w) => {
  const out = []; let cur = ''; const s = w.toLowerCase();
  for (let i = 0; i < s.length; i++) {
    const c = s[i], prev = s[i - 1] || '';
    if (VOK.test(c)) {
      if (VOK.test(prev) && cur) { const two = prev + c, vs = (cur.match(/[aeiouyäöå]+$/i) || [''])[0]; const ok = vs.length === 1 && (prev === c || (DIFT.has(two) && (out.length === 0 || !/^(ie|uo|yö)$/.test(two)))); if (!ok) { out.push(cur); cur = ''; } }
      cur += c;
    } else if (VOK.test(s[i + 1] || '') && VOK.test(cur)) { out.push(cur); cur = c; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
};
/** 'lumiukko' -> ['lu','mi','uk','ko']; a sentence or a phrase: word by word */
const TAVUT = (w) => String(w).replace(/[.!?,”:…]/g, '').split(/[\s-]+/).filter(Boolean).flatMap((x) => (SAUMA[x.toLowerCase()] || x).split('|').flatMap(part));
const STAV = (w) => TAVUT(w).length;
/** the sounds: a double letter is one long sound; ng, nk are refused (a sound the letters do not show) */
const LYD = (w) => { if (/n[gk]/.test(w)) throw new Error('fi-lit-k: äng-äänne in ' + w); return w.toLowerCase().match(/(.)\1|./g); };
/** short sounds only: every letter one sound of its own */
const LYHYT = (w) => LYD(w).every((q) => q.length === 1);
module.exports = { PICS, P, p, ps, v, TAVUT, STAV, LYD, LYHYT, VOK: /^[aeiouyäöå]+$/, SAUMA };
