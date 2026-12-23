/** Kontrollkort svenska för hela förskoleklassåret (2026-12-22): språklekar, sagor, samtal, medier och böcker. Läraren läser allt
 *  högt, också ljuden och ljuden i orden; barnet ringar in en bild, bocken eller krysset. Inga ord att läsa på korten.
 *  Motor och former: _sv-noso-check-kit.js. */
'use strict';
const { batch, Y, P, KIT } = require('./_sv-noso-check-kit.js');
const LK = () => require('./_sv-lit-k-art.js');                   // (laddas när en sida byggs)
const WA = () => require('./_sv-world-k-art.js');
/** en text som läraren läser, över frågan */
const T = (s, it) => Object.assign(it, { s });
const art = (fn, w) => ({ w: `(${w})`, html: (px) => fn(px) });
const ST = (id, w) => art((px) => LK().step(id, px), w), SG = (id, w) => art((px) => LK().sign(id, px), w);
const scene = (fn, w) => Object.assign(art(fn, w), { scene: 1 });
const TALE = (id, w) => scene((px) => LK().talePanel(id, px, Math.round(px * 0.75)), w), MV = (id, w) => scene((px) => LK().move(id, px, Math.round(px * 0.9), 1), w);
const SC = (id, w) => scene((px) => WA().scene(id, px, Math.round(px * 0.75), 1), w), O = (id, w) => art((px) => WA().obj(id, px), w);
const FAIR = (k, ok, w) => scene((px) => LK().fair(k, ok, px, Math.round(px * 0.75), 1), w);
const KAKA = art((px) => LK().pancake(px), 'pannkakan'), ROVA = art((px) => LK().turnip(px), 'rovan'), GUMMA = art((px) => LK().gumma(px), 'gumman'), GUBBE = art((px) => LK().gubbe(px), 'gubben');
const HOPP = MV('hoppa', 'hoppar'), KLAPP = MV('klappa', 'klappar'), STAMP = MV('stampa', 'stampar');
/** hörlurar: en ljudbok */
const LJUD = art((px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><path d="M18 62 V50 A32 32 0 0 1 82 50 V62" fill="none" stroke="#3A3530" stroke-width="7"/><rect x="8" y="54" width="20" height="32" rx="9" fill="#2A9D8F" stroke="#3A3530" stroke-width="2.4"/><rect x="72" y="54" width="20" height="32" rx="9" fill="#2A9D8F" stroke="#3A3530" stroke-width="2.4"/></svg>`, 'ljudbok');
const BOK = 'classroom/book=(bok)', FILM = { w: '(film)', html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><rect x="3" y="16" width="94" height="58" rx="4" fill="#2F2A26" stroke="#3A3530" stroke-width="2"/><rect x="8" y="21" width="84" height="48" fill="#BFE3F6"/><path d="M8 58 Q30 44 52 56 T92 52 V69 H8 Z" fill="#7DBE6F"/><circle cx="78" cy="32" r="6" fill="#F6C945"/><path d="M30 60 V48 M30 60 L25 67 M30 60 L35 67 M22 50 L38 50" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="42" r="6" fill="#F6CFA8" stroke="#3A3530" stroke-width="1.6"/><path d="M50 74 V84 M32 86 H68" stroke="#3A3530" stroke-width="5" stroke-linecap="round"/></svg>` };
/** en banan: skalas, äts, skalet slängs */
const BANAN = (k) => ({ w: `(${{ skala: 'skala bananen', ata: 'äta bananen', slang: 'slänga skalet' }[k]})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#3A3530" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${{
  skala: '<path d="M38 50 Q36 22 48 8 Q60 10 62 22 Q62 40 62 52 Z" fill="#FFF6D6"/><path d="M38 50 Q20 44 12 62 Q26 60 36 66 Q40 86 56 95 L64 90 Q66 74 64 64 Q78 58 90 68 Q88 48 62 50 Q50 58 38 50 Z" fill="#F6C945"/><path d="M50 56 Q50 76 58 90" fill="none"/>',
  ata: '<circle cx="34" cy="46" r="30" fill="#F6CFA8"/><path d="M6 40 Q8 12 36 14 Q60 16 62 36 Q48 30 36 30 Q18 32 6 40 Z" fill="#8A5A34"/><circle cx="26" cy="44" r="3" fill="#3A3530"/><circle cx="44" cy="43" r="3" fill="#3A3530"/><ellipse cx="42" cy="60" rx="9" ry="7" fill="#8E2A2A"/><path d="M44 57 Q60 50 72 58 L70 70 Q56 66 45 65 Z" fill="#FFF6D6"/><path d="M70 56 Q84 60 92 76 L86 82 Q74 76 66 71 Q72 64 70 56 Z" fill="#F6C945"/>',
  slang: '<path d="M24 46 H76 L70 95 H30 Z" fill="#A97C50"/><path d="M18 38 H82 V47 H18 Z" fill="#C79A6B"/><path d="M50 30 Q34 14 26 26 Q38 26 44 34 Q46 38 54 38 Q60 30 72 32 Q66 16 54 28 L52 6 L46 8 Z" fill="#F6C945"/>' }[k]}</g></svg>` });
/** en bok med en bild på framsidan */
const COVER = (p, c, w) => scene((px) => `<div style="position:relative;width:${px}px;height:${px}px"><svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><rect x="13" y="4" width="74" height="92" rx="4" fill="${c}" stroke="#3A3530" stroke-width="2.6"/><path d="M23 4 V96" stroke="#3A3530" stroke-width="2"/><rect x="30" y="22" width="50" height="52" rx="4" fill="#FFFDF8"/></svg><div style="position:absolute;left:32%;top:24%;line-height:0">${KIT.picImg(p, Math.round(px * 0.46))}</div></div>`, w);
const C = { rymd: COVER('space/rocket', '#7FA8DB', 'boken med raketen'), dino: COVER('dinosaurs/triceratops', '#A8CF8E', 'boken med dinosaurien'), hav: COVER('ocean life/whale', '#7CC7CF', 'boken med valen'), baka: COVER('desserts and sweets/cake', '#F2B8A0', 'boken med tårtan'), kryp: COVER('insects and bugs/ladybug', '#D8C46A', 'boken med nyckelpigan'), blom: COVER('flowers/tulip', '#C9A7D8', 'boken med tulpanen'), musik: COVER('music/guitar', '#E8A25C', 'boken med gitarren'), hast: COVER('farm animals/horse', '#9FBFA0', 'boken med hästen'), bil: COVER('vehicles/race_car', '#D98C8C', 'boken med bilen'), boll: COVER('toys/ball', '#8FB8C9', 'boken med bollen') };
/** ljud i ord: bilden visas, läraren säger ordet */
const M = (ord, var_, yn, p) => Y(`Hör du mmm ${var_} i ordet ${ord}?`, yn, p);

/** ritade scener är bredare än föremål: två val 118 px breda, tre val 88 px */
const roomy = (defs) => { for (const d of Object.values(defs)) for (const it of d.items) if (it.pics) for (const p of it.pics) if (p.scene) p.wide = it.pics.length === 2 ? 118 : 88; return defs; };
/** så många rutor som ord (rutor, inga siffror: en siffra som svar läses som en räkneuppgift) */
const siffra = (n) => ({ w: `(${['', 'en ruta', 'två rutor', 'tre rutor', 'fyra rutor'][n]})`, wide: 74, html: () => `<svg width="74" height="28" viewBox="0 0 74 28" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<rect x="${37 - n * 9 + i * 18 + 1}" y="6" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#3A3530" stroke-width="2.4"/>`).join('')}</svg>` });
/** en lapp med skrivna ord, tydligt mellanrum mellan orden (en bild: orden på lappen är ingen text i frågan) */
const lapp = (ord) => {
  const cw = 13.4, gap = 18, w = Math.round(ord.join('').length * cw + (ord.length - 1) * gap + 28); let x = 14;
  const t = ord.map((o) => { const at = x + (o.length * cw) / 2; x += o.length * cw + gap; return `<text x="${at}" y="27" text-anchor="middle" textLength="${(o.length * cw - 2).toFixed(0)}" font-family="Verdana,Arial,sans-serif" font-weight="700" font-size="19" fill="#3A3530">${o}</text>`; }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40" viewBox="0 0 ${w} 40"><rect x="1.5" y="1.5" width="${w - 3}" height="37" rx="7" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="2.4"/>${t}</svg>`;
  return { w: `(${ord.join(' ')})`, wide: w, top: true, html: () => `<img alt="" width="${w}" height="40" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg).replace(/'/g, '%27')}">` };
};
/** en boksida med tre rader och en prick */
const sida = (x, y, w) => ({ w: `(${w})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="6" width="84" height="88" rx="4" fill="#FFFFFF" stroke="#3A3530" stroke-width="3"/>${[24, 51, 78].map((h) => `<path d="M20 ${h} H80" stroke="#8A8F94" stroke-width="5" stroke-dasharray="14 7"/>`).join('')}<circle cx="${x}" cy="${y}" r="8" fill="#E53935" stroke="#3A3530" stroke-width="2"/></svg>` });

