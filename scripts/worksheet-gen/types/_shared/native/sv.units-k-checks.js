/** Kontrollkort för hela förskoleklassåret (2026-12-22): de lektioner i svenska, matematik, NO och SO vars blad är en enda stor
 *  uppgift och därför inte ger några kort till enhetens avstämning. Läraren läser allt högt; barnet ringar in en bild, bocken
 *  eller krysset. Motor och former: _sv-noso-check-kit.js. Inga kort om åsikter (K-785, K-790, K-978, K-100, K-101, K-083). */
'use strict';
const { batch, Y, P } = require('./_sv-noso-check-kit.js');
const INK = '#3A3530';
const svg = (inner, w) => ({ w, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>` });
/** en mening som någon säger, över frågan */
const S = (s, q, yn) => Object.assign(Y(q, yn), { s });

/* ---------------------------------------------------------------- ritat i kod */
const star = (x, y, r) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; p.push((x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="#FFF3B0"/>`; };
const NIGHT = '<rect x="3" y="3" width="94" height="94" rx="10" fill="#22315C"/>';
const O = (id, w) => ({ w: `(${w})`, html: (px) => require('./_sv-world-k-art.js').obj(id, px) });
const SOL = O('sol', 'solen'), MANE = O('manen', 'månen'), JORD = O('jorden', 'jorden');
const STARS = svg(NIGHT + [[24, 26, 7], [58, 18, 5], [80, 38, 7], [42, 50, 6], [18, 70, 5], [66, 68, 8], [84, 82, 4], [44, 84, 5]].map((s) => star(...s)).join(''), '(stjärnorna)');
/** månen: k = hur stor del som lyser, 0-1 (växande måne: den högra sidan lyser först) */
const moon = (k, w) => { const r = 32, x = (r * Math.abs(1 - 2 * k)).toFixed(1); return svg(NIGHT + `<circle cx="50" cy="50" r="${r}" fill="#4A5887"/>` + (k >= 1 ? `<circle cx="50" cy="50" r="${r}" fill="#FFF3B0"/>` : `<path d="M50 ${50 - r} A${r} ${r} 0 0 1 50 ${50 + r} A${x} ${r} 0 0 ${k < 0.5 ? 0 : 1} 50 ${50 - r} Z" fill="#FFF3B0"/>`), w); };
const FULL = moon(1, '(hel, rund måne)'), HALF = moon(0.5, '(halv måne)'), THIN = moon(0.14, '(smal måne)');
/** en skosula underifrån: räfflad eller slät */
const sole = (ribs, w) => svg(`<path d="M50 5 C70 5 74 22 72 38 C70 50 64 54 65 66 C67 84 62 95 50 95 C38 95 33 84 35 66 C36 54 30 50 28 38 C26 22 30 5 50 5 Z" fill="#8A6A4A" stroke="${INK}" stroke-width="2.4"/>` + (ribs ? [16, 25, 34, 43, 68, 77, 86].map((y) => `<path d="M34 ${y} L42 ${y - 4} L50 ${y} L58 ${y - 4} L66 ${y}" fill="none" stroke="#2B2119" stroke-width="4"/>`).join('') : ''), w);
const RIBBED = sole(true, '(räfflad sula)'), SMOOTH = sole(false, '(slät sula)');
/** samernas flagga (måtten från samer.se/1244: rött, grönt, gult och blått; ringen är blå på den röda sidan och röd på den blå sidan) */
const SAMI = svg('<g transform="translate(2 14)"><rect width="96" height="71.3" fill="#D52B1E"/><rect x="30.7" width="65.3" height="71.3" fill="#007229"/><rect x="37.3" width="58.7" height="71.3" fill="#FFCE00"/><rect x="44" width="52" height="71.3" fill="#0032A0"/><g fill="none" stroke-width="3.8"><path d="M37.3 14.75 A20.9 20.9 0 0 0 37.3 56.55" stroke="#0032A0"/><path d="M37.3 14.75 A20.9 20.9 0 0 1 37.3 56.55" stroke="#D52B1E"/></g></g>', '(samernas flagga)');
const cross = (bg, fg, w) => svg(`<g transform="translate(2 19)"><rect width="96" height="60" fill="${bg}" stroke="#8A8276" stroke-width="1"/><rect x="29" width="13" height="60" fill="${fg}"/><rect y="24" width="96" height="12" fill="${fg}"/></g>`, w);
const SVERIGE = cross('#1F6AB0', '#FFCD00', '(Sveriges flagga)'), FINLAND = cross('#FFFFFF', '#1B3F8B', '(Finlands flagga)');
const disc = (c, w) => svg(`<circle cx="50" cy="50" r="38" fill="${c}" stroke="${INK}" stroke-width="2.4"/>`, w);
const cal = (d, m) => svg(`<rect x="10" y="12" width="80" height="78" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M10 34 L10 18 Q10 12 16 12 L84 12 Q90 12 90 18 L90 34 Z" fill="#C0392B"/><text x="50" y="28.5" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="#fff">${m}</text><text x="50" y="77" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="42" fill="${INK}">${d}</text>`, `(${d} ${m.toLowerCase()})`);
/** trafikljus: vilken lampa som lyser */
const LAMP = { r: ['#E53935', 22], y: ['#FBC02D', 50], g: ['#2EAD4B', 78] };
const light = (on, w) => svg('<rect x="31" y="3" width="38" height="94" rx="9" fill="#2F2A26"/>' + Object.entries(LAMP).map(([k, [c, y]]) => (k === on ? `<circle cx="50" cy="${y}" r="12" fill="${c}" stroke="#FFF7E0" stroke-width="2"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const t = a * Math.PI / 180, s = Math.sin(t); return Math.abs(s) > 0.9 ? '' : `<line x1="${(50 + 24 * Math.cos(t)).toFixed(1)}" y1="${(y + 15 * s).toFixed(1)}" x2="${(50 + 34 * Math.cos(t)).toFixed(1)}" y2="${(y + 20 * s).toFixed(1)}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`; }).join('') : `<circle cx="50" cy="${y}" r="12" fill="#57504A"/>`)).join(''), w);
const RED = light('r', '(rött)'), YELLOW = light('y', '(gult)'), GREEN = light('g', '(grönt)');
const STILL = svg('<rect x="22" y="3" width="56" height="94" rx="9" fill="#2F2A26"/><g fill="#E53935"><circle cx="50" cy="21" r="8.5"/><rect x="40" y="32" width="20" height="30" rx="5"/><rect x="32.5" y="33" width="6" height="26" rx="3"/><rect x="61.5" y="33" width="6" height="26" rx="3"/><rect x="41" y="60" width="8" height="28" rx="3"/><rect x="51" y="60" width="8" height="28" rx="3"/></g>', '(röd gubbe)');
const WALK = svg('<rect x="22" y="3" width="56" height="94" rx="9" fill="#2F2A26"/><g fill="none" stroke="#2EAD4B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="52" cy="19" r="4.6" fill="#2EAD4B"/><path d="M50 34 L49 58"/><path d="M50 37 L38 48 L34 56" stroke-width="6"/><path d="M50 37 L61 47 L68 50" stroke-width="6"/><path d="M49 58 L61 70 L64 87"/><path d="M49 58 L42 74 L32 86"/></g>', '(grön gubbe)');
const BRUSH = svg(`<g transform="rotate(38 50 50)"><rect x="45" y="40" width="10" height="54" rx="4" fill="#C98B4A" stroke="${INK}" stroke-width="2"/><rect x="43" y="29" width="14" height="13" fill="#C9CED3" stroke="${INK}" stroke-width="2"/><path d="M43 29 Q39 16 50 4 Q61 16 57 29 Z" fill="#2F6FD0" stroke="${INK}" stroke-width="2"/></g>`, '(pensel)');
const YARN = svg(`<circle cx="46" cy="50" r="33" fill="#D9538A" stroke="${INK}" stroke-width="2.2"/><g fill="none" stroke="#8E2A55" stroke-width="2.4"><path d="M18 36 Q46 24 74 38"/><path d="M14 48 Q46 34 79 50"/><path d="M16 62 Q46 48 76 64"/><path d="M32 20 Q22 50 36 80"/><path d="M46 17 Q38 50 50 83"/><path d="M60 21 Q56 50 64 77"/></g><path d="M70 73 Q84 88 95 78 Q99 90 88 94" fill="none" stroke="#D9538A" stroke-width="4" stroke-linecap="round"/>`, '(garn)');
const CLAY = svg(`<path d="M10 78 Q8 50 28 40 Q40 22 60 30 Q84 32 90 56 Q96 80 82 84 L18 84 Q11 84 10 78 Z" fill="#B9713F" stroke="${INK}" stroke-width="2.4"/><path d="M28 50 Q40 40 52 46 M62 42 Q74 46 78 58" fill="none" stroke="#8A4E27" stroke-width="3" stroke-linecap="round"/>`, '(lera)');
const ROPE = svg('<path d="M20 30 C6 78 40 96 50 66 C60 36 78 34 80 70" fill="none" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/><rect x="14" y="8" width="11" height="26" rx="5" fill="#E8B04A" stroke="#3A3530" stroke-width="2"/><rect x="75" y="66" width="11" height="26" rx="5" fill="#E8B04A" stroke="#3A3530" stroke-width="2"/>', '(hopprep)');
const PAPER = (inner, w) => svg(`<rect x="17" y="6" width="66" height="88" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>${inner}`, w);
const LIST = PAPER([22, 38, 54, 70].map((y) => `<circle cx="28" cy="${y}" r="3" fill="${INK}"/><path d="M36 ${y} q5 -5 10 0 t10 0 t10 0" fill="none" stroke="#2F6FD0" stroke-width="2.6"/>`).join(''), '(en lista)');
const CARD = svg(`<rect x="8" y="18" width="84" height="64" rx="4" fill="#FDE7EE" stroke="${INK}" stroke-width="2.4"/><path d="M50 66 C24 48 32 30 44 34 Q49 36 50 42 Q51 36 56 34 C68 30 76 48 50 66 Z" fill="#D9334F"/>`, '(ett kort med ett hjärta)');
const SIGN = svg(`<rect x="46" y="54" width="8" height="42" fill="#8A6A4A" stroke="${INK}" stroke-width="2"/><rect x="6" y="14" width="88" height="42" rx="6" fill="#FFD94A" stroke="${INK}" stroke-width="2.6"/><text x="50" y="42" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="17" fill="${INK}">NYMÅLAT</text>`, '(en skylt)');
/** filmens bilder: samma scen, en sak har flyttat sig */
const FRAME = (inner, w) => svg(`<rect x="2" y="16" width="96" height="68" rx="4" fill="#E6F3FB" stroke="${INK}" stroke-width="2.4"/>${inner}`, w);
const boat = (x, w) => FRAME(`<rect x="3.5" y="62" width="93" height="20.5" fill="#6FB4DE"/><rect x="3.5" y="54" width="13" height="8" fill="#8A6A4A"/><path d="M78 63 Q88 46 96.5 60 L96.5 63 Z" fill="#7FB069"/><path d="M${x - 9} 61 L${x + 9} 61 L${x + 6} 69 L${x - 6} 69 Z" fill="#C0392B" stroke="${INK}" stroke-width="1.4"/><path d="M${x} 60 L${x} 40 L${x + 9} 57 Z" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`, w);
const slope = (t, w) => { const x = 14 + 70 * t, y = 34 + 36 * t; return FRAME(`<path d="M3.5 40 L96.5 78 L96.5 82.5 L3.5 82.5 Z" fill="#7FB069"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#E5533D" stroke="${INK}" stroke-width="1.6"/>`, w); };
const day = (t, w) => FRAME(`<circle cx="50" cy="${(74 - 40 * t).toFixed(1)}" r="11" fill="#FFC83D" stroke="#D99A1C" stroke-width="1.6"/><rect x="3.5" y="64" width="93" height="18.5" fill="#7FB069"/>`, w);
const B = [boat(27, '(båten vid bryggan)'), boat(49, '(båten mitt på vattnet)'), boat(70, '(båten vid ön)')];
const R = [slope(0, '(bollen högst upp)'), slope(0.5, '(bollen mitt i backen)'), slope(1, '(bollen längst ner)')];
const D = [day(0.1, '(solen vid marken)'), day(0.5, '(solen lite högre)'), day(1, '(solen högt upp)')];
/** en figur med ett streck: delad på mitten eller inte */
const cut = (shape, line, w) => svg(shape + `<path d="${line}" stroke="#C0392B" stroke-width="4" stroke-linecap="round" fill="none"/>`, w);
const F = `fill="#CFE3F3" stroke="${INK}" stroke-width="2.6"`;
const CIRC = `<circle cx="50" cy="50" r="40" ${F}/>`, SQ = `<rect x="12" y="12" width="76" height="76" ${F}/>`, RECT = `<rect x="6" y="26" width="88" height="48" ${F}/>`, OVAL = `<ellipse cx="50" cy="50" rx="44" ry="29" ${F}/>`;

module.exports = batch('units-k', 'f', {
  /* ------------------------------------------------ svenska: skriva, samtala, skapa, böcker */
  'K-081': { items: [
    S('”Vill du vara med?”', 'Blir man glad av de orden?', true),
    S('”Du får inte vara med!”', 'Blir man glad av de orden?', false),
    S('”Vad fint du har ritat!”', 'Blir man glad av de orden?', true),
    S('”Vilken ful tröja du har.”', 'Blir man glad av de orden?', false),
    S('”Jag har sparat en plats till dig.”', 'Blir man glad av de orden?', true),
    S('”Du kan ju ingenting.”', 'Blir man glad av de orden?', false),
    S('”Tack för att du hjälpte mig.”', 'Blir man glad av de orden?', true),
    S('”Ingen vill leka med dig.”', 'Blir man glad av de orden?', false),
    S('”Förlåt, det var inte meningen.”', 'Är det här ord som hjälper?', true),
    S('”Skyll dig själv!”', 'Är det här ord som hjälper?', false),
    S('”Gjorde du dig illa? Jag hämtar en vuxen.”', 'Är det här ord som hjälper?', true),
    S('”Sluta gråta, din bebis.”', 'Är det här ord som hjälper?', false),
  ] },
  'K-082': { items: [
    P('Vad behöver du för att klippa ut en stjärna?', ['classroom/scissors=(sax)', 'classroom/glue=(lim)', 'classroom/crayon=(krita)']),
    P('Vad behöver du för att fästa ett papper på ett annat?', ['classroom/glue=(lim)', 'classroom/scissors=(sax)', 'classroom/ruler=(linjal)']),
    P('Vad behöver du när du målar med vattenfärg?', [BRUSH, 'classroom/scissors=(sax)', YARN]),
    P('Du ska göra en tofs till en mössa. Vad behöver du?', [YARN, CLAY, 'classroom/crayon=(krita)']),
    P('Du ska forma en igelkott med händerna. Vad behöver du?', [CLAY, YARN, 'classroom/ruler=(linjal)']),
    P('Vad kan du rita med?', ['classroom/crayon=(krita)', 'classroom/glue=(lim)', CLAY]),
    Y('En pensel ska sköljas efteråt.', true, BRUSH),
    Y('Lera går att forma med händerna.', true, CLAY),
    Y('Man limmar med en sax.', false, 'classroom/scissors'),
    Y('Man kan trycka mönster med en halv potatis och färg.', true, 'vegetables/potato'),
    Y('När vi är klara hjälps vi åt att ställa undan.', true),
    Y('Alla måste göra bilder som ser likadana ut.', false),
  ] },
  'K-084': { items: [
    P('Vad låter starkt?', ['toys/train=(tåg som kör)', 'insects and bugs/snail=(snigel som kryper)', 'miscellaneous/leaf=(löv som faller)']),
    P('Vad låter svagt?', ['insects and bugs/snail=(snigel som kryper)', 'tools/hammer=(hammare som slår)', 'toys/train=(tåg som kör)']),
    P('Vad låter starkt?', ['weather/thunderstorm=(åska)', 'insects and bugs/butterfly=(fjäril som flyger)', 'weather/snowflake=(snöflinga som faller)']),
    P('Vad låter svagt?', ['miscellaneous/leaf=(löv som faller)', 'music/drum=(trumma)', 'weather/thunderstorm=(åska)']),
    P('Vilket djur smyger så att man nästan inte hör det?', ['pets/cat=(katt)', 'farm animals/horse=(häst)', 'farm animals/rooster=(tupp)']),
    P('Vad låter starkast?', ['tools/hammer=(hammare som slår)', 'weather/snowflake=(snöflinga som faller)', 'insects and bugs/butterfly=(fjäril som flyger)']),
    Y('När dirigenten sluter handen blir alla tysta.', true),
    Y('Starkt betyder att alla ska skrika.', false),
    Y('Man kan låta som regn med fingertopparna på bordet.', true),
    Y('Man måste ha riktiga instrument för att spela en ljudsaga.', false),
    Y('Bebisen sover. Då passar ett svagt ljud.', true),
    Y('En jätte i stövlar låter svagare än en snigel.', false),
  ] },
  'K-085': { items: [
    P('Båten seglar från bryggan till ön. Vilken bild kommer först?', [B[0], B[1], B[2]]),
    P('Båten seglar från bryggan till ön. Vilken bild kommer sist?', [B[2], B[0], B[1]]),
    P('Bollen rullar nerför backen. Vilken bild kommer först?', [R[0], R[2], R[1]]),
    P('Bollen rullar nerför backen. Vilken bild kommer sist?', [R[2], R[1], R[0]]),
    P('Solen går upp. Vilken bild kommer först?', [D[0], D[1], D[2]]),
    P('Solen går upp. Vilken bild kommer sist?', [D[2], D[0], D[1]]),
    P('Båten seglar från bryggan till ön. Vilken bild kommer i mitten?', [B[1], B[2], B[0]]),
    P('Bollen rullar nerför backen. Vilken bild kommer i mitten?', [R[1], R[0], R[2]]),
    Y('En film är många bilder efter varandra.', true),
    Y('Mellan två bilder flyttar man saken bara lite.', true),
    Y('Mellan två bilder måste man flytta allt i bilden.', false),
    Y('Det gör ingenting om bilderna ligger i fel ordning.', false),
  ] },
  'K-086': { items: [
    P('Vi ska hoppa rep. Vad behövs?', [ROPE, 'toys/ball=(boll)', 'classroom/crayon=(krita)']),
    P('Vi ska rita en hage på asfalten. Vad behövs?', ['classroom/crayon=(krita)', ROPE, 'toys/ball=(boll)']),
    P('Vi ska kasta och fånga. Vad behövs?', ['toys/ball=(boll)', 'toys/dice=(tärning)', 'classroom/crayon=(krita)']),
    P('Vi ska fylla sand och göra kakor i sandlådan. Vad behövs?', ['toys/bucket=(hink)', 'toys/dice=(tärning)', ROPE]),
    P('Vi ska spela fotboll. Vad behövs?', ['toys/ball=(boll)', ROPE, 'toys/bucket=(hink)']),
    Y('När jag lär ut en lek säger jag vad man gör först.', true),
    Y('Den som ska lära sig leken måste redan kunna den.', false),
    Y('Reglerna är lika för alla som är med.', true),
    Y('Det är bra att visa hur man gör medan man berättar.', true),
    Y('I kurragömma gömmer sig alla och ingen letar.', false),
    Y('Man får gömma sig bakom en låst dörr.', false),
    Y('I kurragömma blundar den som räknar.', true),
  ] },
  'K-879': { items: [
    P('Vi ska handla och vill inte glömma något. Vad skriver vi?', [LIST, CARD, SIGN]),
    P('Mormor fyller år. Vad skriver vi till henne?', [CARD, SIGN, LIST]),
    P('Bänken är nymålad. Ingen får sätta sig. Vad skriver vi?', [SIGN, LIST, CARD]),
    P('Vi skriver en lista till badet. Vad ska stå på den?', ['clothing/swimsuit=(baddräkt)', 'clothing/snow_boots=(vinterskor)', 'classroom/ruler=(linjal)']),
    P('Vi skriver en lista till affären. Vad kan stå på den?', ['breakfast/milk=(mjölk)', MANE, 'camping/rock=(sten)']),
    P('Vad skriver man med?', ['classroom/pencil=(blyertspenna)', 'classroom/scissors=(sax)', 'classroom/glue=(lim)']),
    Y('En lista hjälper oss att komma ihåg.', true, LIST),
    Y('Man kan rita på listan om man inte kan skriva ordet än.', true),
    Y('Bara vuxna får skriva brev.', false),
    Y('Ett kort kan göra någon glad.', true, CARD),
    Y('Skriver jag mitt namn på kortet vet mormor vem det kommer från.', true, CARD),
    Y('En skylt skriver man så att ingen kan se den.', false, SIGN),
  ] },
  'K-919': { items: [
    S('”Jag gillar boken för att den är rolig.”', 'Barnet säger varför det gillar boken.', true),
    S('”Det här är min favoritbok.”', 'Barnet säger varför det gillar boken.', false),
    S('”Jag valde den för att bilderna är fina.”', 'Barnet säger varför det gillar boken.', true),
    S('”Boken har en röd framsida.”', 'Barnet säger varför det gillar boken.', false),
    S('”Jag gillar den för att den är spännande.”', 'Barnet säger varför det gillar boken.', true),
    S('”Jag har läst boken tre gånger.”', 'Barnet säger varför det gillar boken.', false),
    S('”Jag tycker om den, för jag får lära mig om dinosaurier.”', 'Barnet säger varför det gillar boken.', true),
    S('”Boken ligger i min väska.”', 'Barnet säger varför det gillar boken.', false),
    S('”Den är bäst, för katten hittar på så mycket bus.”', 'Barnet säger varför det gillar boken.', true),
    S('”Min bok handlar om en hund.”', 'Barnet säger varför det gillar boken.', false),
    Y('Två barn får tycka olika om samma bok.', true),
    Y('Alla måste gilla samma bok.', false),
  ] },

  /* ------------------------------------------------ matematik */
  'K-087': { items: [
    P('Vilken cirkel är delad på mitten?', [cut(CIRC, 'M50 10 V90', '(cirkel delad på mitten)'), cut(CIRC, 'M72 17 V83', '(cirkel med en stor och en liten del)'), cut(CIRC, 'M28 17 V83', '(cirkel med en liten och en stor del)')]),
    P('Vilken kvadrat är delad på mitten?', [cut(SQ, 'M12 50 H88', '(kvadrat delad på mitten)'), cut(SQ, 'M12 30 H88', '(kvadrat med olika stora delar)'), cut(SQ, 'M12 72 H88', '(kvadrat med olika stora delar, strecket långt ner)')]),
    P('Vilken kvadrat är delad på mitten?', [cut(SQ, 'M12 12 L88 88', '(kvadrat delad från hörn till hörn)'), cut(SQ, 'M12 12 L88 45', '(kvadrat med ett snett streck, olika stora delar)'), cut(SQ, 'M66 12 V88', '(kvadrat med en stor och en liten del)')]),
    P('Vilken rektangel är delad på mitten?', [cut(RECT, 'M50 26 V74', '(rektangel delad på mitten)'), cut(RECT, 'M30 26 V74', '(rektangel med en liten och en stor del)'), cut(RECT, 'M72 26 V74', '(rektangel med en stor och en liten del)')]),
    P('Vilken oval har två lika stora delar?', [cut(OVAL, 'M6 50 H94', '(oval delad på mitten)'), cut(OVAL, 'M22 28 V72', '(oval med en liten och en stor del)'), cut(OVAL, 'M12 36 H88', '(oval med olika stora delar)')]),
    P('Vilken bild visar en halv cirkel?', [svg(`<path d="M50 10 A40 40 0 0 1 50 90 Z" ${F}/>`, '(halv cirkel)'), svg(CIRC, '(hel cirkel)'), svg(`<path d="M30 70 L30 20 A50 50 0 0 1 80 70 Z" ${F}/>`, '(fjärdedels cirkel)')]),
    P('Vilken bild visar en hel cirkel?', [svg(CIRC, '(hel cirkel)'), svg(`<path d="M50 10 A40 40 0 0 0 50 90 Z" ${F}/>`, '(halv cirkel)'), svg(`<path d="M10 62 A40 40 0 0 1 90 62 Z" ${F}/>`, '(halv cirkel, den runda sidan uppåt)')]),
    Y('Den här figuren är delad i två lika stora delar.', true, cut(SQ, 'M50 12 V88', '(kvadrat delad på mitten)')),
    Y('Den här figuren är delad i två lika stora delar.', false, cut(RECT, 'M24 26 V74', '(rektangel med olika stora delar)')),
    Y('Två halvor blir en hel.', true),
    Y('Delar man något på mitten blir den ena delen alltid störst.', false),
    Y('Vi delar en macka på mitten. Då får vi två halvor.', true),
  ] },

  /* ------------------------------------------------ NO */
  'K-097': { items: [
    P('Vad lyser på dagen och ger oss värme?', [SOL, MANE, STARS]),
    P('Var bor vi?', [JORD, MANE, SOL]),
    P('Vad går runt jorden?', [MANE, SOL, STARS]),
    P('På natten ser vi många små, ljusa prickar på himlen. Vad är det?', [STARS, JORD, SOL]),
    P('Vad har både land och hav?', [JORD, SOL, MANE]),
    P('Vad får vi aldrig titta rakt på?', [SOL, MANE, STARS]),
    Y('Solen är en stjärna.', true, SOL),
    Y('Månen lyser själv, precis som solen.', false, MANE),
    Y('Jorden är rund som en boll.', true, JORD),
    Y('Ibland kan man se månen på dagen.', true, MANE),
    Y('Jorden är större än solen.', false),
    Y('Stjärnorna är mycket, mycket långt borta.', true, STARS),
  ] },
  'K-098': { items: [
    P('Vilken måne är alldeles rund?', [FULL, HALF, THIN]),
    P('Vilken måne ser ut som en smal båge?', [THIN, FULL, HALF]),
    P('Vilken bild visar en halv måne?', [HALF, THIN, FULL]),
    P('Månen ser större ut för varje kväll. Vilken bild kommer sist?', [FULL, THIN, HALF]),
    P('Månen ser större ut för varje kväll. Vilken bild kommer först?', [THIN, HALF, FULL]),
    P('I kväll är himlen full av moln och månen syns inte. Vad ritar barnet i dagboken?', ['weather/cloudy=(moln)', SOL, FULL]),
    Y('Månen ser likadan ut varje kväll.', false),
    Y('Det är samma måne, fast den ser olika ut.', true),
    Y('Ljuset som vi ser på månen kommer från solen.', true),
    Y('I dagboken skriver vi vilken dag vi tittade.', true),
    Y('Man ska rita en måne i dagboken också när man inte har tittat.', false),
    Y('En del kvällar syns bara en smal bit av månen.', true, THIN),
  ] },
  'K-099': { items: [
    P('Vilken sula halkar minst på isen?', [RIBBED, SMOOTH]),
    P('Vilken sula är alldeles slät?', [SMOOTH, RIBBED]),
    P('Det är is på vägen. Vilka skor passar bäst?', ['clothing/snow_boots=(vinterskor)', 'clothing/slippers=(tofflor)', 'clothing/flip-flops=(badsandaler)']),
    P('Isen är hal. Vad går bra att göra på den?', ['winter/skating=(åka skridskor)', 'activities/running=(springa)', 'toys/bicycle=(cykla)']),
    P('På vilken sak vill vi att det glider lätt?', ['winter/sled=(pulka)', 'tools/ladder=(stege)', 'classroom/chair=(stol)']),
    Y('Klossen glider längre på en blank bricka än på en filt.', true),
    Y('Sandpapper känns halt.', false),
    Y('Ett strävt golv bromsar.', true),
    Y('Vi puttar lika hårt varje gång. Då kan vi jämföra.', true),
    Y('Det är lättare att halka på is än på en matta.', true),
    Y('I sockor på ett blankt golv kan man aldrig halka.', false, 'accessories/sock'),
    Y('På vintern är det bäst med en alldeles slät sula.', false, SMOOTH),
  ] },
  'K-102': { items: [
    P('Vad blåser du i så att andra hör dig?', ['accessories/whistle=(visselpipa)', 'clothing/beanie=(mössa)', 'classroom/lunchbox=(matlåda)']),
    P('Du har tappat bort gruppen i skogen. Vad stannar du vid?', ['camping/pine_tree=(träd)', 'camping/lake=(sjö)', 'vehicles/car=(bil)']),
    P('Vad tar du på dig så att du inte fryser?', ['clothing/beanie=(mössa)', 'accessories/whistle=(visselpipa)', 'classroom/lunchbox=(matlåda)']),
    P('Vem syns bäst i skogen?', ['art:barn-vast=(barn i reflexväst)', 'art:barn-morkt=(barn i mörka kläder)']),
    P('Vad är bra att ha i ryggsäcken om du blir hungrig?', ['classroom/lunchbox=(matlåda)', 'toys/ball=(boll)', 'accessories/whistle=(visselpipa)']),
    P('Vi packar till skogen. Vad kan vi lämna hemma?', ['toys/robot=(robot)', 'classroom/lunchbox=(matlåda)', 'accessories/whistle=(visselpipa)']),
    Y('Går jag vilse i skogen stannar jag där jag är.', true),
    Y('Om man går vilse ska man springa åt alla håll och leta.', false),
    Y('De vuxna blir arga på den som har gått vilse.', false),
    Y('Man kan hålla om ett träd medan man väntar.', true, 'camping/pine_tree'),
    Y('När någon ropar mitt namn i skogen svarar jag.', true),
    Y('Om man går vilse ska man vänta nere vid vattnet.', false, 'camping/lake'),
  ] },

  /* ------------------------------------------------ SO */
  'K-103': { items: [
    S('”Pojkar får inte leka med dockor.”', 'Är det rättvist att säga så?', false),
    S('”Alla får bygga med klossarna.”', 'Är det rättvist att säga så?', true),
    S('”Blått är bara för pojkar.”', 'Är det rättvist att säga så?', false),
    S('”Alla får ha långt hår om de vill.”', 'Är det rättvist att säga så?', true),
    S('”Flickor kan inte spela fotboll.”', 'Är det rättvist att säga så?', false),
    S('”Du får välja vilken färg du vill.”', 'Är det rättvist att säga så?', true),
    S('”Bara pojkar får vara riddare.”', 'Är det rättvist att säga så?', false),
    S('”Både flickor och pojkar får bli brandmän.”', 'Är det rättvist att säga så?', true),
    S('”Du får inte ha klänning, för du är en pojke.”', 'Är det rättvist att säga så?', false),
    S('”Den som är rädd får säga det, vem man än är.”', 'Är det rättvist att säga så?', true),
    S('”Bilarna är bara till för pojkarna.”', 'Är det rättvist att säga så?', false),
    S('”Alla som vill får vara med och baka.”', 'Är det rättvist att säga så?', true),
  ] },
  'K-104': { items: [
    P('Vilken bild visar samernas flagga?', [SAMI, SVERIGE, FINLAND]),
    P('Den röda delen av ringen i flaggan är något på himlen. Vad?', [SOL, MANE, STARS]),
    P('Den blå delen av ringen i flaggan är något på himlen. Vad?', [MANE, SOL, STARS]),
    P('Den 6 februari är samernas nationaldag. Vilket kalenderblad är det?', [cal(6, 'FEBRUARI'), cal(13, 'DECEMBER'), cal(24, 'DECEMBER')]),
    P('Vilken färg finns inte i samernas flagga?', [disc('#8E44AD', '(lila)'), disc('#D52B1E', '(röd)'), disc('#007229', '(grön)')]),
    Y('Samerna är ett urfolk.', true),
    Y('Samerna bor bara i Sverige.', false),
    Y('Samernas flagga har en ring.', true, SAMI),
    Y('Buoris betyder hej på lulesamiska.', true),
    Y('Samernas nationaldag firas mitt i sommaren.', false),
    Y('Samernas flagga har fyra färger.', true, SAMI),
    Y('Samerna har egna språk.', true),
  ] },
  'K-105': { items: [
    P('Vad fanns inte när mormor var liten?', ['sym:mobil=(mobiltelefon)', 'toys/ball=(boll)', 'classroom/book=(bok)']),
    P('Hur ringde man hemifrån när mormor var liten?', ['around the house/telephone=(telefon med sladd)', 'sym:mobil=(mobiltelefon)', 'classroom/tablet=(surfplatta)']),
    P('Vad på torget kan vara äldre än mormor?', ['art:kirche=(kyrkan)', 'sym:mobil=(mobiltelefonen)', 'bakery/bun=(bullen)']),
    P('Vem kan berätta hur det var här för länge sedan?', [{ who: ['elder', 'f'], w: '(en gammal människa)' }, { who: ['child', 'm'], w: '(ett barn)' }]),
    Y('Allt på vår ort ser likadant ut som när mormor var liten.', false),
    Y('Ett gammalt träd kan stå kvar på samma plats.', true, 'camping/pine_tree'),
    Y('En gammal bild visar hur det såg ut förr.', true),
    Y('När mormor var liten hade alla barn mobiltelefon.', false, 'sym:mobil'),
    Y('Vi kan fråga en äldre person hur det var förr.', true),
    Y('Där det står hus i dag kan det ha varit en äng förr.', true),
    Y('Förr fanns det inga barn på vår ort.', false),
    Y('På en ort ändras en del, och en del finns kvar.', true),
  ] },
  'K-373': { items: [
    P('Vilken lampa lyser när bilarna ska stå stilla?', [RED, GREEN]),
    P('Vilken lampa lyser när bilarna får köra?', [GREEN, RED, YELLOW]),
    P('Vilken gubbe säger att du ska vänta?', [STILL, WALK]),
    P('Vilken gubbe säger att du får gå när du har sett dig för?', [WALK, STILL]),
    P('Vilket trafikljus lyser rött?', [RED, YELLOW, GREEN]),
    P('Vilket trafikljus lyser gult?', [YELLOW, GREEN, RED]),
    Y('Röd gubbe betyder: stå still.', true, STILL),
    Y('När gubben är grön behöver man inte se sig för.', false, WALK),
    Y('Jag tittar åt båda hållen innan jag går.', true),
    Y('Det är okej att springa över när gubben är röd.', false, STILL),
    Y('Den röda lampan sitter överst.', true, RED),
    Y('Det är bra att gå över gatan där det finns ett trafikljus.', true),
  ] },
  'K-779': { items: [
    P('Vad äter man soppa med?', ['kitchen tools/spoon=(sked)', 'kitchen tools/fork=(gaffel)', 'kitchen tools/knife=(kniv)']),
    P('Vilken bild visar en gaffel?', ['kitchen tools/fork=(gaffel)', 'kitchen tools/spoon=(sked)', 'kitchen tools/knife=(kniv)']),
    P('Vad äter man lättast med sked?', ['breakfast/yoghurt=(yoghurt)', 'breakfast/apple=(äpple)', 'bakery/cookie=(kaka)']),
    P('Vad äter de flesta med fingrarna?', ['breakfast/apple=(äpple)', 'breakfast/porridge=(gröt)', 'breakfast/yoghurt=(yoghurt)']),
    P('Vad häller vi mjölken i?', ['kitchen tools/glass=(glas)', 'kitchen tools/plate=(tallrik)', 'kitchen tools/fork=(gaffel)']),
    Y('Alla familjer i världen äter med samma saker.', false),
    Y('En del familjer äter med pinnar.', true),
    Y('Det är fel att äta med fingrarna, var man än bor.', false),
    Y('Vi tvättar händerna innan vi äter.', true),
    Y('Samma mat kan ätas på olika sätt i olika familjer.', true),
    Y('En majskolv kan man hålla i händerna.', true),
    Y('Det är okej att skratta åt hur någon annan äter.', false),
  ] },
});