module.exports = batch('units-k-sprak', 'f', roomy({
  /* ------------------------------------------------ Lyssnalekar */
  'K-903': { items: [
    T('”Voff, voff!”', P('Vem låter så?', ['pets/dog=(hund)', 'farm animals/cow=(ko)', 'farm animals/duck=(anka)'])),
    T('”Mjau!”', P('Vem låter så?', ['pets/cat=(katt)', 'farm animals/pig=(gris)', 'farm animals/horse=(häst)'])),
    T('”Bä, bä!”', P('Vem låter så?', ['farm animals/sheep=(får)', 'pets/dog=(hund)', 'farm animals/rooster=(tupp)'])),
    T('”Mu!”', P('Vem låter så?', ['farm animals/cow=(ko)', 'farm animals/sheep=(får)', 'pets/cat=(katt)'])),
    T('”Nöff, nöff!”', P('Vem låter så?', ['farm animals/pig=(gris)', 'farm animals/duck=(anka)', 'farm animals/cow=(ko)'])),
    T('”Tick, tack, tick, tack.”', P('Vad låter så?', ['around the house/clock=(klocka)', 'around the house/lamp=(lampa)', 'around the house/chair=(stol)'])),
    T('”Bom, bom, bom!”', P('Vad låter så?', ['music/drum=(trumma)', 'music/flute=(flöjt)', 'music/violin=(fiol)'])),
    T('”Bzzzz.”', P('Vem låter så?', ['insects and bugs/bee=(bi)', 'insects and bugs/snail=(snigel)', 'insects and bugs/worm=(mask)'])),
    T('”Kvack, kvack!”', P('Vem låter så?', ['farm animals/duck=(anka)', 'farm animals/horse=(häst)', 'farm animals/pig=(gris)'])),
    T('”Klipp, klipp, klipp.”', P('Vad låter så?', ['classroom/scissors=(sax)', 'classroom/glue=(lim)', 'classroom/ruler=(linjal)'])),
  ] },
  'K-934': { items: [
    T('Klappa, stampa och hoppa.', P('Vad gör du först?', [KLAPP, STAMP, HOPP])),
    T('Hoppa, klappa och stampa.', P('Vad gör du sist?', [STAMP, HOPP, KLAPP])),
    T('Stampa, klappa och hoppa.', P('Vad gör du i mitten?', [KLAPP, STAMP, HOPP])),
    T('Stampa, hoppa och klappa.', P('Vad gör du sist?', [KLAPP, STAMP, HOPP])),
    T('Hämta boken, saxen och limmet.', P('Vad hämtar du först?', ['classroom/book=(bok)', 'classroom/scissors=(sax)', 'classroom/glue=(lim)'])),
    T('Hämta boken, saxen och limmet.', P('Vad hämtar du sist?', ['classroom/glue=(lim)', 'classroom/book=(bok)', 'classroom/scissors=(sax)'])),
    T('Ta på dig strumpan, skon och mössan.', P('Vad tar du på dig sist?', ['clothing/beanie=(mössa)', 'accessories/sock=(strumpa)', 'clothing/shoe=(sko)'])),
    T('Ta på dig strumpan, skon och mössan.', P('Vad tar du på dig först?', ['accessories/sock=(strumpa)', 'clothing/shoe=(sko)', 'clothing/beanie=(mössa)'])),
    T('Lägg ner bollen, nallen och bilen.', P('Vad lägger du ner efter bollen?', ['toys/teddy_bear=(nalle)', 'toys/race_car=(bil)', 'toys/ball=(boll)'])),
    T('Lägg ner bollen, nallen och bilen.', P('Vad lägger du ner sist?', ['toys/race_car=(bil)', 'toys/teddy_bear=(nalle)', 'toys/ball=(boll)'])),
  ] },
  'K-910': { items: [
    T('Här springer en liten mus. Den bor i ett litet …', P('Vad rimmar?', ['miscellaneous/house=(hus)', 'vehicles/car=(bil)', 'pets/fish=(fisk)'])),
    T('Varmt på kinden lyser sol. Jag sitter på min lilla …', P('Vad rimmar?', ['around the house/chair=(stol)', 'around the house/bed=(säng)', 'classroom/book=(bok)'])),
    T('Titta, här är bondens ko! Hon har tappat en …', P('Vad rimmar?', ['clothing/shoe=(sko)', 'clothing/beanie=(mössa)', 'accessories/sock=(strumpa)'])),
    T('Inne i skogen går en björn. Högt där uppe ser han en …', P('Vad rimmar?', ['Things That Fly/eagle=(örn)', 'forest creatures/squirrel=(ekorre)', O('sol', 'sol')])),
    T('Här på ängen går en häst. Han har fått en randig …', P('Vad rimmar?', ['clothing/vest=(väst)', 'clothing/shoe=(sko)', 'clothing/beanie=(mössa)'])),
    T('Farfar åker med ett tåg. I sin väska har han en …', P('Vad rimmar?', ['tools/handsaw=(såg)', 'tools/hammer=(hammare)', 'classroom/book=(bok)'])),
    T('Över gården går en gås. Inne på dörren sitter ett …', P('Vad rimmar?', ['around the house/lock=(lås)', 'around the house/lamp=(lampa)', 'around the house/key=(nyckel)'])),
    Y('Hand rimmar på tand.', true, 'body parts/hand'),
    Y('Katt rimmar på hund.', false, 'pets/cat'),
    Y('Sol rimmar på boll.', false, O('sol', 'sol')),
    Y('Mus rimmar på hus.', true, 'pets/mouse'),
  ] },
  /* ------------------------------------------------ Sagor och dockteater */
  'K-940': { items: [
    T('Det är kväll. Ali tar på sig pyjamas och borstar tänderna.', P('Vart ska han gå nu?', ['around the house/bed=(sängen)', 'toys/sandbox=(sandlådan)', 'vehicles/bus=(bussen)'])),
    T('Lea tar på sig hjälmen och pumpar däcken.', P('Vad ska hon åka på?', ['vehicles/bicycle=(cykel)', 'vehicles/airplane=(flygplan)', 'vehicles/sailboat=(båt)'])),
    T('Pappa vispar grädde och sätter sex ljus överst.', P('Vad har han gjort i ordning?', ['bakery/cake=(tårta)', 'breakfast/porridge=(gröt)', 'vegetables/potato=(potatis)'])),
    T('Himlen är svart. Det dundrar och blixtrar.', P('Vad är det för väder?', ['weather/thunderstorm=(åska)', 'weather/rainbow=(regnbåge)', 'weather/sunny=(sol)'])),
    T('Sam hör ett ”mjau” utanför dörren.', P('Vem vill komma in?', ['pets/cat=(katt)', 'pets/dog=(hund)', 'farm animals/rooster=(tupp)'])),
    T('Mormor har garn och stickor. Nu passar det precis på Idas hand.', P('Vad har mormor stickat?', ['clothing/mitten=(vante)', 'accessories/scarf=(halsduk)', 'accessories/sock=(strumpa)'])),
    T('Under granen ligger en avgnagd kotte. Uppe på grenen sitter någon med yvig svans.', P('Vem har ätit?', ['forest creatures/squirrel=(ekorre)', 'forest creatures/hedgehog=(igelkott)', 'insects and bugs/snail=(snigel)'])),
    T('Tova har stoppat en lök i en kruka med jord. Hon vattnar varje vecka.', P('Vad väntar hon på?', ['flowers/tulip=(blomma)', 'weather/snowflake=(snöflinga)', 'toys/kite=(drake)'])),
    T('Elias letar överallt. Han har en strumpa på den ena foten och en sko på den andra.', P('Vad letar han efter?', ['clothing/shoe=(sko)', 'clothing/beanie=(mössa)', 'classroom/book=(bok)'])),
    T('Mamma kommer in i hallen. Hon skakar av något, och det droppar på golvet.', P('Vad har hon haft med sig?', ['accessories/umbrella=(paraply)', 'accessories/sunglasses=(solglasögon)', 'toys/kite=(drake)'])),
  ] },
  'K-941': { items: [
    P('Vad händer först i sagan om pannkakan?', [TALE('gradda', 'gumman gräddar pannkakan'), TALE('tupp', 'pannkakan möter tuppen'), TALE('slut', 'grisen är mätt')]),
    P('Vad händer sist i sagan om pannkakan?', [TALE('slut', 'grisen är mätt'), TALE('rymmer', 'pannkakan rymmer'), TALE('anka', 'pannkakan möter ankan')]),
    P('Vad händer sedan, när pannkakan har hoppat ur stekpannan?', [TALE('rymmer', 'pannkakan rullar ut genom dörren'), TALE('gradda', 'gumman gräddar pannkakan'), TALE('slut', 'grisen är mätt')]),
    P('Tänk på sagan om pannkakan. Vilken bild visar slutet?', [TALE('slut', 'grisen är mätt'), TALE('gradda', 'gumman gräddar pannkakan')]),
    P('Tänk på sagan om pannkakan. Vilken bild visar början?', [TALE('gradda', 'gumman gräddar pannkakan'), TALE('back', 'pannkakan på grisens nos')]),
    Y('Pannkakan rullar bort från gumman.', true),
    Y('Pannkakan stannar när tuppen ropar.', false),
    Y('Pannkakan möter tuppen innan den möter grisen.', true),
    Y('Sagan om pannkakan slutar med att gumman äter upp den.', false),
    Y('Grisen äter upp pannkakan.', true),
  ] },
  'K-943': { items: [
    P('Vad sitter fast i jorden i sagan?', [ROVA, KAKA]),
    P('Vem rullar i väg i sagan?', [KAKA, ROVA]),
    P('Vad drar de i allihop tillsammans?', [ROVA, KAKA]),
    P('Vad blir uppätet av en gris?', [KAKA, ROVA]),
    P('Vad ligger först i stekpannan?', [KAKA, ROVA]),
    Y('Båda sagorna handlar om något man kan äta.', true),
    Y('I sagan om rovan hjälps alla åt.', true, ROVA),
    Y('Rovan rullar ut genom dörren.', false, ROVA),
    Y('I båda sagorna finns det en gris.', false),
    Y('Pannkakan är så stor att ingen kan dra upp den.', false, KAKA),
  ] },
  'K-928': { items: [
    T('Jag har fyra ben, men jag kan inte gå. Du kan sitta på mig.', P('Vad är jag?', ['around the house/chair=(stol)', 'farm animals/horse=(häst)', 'toys/ball=(boll)'])),
    T('Jag är randig och har vingar. Jag gör honung.', P('Vem är jag?', ['insects and bugs/bee=(bi)', 'zoo animals/zebra=(zebra)', 'insects and bugs/ladybug=(nyckelpiga)'])),
    T('Jag är gul och böjd. Du skalar mig innan du äter mig.', P('Vad är jag?', ['fruits/banana=(banan)', 'fruits/lemon=(citron)', 'vegetables/carrot=(morot)'])),
    T('Jag har många sidor och kan berätta en saga.', P('Vad är jag?', ['classroom/book=(bok)', 'classroom/scissors=(sax)', 'classroom/chair=(stol)'])),
    T('Jag säger tick, tack. Jag har två visare.', P('Vad är jag?', ['around the house/clock=(klocka)', 'around the house/mirror=(spegel)', 'around the house/lamp=(lampa)'])),
    T('Jag kryper sakta och bär mitt hus på ryggen.', P('Vem är jag?', ['insects and bugs/snail=(snigel)', 'insects and bugs/ant=(myra)', 'pets/rabbit=(kanin)'])),
    T('Jag är vit och kall. Jag har en morot till näsa.', P('Vem är jag?', ['winter/snowman=(snögubbe)', 'winter/polar_bear=(isbjörn)', 'farm animals/rooster=(tupp)'])),
    T('Jag har två hjul och en ringklocka. Du trampar mig.', P('Vad är jag?', ['vehicles/bicycle=(cykel)', 'vehicles/bus=(buss)', 'vehicles/sailboat=(båt)'])),
    T('Jag har taggar och rullar ihop mig till en boll.', P('Vem är jag?', ['forest creatures/hedgehog=(igelkott)', 'forest creatures/fox=(räv)', 'forest creatures/squirrel=(ekorre)'])),
    T('Jag har en lång snabel och stora öron.', P('Vem är jag?', ['zoo animals/elephant=(elefant)', 'zoo animals/giraffe=(giraff)', 'pets/mouse=(mus)'])),
  ] },
  'K-944': { items: [
    T('Tänk på sagan om pannkakan. ”Kuckeliku! Stanna, så jag får smaka!”', P('Vem säger så?', ['farm animals/rooster=(tuppen)', 'farm animals/pig=(grisen)', KAKA])),
    T('Tänk på sagan om pannkakan. ”Nöff, nöff! Sätt dig på min nos.”', P('Vem säger så?', ['farm animals/pig=(grisen)', 'farm animals/duck=(ankan)', 'farm animals/rooster=(tuppen)'])),
    T('Tänk på sagan om pannkakan. ”Jag rullar, jag rullar!”', P('Vem säger så?', [KAKA, 'farm animals/duck=(ankan)', 'farm animals/pig=(grisen)'])),
    T('Tänk på sagan om pannkakan. ”Kvack, kvack! Kom till dammen!”', P('Vem säger så?', ['farm animals/duck=(ankan)', 'farm animals/rooster=(tuppen)', KAKA])),
    T('”Mjau! Jag drar i hunden, och sedan drar vi alla.”', P('Vem säger så i sagan om rovan?', ['pets/cat=(katten)', 'pets/dog=(hunden)', 'pets/mouse=(musen)'])),
    T('”Pip! Jag är minst, men jag hjälper också till.”', P('Vem säger så i sagan om rovan?', ['pets/mouse=(musen)', 'pets/cat=(katten)', 'pets/dog=(hunden)'])),
    T('”Voff! Jag vill också dra i rovan.”', P('Vem säger så i sagan om rovan?', ['pets/dog=(hunden)', 'pets/mouse=(musen)', 'pets/cat=(katten)'])),
    T('”Brum! Vem har ätit av min gröt?”', P('Vem säger så i sagan om Guldlock?', ['forest creatures/bear=(björnen)', 'pets/mouse=(musen)', 'farm animals/duck=(ankan)'])),
    Y('Grisen får ha en annan röst än tuppen i dockteatern.', true),
    Y('I en dockteater ska dockorna prata samtidigt.', false),
  ] },
  /* ------------------------------------------------ Långa och korta ord, ljud i ord */
  'K-904': { items: [
    P('Säg orden: boll, apelsin, hus. Vilket ord är längst?', ['fruits/orange=(apelsin)', 'toys/ball=(boll)', 'miscellaneous/house=(hus)']),
    P('Säg orden: björn, fjäril, häst. Vilket ord är längst?', ['insects and bugs/butterfly=(fjäril)', 'forest creatures/bear=(björn)', 'farm animals/horse=(häst)']),
    P('Säg orden: val, nyckelpiga, buss. Vilket ord är längst?', ['insects and bugs/ladybug=(nyckelpiga)', 'ocean life/whale=(val)', 'vehicles/bus=(buss)']),
    P('Säg orden: tåg, bil, helikopter. Vilket ord är längst?', ['vehicles/helicopter=(helikopter)', 'vehicles/train=(tåg)', 'vehicles/car=(bil)']),
    P('Säg orden: ost, pannkaka, ägg. Vilket ord är längst?', ['breakfast/pancake=(pannkaka)', 'breakfast/cheese=(ost)', 'breakfast/boiled_egg=(ägg)']),
    P('Säg orden: ko, jordgubbe, häst. Vilket ord är längst?', ['fruits/strawberry=(jordgubbe)', 'farm animals/cow=(ko)', 'farm animals/horse=(häst)']),
    P('Säg orden: tomat, sol, banan. Vilket ord är kortast?', [O('sol', 'sol'), 'vegetables/tomato=(tomat)', 'fruits/banana=(banan)']),
    P('Säg orden: tandborste, buss, spindel. Vilket ord är kortast?', ['vehicles/bus=(buss)', 'around the house/toothbrush=(tandborste)', 'insects and bugs/spider=(spindel)']),
    Y('Ordet nyckelpiga är längre än ordet bi.', true, 'insects and bugs/ladybug'),
    Y('Ordet tåg är längre än ordet cykel.', false, 'vehicles/train'),
    Y('Ordet mus är längre än ordet jordgubbe.', false, 'pets/mouse'),
    Y('Ordet kanin har två delar: ka – nin.', true, 'pets/rabbit'),
  ] },
  'K-915': { items: [
    T('regn … båge', P('Vad blir det?', ['weather/rainbow=(regnbåge)', 'weather/raindrop=(regndroppe)', 'accessories/umbrella=(paraply)'])),
    T('brand … bil', P('Vad blir det?', ['vehicles/fire_truck=(brandbil)', 'vehicles/police_car=(polisbil)', 'vehicles/car=(bil)'])),
    T('segel … båt', P('Vad blir det?', ['vehicles/sailboat=(segelbåt)', 'vehicles/canoe=(kanot)', 'vehicles/submarine=(ubåt)'])),
    T('sol … glasögon', P('Vad blir det?', ['accessories/sunglasses=(solglasögon)', O('sol', 'sol'), 'accessories/sun_hat=(solhatt)'])),
    T('jord … gubbe', P('Vad blir det?', ['fruits/strawberry=(jordgubbe)', 'winter/snowman=(snögubbe)', 'space/earth=(jorden)'])),
    T('hals … duk', P('Vad blir det?', ['accessories/scarf=(halsduk)', 'body parts/neck=(hals)', 'clothing/mitten=(vante)'])),
    T('rygg … säck', P('Vad blir det?', ['classroom/backpack=(ryggsäck)', 'accessories/handbag=(handväska)', 'toys/bucket=(hink)'])),
    T('polis … bil', P('Vad blir det?', ['vehicles/police_car=(polisbil)', 'vehicles/fire_truck=(brandbil)', 'vehicles/taxi=(taxi)'])),
    T('vissel … pipa', P('Vad blir det?', ['accessories/whistle=(visselpipa)', 'music/flute=(flöjt)', 'music/drum=(trumma)'])),
    T('is … björn', P('Vad blir det?', ['zoo animals/polar_bear=(isbjörn)', 'zoo animals/bear=(brunbjörn)', 'winter/ice=(is)'])),
  ] },
  'K-912': { items: [
    P('Säg snöboll. Säg det utan snö. Vad blir kvar?', ['toys/ball=(boll)', 'winter/snowflake=(snö)', 'winter/snowman=(snögubbe)']),
    P('Säg fotboll. Säg det utan boll. Vad blir kvar?', ['body parts/foot=(fot)', 'toys/ball=(boll)', 'body parts/hand=(hand)']),
    P('Säg solros. Säg det utan ros. Vad blir kvar?', [O('sol', 'sol'), 'flowers/rose=(ros)', 'space/moon=(måne)']),
    P('Säg brandbil. Säg det utan brand. Vad blir kvar?', ['vehicles/car=(bil)', 'camping/campfire=(eld)', 'vehicles/bus=(buss)']),
    P('Säg tandkräm. Säg det utan kräm. Vad blir kvar?', ['body parts/tooth=(tand)', 'around the house/toothpaste=(tandkräm)', 'body parts/tongue=(tunga)']),
    P('Säg handduk. Säg det utan duk. Vad blir kvar?', ['body parts/hand=(hand)', 'body parts/foot=(fot)', 'accessories/scarf=(halsduk)']),
    P('Säg fiskbulle. Säg det utan bulle. Vad blir kvar?', ['pets/fish=(fisk)', 'bakery/bun=(bulle)', 'farm animals/cow=(ko)']),
    P('Säg fiskbulle. Säg det utan fisk. Vad blir kvar?', ['bakery/bun=(bulle)', 'pets/fish=(fisk)', 'bakery/cookie=(kaka)']),
    P('Säg husbil. Säg det utan bil. Vad blir kvar?', ['miscellaneous/house=(hus)', 'vehicles/car=(bil)', 'vehicles/bicycle=(cykel)']),
    P('Säg ostmacka. Säg det utan macka. Vad blir kvar?', ['breakfast/cheese=(ost)', 'breakfast/toast=(bröd)', 'breakfast/milk=(mjölk)']),
    P('Säg äppelträd. Säg det utan träd. Vad blir kvar?', ['fruits/apple=(äpple)', 'tree/oak=(träd)', 'fruits/pear=(päron)']),
  ] },
  'K-326': { items: [
    M('mus', 'först', true, 'pets/mouse'), M('mus', 'sist', false, 'pets/mouse'), M('måne', 'först', true, 'space/moon'),
    M('lampa', 'först', false, 'around the house/lamp'), M('lampa', 'i mitten', true, 'around the house/lamp'), M('tomat', 'i mitten', true, 'vegetables/tomato'),
    M('arm', 'sist', true, 'body parts/arm'), M('lamm', 'sist', true, 'spring/lamb'), M('morot', 'sist', false, 'vegetables/carrot'),
    M('hammare', 'i mitten', true, 'tools/hammer'), M('hammare', 'först', false, 'tools/hammer'), M('mjölk', 'sist', false, 'breakfast/milk'),
  ] },
  'K-916': { items: [
    P('Säg orden: boll, sol, katt. Vilket ord börjar på sss?', [O('sol', 'sol'), 'toys/ball=(boll)', 'pets/cat=(katt)']),
    P('Säg orden: mus, bil, fisk. Vilket ord börjar på fff?', ['pets/fish=(fisk)', 'pets/mouse=(mus)', 'vehicles/car=(bil)']),
    P('Säg orden: hus, lampa, sko. Vilket ord börjar på lll?', ['around the house/lamp=(lampa)', 'miscellaneous/house=(hus)', 'clothing/shoe=(sko)']),
    P('Säg orden: hund, sol, ros. Vilket ord börjar på rrr?', ['flowers/rose=(ros)', 'pets/dog=(hund)', O('sol', 'sol')]),
    P('Säg orden: katt, mus, bil. Vilket ord slutar på sss?', ['pets/mouse=(mus)', 'pets/cat=(katt)', 'vehicles/car=(bil)']),
    P('Säg orden: stol, bok, fisk. Vilket ord slutar på lll?', ['around the house/chair=(stol)', 'classroom/book=(bok)', 'pets/fish=(fisk)']),
    P('Säg orden: ros, sol, båt. Vilket ord slutar på t?', ['vehicles/boat=(båt)', 'flowers/rose=(ros)', O('sol', 'sol')]),
    P('Säg orden: hus, båt, sten. Vilket ord slutar på nnn?', ['camping/rock=(sten)', 'miscellaneous/house=(hus)', 'vehicles/boat=(båt)']),
    P('Säg orden: sten, bok, stol. Vilket ord slutar på k?', ['classroom/book=(bok)', 'camping/rock=(sten)', 'around the house/chair=(stol)']),
    P('Säg orden: mus, bil, ros. Vilket ord har ooo i mitten?', ['flowers/rose=(ros)', 'pets/mouse=(mus)', 'vehicles/car=(bil)']),
  ] },
  'K-729': { items: [
    P('Ljuda ihop: s – o – l. Vad blir det?', [O('sol', 'sol'), 'around the house/chair=(stol)', 'space/moon=(måne)']),
    P('Ljuda ihop: h – u – s. Vad blir det?', ['miscellaneous/house=(hus)', 'pets/mouse=(mus)', 'pets/dog=(hund)']),
    P('Ljuda ihop: m – u – s. Vad blir det?', ['pets/mouse=(mus)', 'miscellaneous/house=(hus)', 'pets/cat=(katt)']),
    P('Ljuda ihop: b – o – k. Vad blir det?', ['classroom/book=(bok)', 'toys/ball=(boll)', 'vehicles/boat=(båt)']),
    P('Ljuda ihop: r – o – s. Vad blir det?', ['flowers/rose=(ros)', O('sol', 'sol'), 'weather/raindrop=(regn)']),
    P('Ljuda ihop: b – å – t. Vad blir det?', ['vehicles/boat=(båt)', 'classroom/book=(bok)', 'vehicles/train=(tåg)']),
    P('Ljuda ihop: k – o. Vad blir det?', ['farm animals/cow=(ko)', 'clothing/shoe=(sko)', 'pets/cat=(katt)']),
    P('Ljuda ihop: f – o – t. Vad blir det?', ['body parts/foot=(fot)', 'pets/fish=(fisk)', 'body parts/tooth=(tand)']),
    P('Ljuda ihop: s – t – o – l. Vad blir det?', ['around the house/chair=(stol)', O('sol', 'sol'), 'around the house/bed=(säng)']),
    P('Ljuda ihop: ö – r – a. Vad blir det?', ['body parts/ear=(öra)', 'body parts/eye=(öga)', 'body parts/arm=(arm)']),
  ] },
  /* ------------------------------------------------ Skrift och symboler */
  'K-905': { items: [
    P('Du behöver kissa. Vilken skylt letar du efter?', [SG('toalett', 'toalett'), SG('stopp', 'stopp'), SG('buss', 'busshållplats')]),
    P('Var går vi över gatan?', [SG('overgang', 'övergångsställe'), SG('cykel', 'cykelbana'), SG('hiss', 'hiss')]),
    P('Någon har skrapat knät. Vilken skylt visar var det finns plåster?', [SG('hjalp', 'första hjälpen'), SG('atervinning', 'återvinning'), SG('utgang', 'utgång')]),
    P('Morfar sitter i rullstol och ska upp en våning. Vilken skylt letar ni efter?', [SG('hiss', 'hiss'), SG('overgang', 'övergångsställe'), SG('papper', 'papperskorg')]),
    P('Vilken skylt säger att bilen måste stanna?', [SG('stopp', 'stopp'), SG('toalett', 'toalett'), SG('atervinning', 'återvinning')]),
    P('Lampan har slocknat och ni ska ut. Vilken skylt visar vägen?', [SG('utgang', 'utgång'), SG('cykel', 'cykelbana'), SG('toalett', 'toalett')]),
    P('Du har snutit dig. Vilken skylt visar var du slänger papperet?', [SG('papper', 'papperskorg'), SG('hjalp', 'första hjälpen'), SG('stopp', 'stopp')]),
    Y('En skylt med en bild och inga ord säger också något.', true, SG('toalett', 'toalett')),
    Y('Alla skyltar betyder samma sak.', false),
    Y('Den här skylten betyder att man ska stanna.', true, SG('stopp', 'stopp')),
    Y('Den här skylten visar var bussen stannar.', true, SG('buss', 'busshållplats')),
    Y('Den här skylten visar var man äter.', false, SG('atervinning', 'återvinning')),
  ] },
  /* ------------------------------------------------ Samtal om viktigt */
  'K-721': { items: [
    P('Vilken bild är rättvis?', [FAIR('frukt', true, 'båda får lika mycket'), FAIR('frukt', false, 'en får nästan allt')]),
    P('Vilken bild är rättvis?', [FAIR('ko', true, 'alla väntar på sin tur'), FAIR('ko', false, 'en tränger sig före')]),
    P('Båda vill nå hyllan. Vilken bild är rättvis?', [FAIR('pall', true, 'den korta får en pall'), FAIR('pall', false, 'den korta når inte')]),
    P('Båda vill rita. Vilken bild är rättvis?', [SC('delar', 'båda når kritorna'), SC('tarallt', 'en tar alla kritorna')]),
    Y('Vi turas om med gungan. Det är rättvist.', true),
    Y('En får alla bilarna och den andra får ingen. Det är rättvist.', false),
    Y('Den som skriker högst får välja lek. Det är rättvist.', false),
    Y('Alla får säga vad de tycker. Det är rättvist.', true),
    Y('Den som inte når får hjälp. Det är rättvist.', true),
    Y('Den som vill vara med får inte för sin tröjas skull. Det är rättvist.', false),
  ] },
  // Berättarhanden: the observation part only (the child tells, the teacher listens); nobody has to tell about the weekend
  'K-737': { items: [], write: [{ id: 'gjort', prompt: 'Berätta om något du har gjort, till exempel på rasten, på fritids eller hemma. Vad gjorde du först? Vad hände sedan?' }, { id: 'lekt', prompt: 'Berätta om en gång när du lekte något roligt. Vem var med? Var var ni? Vad hände?' }] },
  'K-929': { items: [
    T('Kompisen säger: ”Jag har fått en kanin.”', Y('Du frågar: ”Vad heter den?” Handlar frågan om samma sak?', true)),
    T('Kompisen säger: ”Jag har fått en kanin.”', Y('Du frågar: ”Får jag låna limmet?” Handlar frågan om samma sak?', false)),
    T('Kompisen säger: ”Vi ska flytta.”', Y('Du frågar: ”Flyttar ni långt bort?” Handlar frågan om samma sak?', true)),
    T('Kompisen säger: ”Vi ska flytta.”', Y('Du frågar: ”Får jag låna din sax?” Handlar frågan om samma sak?', false)),
    T('Kompisen säger: ”I går cyklade jag utan stödhjul.”', Y('Du frågar: ”Var det svårt?” Handlar frågan om samma sak?', true)),
    T('Kompisen säger: ”I går cyklade jag utan stödhjul.”', Y('Du frågar: ”Har du en röd krita?” Handlar frågan om samma sak?', false)),
    T('Kompisen säger: ”Min tand är lös.”', Y('Du frågar: ”Gör det ont?” Handlar frågan om samma sak?', true)),
    T('Kompisen säger: ”Min tand är lös.”', Y('Du frågar: ”Vem har tagit min stol?” Handlar frågan om samma sak?', false)),
    Y('Är det bra att titta på den som berättar och lyssna?', true),
    Y('Är det bra att avbryta den som berättar?', false),
  ], write: [{ id: 'lek', prompt: 'Lyssna på en kompis som berättar om en lek. Ställ en fråga om det kompisen berättade.' }, { id: 'djur', prompt: 'Lyssna på en kompis som berättar om ett djur. Ställ en fråga om det kompisen berättade.' }] },
  'K-932': { items: [
    P('Du vill låna en bok om hästar. Vem kan hjälpa dig?', ['occupations/librarian=(bibliotekarien)', 'occupations/cook=(kocken)', 'occupations/janitor=(vaktmästaren)']),
    P('Du undrar om det finns mjölk i soppan. Vem kan svara?', ['occupations/cook=(kocken)', 'occupations/librarian=(bibliotekarien)', 'occupations/janitor=(vaktmästaren)']),
    P('En lampa i korridoren har slocknat. Vem byter den?', ['occupations/janitor=(vaktmästaren)', 'occupations/nurse=(skolsköterskan)', 'occupations/librarian=(bibliotekarien)']),
    P('Du ska få en spruta i skolan. Vem ger den?', ['occupations/nurse=(skolsköterskan)', 'occupations/cook=(kocken)', 'occupations/janitor=(vaktmästaren)']),
    Y('Skolsköterskan kollar hur bra vi hör och ser.', true, 'occupations/nurse'),
    Y('Kocken lagar maten i skolan.', true, 'occupations/cook'),
    Y('Vaktmästaren lånar ut böckerna.', false, 'occupations/janitor'),
    Y('När jag inte vet frågar jag en vuxen.', true),
    Y('Man får inte ställa frågor till dem som arbetar i skolan.', false),
    Y('Jag kan säga: ”Hej! Kan du hjälpa mig?”', true),
  ] },
  /* ------------------------------------------------ Fakta och medier */
  'K-945': { items: [
    T('På hösten gömmer ekorren kottar. På vintern äter den upp dem.', P('Vad gömmer ekorren?', ['camping/pinecone=(kotte)', 'pets/fish=(fisk)', 'breakfast/cheese=(ost)'])),
    T('Fladdermusen sover på dagen. På natten är den vaken och flyger.', P('När flyger fladdermusen?', ['space/moon=(på natten)', O('sol', 'på dagen')])),
    T('Fåret har ull. Av ullen gör man garn, och av garnet stickar man vantar.', P('Vad kan man få av fårets ull?', ['clothing/mitten=(vantar)', 'breakfast/cheese=(ost)', 'breakfast/boiled_egg=(ägg)'])),
    T('Bävern bor vid vattnet. Den fäller träd med sina starka tänder.', P('Vad använder bävern när den fäller träd?', ['body parts/tooth=(tänder)', 'tools/handsaw=(såg)', 'tools/hammer=(hammare)'])),
    T('Kon äter gräs. Av mjölken från kon kan man göra ost.', P('Vad gör man av mjölken?', ['breakfast/cheese=(ost)', 'breakfast/toast=(bröd)', 'fruits/apple=(äpple)'])),
    T('Fjärilen lägger ägg på ett blad. Ur äggen kommer små larver.', P('Var lägger fjärilen sina ägg?', ['miscellaneous/leaf=(på ett blad)', 'spring/nest=(i ett bo)', 'camping/rock=(på en sten)'])),
    T('Ugglan är en fågel som jagar möss på natten.', P('Vad äter ugglan?', ['pets/mouse=(mus)', 'fruits/apple=(äpple)', 'flowers/tulip=(tulpan)'])),
    T('Potatisen växer nere i jorden. På hösten gräver bonden upp den.', P('Vad gräver bonden upp?', ['vegetables/potato=(potatis)', 'fruits/pear=(päron)', 'camping/rock=(sten)'])),
    Y('I en faktabok får man veta hur djur lever.', true),
    Y('En faktatext är påhittad.', false),
  ] },
  'K-947': { items: [
    P('Vi gör en smörgås. Vad börjar vi med?', [ST('macka1', 'brödet'), ST('macka3', 'osten'), ST('macka4', 'gurkan')]),
    P('Vi gör en smörgås. Vad gör vi när smöret är på?', [ST('macka3', 'lägger på osten'), ST('macka1', 'tar fram brödet')]),
    P('Vi bygger en snögubbe. Hur ser den ut först?', [ST('sno1', 'en boll'), ST('sno3', 'tre bollar'), ST('sno4', 'färdig snögubbe')]),
    P('Vi bygger en snögubbe. Hur ser den ut sist?', [ST('sno4', 'färdig snögubbe'), ST('sno2', 'två bollar'), ST('sno1', 'en boll')]),
    P('Vi ska äta en banan. Vad gör vi först?', [BANAN('skala'), BANAN('ata'), BANAN('slang')]),
    P('Vi odlar krasse. Vad gör vi sist?', [ST('krasse4', 'klipper krassen'), ST('krasse2', 'strör ut frön'), ST('krasse1', 'blöter bomullen')]),
    P('Vi odlar krasse. Vad gör vi när bomullen är blöt?', [ST('krasse2', 'strör ut frön'), ST('krasse4', 'klipper krassen')]),
    Y('När vi följer en instruktion är ordningen viktig.', true),
    Y('Man kan dricka saften innan man har hällt upp den.', false),
    Y('Numren 1, 2, 3 visar vad vi gör först, sedan och efter det.', true),
  ] },
  'K-948': { items: [
    P('En röst läser sagan och vi blundar och lyssnar. Vad är det?', [LJUD, BOK, FILM]),
    P('Vi vänder sidorna och tittar på bilderna. Vad är det?', [BOK, FILM, LJUD]),
    P('Vi ser figurerna röra sig på skärmen. Vad är det?', [FILM, LJUD, BOK]),
    P('Vad behöver ingen el?', [BOK, FILM]),
    P('I vilken hör vi sagan men ser inga bilder?', [LJUD, FILM, BOK]),
    Y('En saga finns ofta både som bok och som film.', true),
    Y('En ljudbok har sidor av papper.', false, LJUD),
    Y('I en film rör sig bilderna.', true, FILM),
    Y('I en bok hör man musiken när man vänder blad.', false, BOK),
    Y('Man kan hitta på egna bilder i huvudet när man lyssnar på en ljudbok.', true, LJUD),
  ] },
  'K-949': { items: [
    T('På affischen står det: ”Cykla till skolan!”', P('Vad ska vi göra?', [SC('cyklar', 'cykla'), SC('sover', 'sova'), SC('dansar', 'dansa')])),
    T('På affischen står det: ”Sortera skräpet!”', P('Vad ska vi göra?', [SC('sorterar', 'sortera skräpet'), SC('borsta', 'borsta tänderna'), SC('cyklar', 'cykla')])),
    T('På affischen står det: ”Kom och dansa med oss!”', P('Vad ska vi göra?', [SC('dansar', 'dansa'), SC('sorterar', 'sortera skräpet'), SC('lashorna', 'läsa')])),
    T('På affischen står det: ”Läs en stund varje dag!”', P('Vad ska vi göra?', [SC('lashorna', 'läsa'), SC('mRep', 'hoppa rep'), SC('fotboll', 'spela fotboll')])),
    T('På affischen står det: ”Bygg tillsammans!”', P('Vad ska vi göra?', [SC('bygger', 'bygga'), SC('tvatta', 'tvätta händerna'), SC('sover', 'sova')])),
    T('På affischen står det: ”Hoppa hopprep på rasten!”', P('Vad ska vi göra?', [SC('mRep', 'hoppa rep'), SC('fotboll', 'spela fotboll'), SC('dansar', 'dansa')])),
    T('På affischen står det: ”Nys i armvecket!”', P('Vad ska vi göra?', [SC('nysarm', 'nysa i armvecket'), SC('nysut', 'nysa rakt ut')])),
    Y('Den som gör en affisch vill att många ska se den.', true),
    Y('En affisch hänger man upp inne i en garderob.', false),
    Y('En affisch har ofta en stor bild och få ord.', true),
  ] },
  /* ------------------------------------------------ Skapa och leka, böcker */
  'K-935': { items: [
    P('Slingra. Vem slingrar sig fram utan ben?', ['reptiles and Amphibians/cobra=(orm)', 'forest creatures/fox=(räv)', 'farm animals/hen=(höna)']),
    P('Galoppera. Vem galopperar över ängen?', ['farm animals/horse=(häst)', 'insects and bugs/snail=(snigel)', 'pets/fish=(fisk)']),
    P('Klättra. Vem klättrar upp i trädet och sitter på grenen med sin yviga svans?', ['forest creatures/squirrel=(ekorre)', 'farm animals/cow=(ko)', 'pets/tortoise=(sköldpadda)']),
    P('Simma. Vem simmar med fenor?', ['pets/fish=(fisk)', 'farm animals/rooster=(tupp)', 'insects and bugs/spider=(spindel)']),
    P('Fladdra. Vem fladdrar från blomma till blomma?', ['insects and bugs/butterfly=(fjäril)', 'insects and bugs/worm=(mask)', 'pets/rabbit=(kanin)']),
    P('Vagga. Vem vaggar fram på isen?', ['winter/penguin=(pingvin)', 'zoo animals/giraffe=(giraff)', 'reptiles and Amphibians/cobra=(orm)']),
    P('Skutta. Vem skuttar med långa öron?', ['pets/rabbit=(kanin)', 'insects and bugs/snail=(snigel)', 'pets/fish=(fisk)']),
    Y('Den som smyger går tyst och försiktigt.', true, 'pets/cat'),
    Y('Den som kryper hoppar högt.', false),
    Y('Den som springer går fortare än den som smyger.', true),
  ], write: [{ id: 'klossar', prompt: 'Bygg något av klossarna och berätta om det.' }, { id: 'lera', prompt: 'Forma något av leran och berätta om det.' }] },
  'K-951': { items: [
    P('Hanna vill läsa om rymden. Vilken bok väljer hon?', [C.rymd, C.hast, C.baka]),
    P('Moa vill veta mer om djur i havet. Vilken bok väljer hon?', [C.hav, C.bil, C.musik]),
    P('Adam vill veta vilka djur som levde för länge sedan. Vilken bok väljer han?', [C.dino, C.boll, C.hav]),
    P('Lisen vill lära sig baka. Vilken bok väljer hon?', [C.baka, C.kryp, C.rymd]),
    P('Isak har hittat ett litet kryp. Vilken bok hjälper honom?', [C.kryp, C.musik, C.bil]),
    P('Farmor vill plantera blommor. Vilken bok väljer hon?', [C.blom, C.dino, C.boll]),
    P('Ture vill läsa om hästar. Vilken bok väljer han?', [C.hast, C.hav, C.blom]),
    Y('Bilden på framsidan visar ofta vad boken handlar om.', true),
    Y('Vad boken heter får man veta först när man har läst klart.', false),
    Y('Man får byta bok om den inte passar.', true),
  ] },
  /* ------------------------------------------------ Samtala, höglasning */
  'K-350': { items: [
    P('På engelska säger man ”cat”. Vad är det?', ['pets/cat=(katt)', 'pets/dog=(hund)', 'pets/fish=(fisk)']),
    P('På engelska säger man ”dog”. Vad är det?', ['pets/dog=(hund)', 'farm animals/cow=(ko)', 'pets/cat=(katt)']),
    P('På engelska säger man ”house”. Vad är det?', ['miscellaneous/house=(hus)', 'farm animals/horse=(häst)', 'vehicles/car=(bil)']),
    P('På engelska säger man ”sun”. Vad är det?', [O('sol', 'sol'), 'space/moon=(måne)', 'classroom/book=(bok)']),
    P('På engelska säger man ”apple”. Vad är det?', ['fruits/apple=(äpple)', 'fruits/banana=(banan)', 'fruits/pear=(päron)']),
    P('På engelska säger man ”book”. Vad är det?', ['classroom/book=(bok)', 'toys/ball=(boll)', 'clothing/shoe=(sko)']),
    P('På engelska säger man ”shoe”. Vad är det?', ['clothing/shoe=(sko)', 'clothing/beanie=(mössa)', O('sol', 'sol')]),
    Y('Samma sak har olika namn på olika språk.', true),
    Y('”Hello” betyder hej.', true),
    Y('Alla människor i världen talar svenska.', false),
  ] },
  'K-741': { items: [
    Y('Titeln är bokens namn.', true, 'classroom/book'),
    Y('Författaren hittar på och skriver boken.', true),
    Y('Illustratören gör bilderna i boken.', true),
    Y('Författaren är den som lånar boken.', false),
    Y('Titeln står på framsidan.', true, 'classroom/book'),
    Y('Alla böcker har samma titel.', false),
    P('Du ska läsa en saga om en groda. Vad kan du tänka dig på framsidan?', ['pets/frog=(groda)', 'vehicles/bus=(buss)', 'music/drum=(trumma)']),
    P('Vad behöver illustratören?', ['tools/paint_brush=(pensel)', 'kitchen tools/spoon=(sked)', 'tools/hammer=(hammare)']),
    P('Boken heter ”Kattens nya mössa”. Vad finns nog på framsidan?', ['pets/cat=(katt)', 'pets/fish=(fisk)', 'vehicles/tractor=(traktor)']),
    P('Boken heter ”Resan till månen”. Vad finns nog på framsidan?', ['space/rocket=(raket)', 'vehicles/tractor=(traktor)', 'bakery/cake=(tårta)']),
  ] },
  'K-742': { items: [
    T('Vid sjön satt en liten groda. Den hade tappat sin röda boll i vattnet. Då kom en anka och hämtade bollen.', P('Vem tappade något?', ['pets/frog=(grodan)', 'farm animals/duck=(ankan)', 'pets/cat=(katten)'])),
    T('Vid sjön satt en liten groda. Den hade tappat sin röda boll i vattnet. Då kom en anka och hämtade bollen.', P('Var var de?', ['camping/lake=(vid sjön)', 'around the house/bed=(i sängen)', 'miscellaneous/house=(i ett hus)'])),
    T('Vid sjön satt en liten groda. Den hade tappat sin röda boll i vattnet. Då kom en anka och hämtade bollen.', P('Vad hade fallit i vattnet?', ['toys/ball=(bollen)', 'clothing/beanie=(mössan)', 'classroom/book=(boken)'])),
    T('Räven hade bakat en stor tårta. Den skulle bort till björnen, som fyllde år. Björnen blev så glad att han dansade.', P('Vem fyllde år?', ['forest creatures/bear=(björnen)', 'forest creatures/fox=(räven)', 'forest creatures/hedgehog=(igelkotten)'])),
    T('Räven hade bakat en stor tårta. Den skulle bort till björnen, som fyllde år. Björnen blev så glad att han dansade.', P('Vad hade räven bakat?', ['bakery/cake=(tårta)', 'bakery/bun=(bulle)', 'bakery/cookie=(kaka)'])),
    T('Räven hade bakat en stor tårta. Den skulle bort till björnen, som fyllde år. Björnen blev så glad att han dansade.', P('Hur kände sig björnen?', ['emotions/happy=(glad)', 'emotions/sad=(ledsen)', 'emotions/angry=(arg)'])),
    T('Musen skulle ut och segla, men det blåste för mycket. Då byggde den ett litet hus av en kartong och lekte inne i stället.', P('Vem handlar berättelsen om?', ['pets/mouse=(musen)', 'pets/dog=(hunden)', 'farm animals/pig=(grisen)'])),
    T('Musen skulle ut och segla, men det blåste för mycket. Då byggde den ett litet hus av en kartong och lekte inne i stället.', P('Vad ville musen göra först?', ['vehicles/sailboat=(segla)', 'activities/reading=(läsa)', 'activities/swimming=(simma)'])),
    T('Musen skulle ut och segla, men det blåste för mycket. Då byggde den ett litet hus av en kartong och lekte inne i stället.', P('Hur var vädret?', [O('vind', 'blåsigt'), 'weather/sunny=(soligt)', 'weather/snowflake=(snö)'])),
    T('Räven hade bakat en stor tårta. Den skulle bort till björnen, som fyllde år. Björnen blev så glad att han dansade.', P('Vad gjorde björnen när han blev glad?', ['activities/dancing=(dansade)', 'activities/fishing=(fiskade)', 'activities/reading=(läste)'])),
  ], more: [
    // (egna berättelser: ekorren i områdets koll B, de andra i koll för läsårets slut, så att ingen kan svaret utantill)
    T('Ekorren skulle ut på picknick, men det började regna. Då bredde den ut filten under bordet och åt där i stället.', P('Vem handlar berättelsen om?', ['forest creatures/squirrel=(ekorren)', 'pets/dog=(hunden)', 'farm animals/pig=(grisen)'])),
    T('Haren hittade en mössa i snön. Den var så stor att den räckte över båda öronen.', P('Vad hade haren hittat?', ['clothing/beanie=(mössan)', 'clothing/mitten=(vanten)', 'accessories/scarf=(halsduken)'])),
    T('Igelkotten skulle sova. Men i samma buske bodde en groda som sjöng hela natten. Då flyttade igelkotten till en annan buske.', P('Vem sjöng hela natten?', ['pets/frog=(grodan)', 'forest creatures/hedgehog=(igelkotten)', 'pets/cat=(katten)'])),
    T('Kaninen satte ett frö i jorden. Den vattnade varje dag. Till slut växte det upp en stor, gul solros.', P('Vad växte upp?', ['flowers/sunflower=(solrosen)', 'flowers/rose=(rosen)', 'vegetables/carrot=(moroten)'])),
    T('Björnen ville plocka blåbär, men det regnade hela dagen. Då tog han på sig stövlarna och gick ut ändå.', P('Vad tog björnen på sig?', ['camping/boots=(stövlarna)', 'clothing/mitten=(vantarna)', 'clothing/beanie=(mössan)'])),
  ] },
  'K-907': { items: [
    P('Vi ritar en ruta för varje ord på lappen. Hur många rutor blir det?', [siffra(2), siffra(1), siffra(3)], lapp(['jag', 'hoppar'])),
    P('Vi ritar en ruta för varje ord på lappen. Hur många rutor blir det?', [siffra(3), siffra(2), siffra(4)], lapp(['vi', 'åkte', 'tåg'])),
    P('Vi ritar en ruta för varje ord på lappen. Hur många rutor blir det?', [siffra(1), siffra(2), siffra(3)], lapp(['sommar'])),
    P('Vi ritar en ruta för varje ord på lappen. Hur många rutor blir det?', [siffra(3), siffra(1), siffra(2)], lapp(['solen', 'är', 'varm'])),
    P('Var börjar vi läsa på sidan? Titta efter pricken.', [sida(20, 24, 'pricken överst till vänster'), sida(80, 78, 'pricken längst ner till höger'), sida(50, 51, 'pricken i mitten')]),
    P('Vad använder vi när vi skriver?', ['around the house/pencil=(penna)', 'around the house/bowl=(skål)', 'around the house/chair=(stol)']),
    Y('Det jag berättar blir skrift när en vuxen skriver ner det.', true),
    Y('På svenska läser vi raden från vänster till höger.', true),
    Y('När vi läser vår bok en gång till står det andra ord i den.', false),
    Y('Mellan två ord är det ett litet mellanrum.', true, lapp(['min', 'hund'])),
    Y('På lappen står det bara ett ord.', false, lapp(['vi', 'badar'])),
    Y('Barn kan inte hitta på en egen bok.', false),
  ] },
  // (samma kort som sv-check-items.js, i den här satsens form: två sorters kort på samma blad stör varandras mått)
  'K-743': { items: (() => {
    const px = { stor: 84, mellan: 56, liten: 34 };
    const o = (at, k, w) => ({ w: `(${k} ${w})`, wide: 86, html: () => `<div style="width:86px;height:86px;display:flex;align-items:flex-end;justify-content:center">${KIT.picImg(at, px[k], 'data-sv-size="' + k + '"')}</div>` });
    const T = [['farm animals/goat', 'bock', 'bocken'], ['camping/bear', 'björn', 'björnen'], ['around the house/bowl', 'skål', 'skålen'], ['around the house/chair', 'stol', 'stolen'], ['around the house/bed', 'säng', 'sängen']];
    return T.flatMap(([at, w, def]) => [
      P(`Vilken är den största ${def}?`, [o(at, 'stor', w), o(at, 'mellan', w), o(at, 'liten', w)]),
      P(`Vilken är den minsta ${def}?`, [o(at, 'liten', w), o(at, 'mellan', w), o(at, 'stor', w)]),
    ]).concat([
      P('Vilken av bockarna Bruse går först över bron?', [o(T[0][0], 'liten', 'bock'), o(T[0][0], 'mellan', 'bock'), o(T[0][0], 'stor', 'bock')]),
      Y('Under bron bor ett troll.', true),
      Y('Guldlock träffar tre bockar.', false),
      Y('De tre björnarna bor i en stuga.', true),
      Y('Guldlock somnar i den lilla sängen.', true),
    ]);
  })() },
  'K-744': { items: [
    P('Vad finns på riktigt?', ['zoo animals/bear=(björn)', 'Things That Fly/dragon=(drake)', 'miscellaneous/ghost=(spöke)']),
    P('Vad finns bara i sagor?', ['Things That Fly/dragon=(drake)', 'zoo animals/lion=(lejon)', 'zoo animals/giraffe=(giraff)']),
    Y('Räven kör buss till affären. Det kan hända på riktigt.', false, 'forest creatures/fox'),
    Y('Räven gräver en lya i jorden. Det kan hända på riktigt.', true, 'forest creatures/fox'),
    Y('Katten läser en bok för musen. Det kan hända på riktigt.', false, 'pets/cat'),
    Y('Katten sover i solen. Det kan hända på riktigt.', true, 'pets/cat'),
    Y('Kon spelar gitarr. Det kan hända på riktigt.', false, 'farm animals/cow'),
    Y('Kon äter gräs. Det kan hända på riktigt.', true, 'farm animals/cow'),
    Y('I en sagobok kan djuren prata.', true),
    Y('En faktabok är en påhittad saga.', false),
  ] },
}));
