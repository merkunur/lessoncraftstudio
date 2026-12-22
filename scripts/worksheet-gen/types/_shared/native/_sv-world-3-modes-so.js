/**
 * _sv-world-3-modes-so.js: the 29 modes of batch sv-world-3 in SO (årskurs 3): history, myths, rights and democracy, traffic,
 * safety, geography, economy, feelings and feasts. Every mode is a page() of _sv-world-3-kit.js: the parts of its three levels
 * and what "Till läraren" says. make(bank, K): another language can print the same tasks with its own bank.
 */
'use strict';
const X = require('./_sv-world-3-art2.js');
function make(B, K) {
  const { page, W } = K, M = {}, S2 = 'Stämmer det? Kryssa.', KR = 'Svara på frågorna. Kryssa.', LT = 'Leta i texten. Kryssa.';
  const mid = (html) => `<div style="display:flex;justify-content:center;width:${W}px">${html}</div>`;
  const BRIS = 'Den som behöver prata kan gå till en vuxen på skolan eller ringa Bris, 116 111.';

  /* ------------------------------------------------------------ historia */
  M.kallor = page('kallor', (g, b = B.KALLOR) => ({
    how: { 1: 'Titta på bilderna och prata om vad varje sak kan berätta. Eleverna drar streck och kryssar.', 2: 'Prata om skillnaden: några källor är från den tiden, andra är gjorda långt senare. Eleverna arbetar i par.', 3: 'Läs sägnen och forskningen högt. Eleverna kryssar och skriver.' },
    know: 'En källa från den tid man undersöker ligger närmast det som hände. En ny bok kan ändå vara bra, för den bygger ofta på många källor. Sägner är också värdefulla: de berättar hur människor tänkte.',
    key: { 3: 'Skrivuppgiften: till exempel att jättar inte finns och att forskare har undersökt stenens bergart. Sägnen berättar i stället hur människor tänkte.' },
    1: () => [g.match('Vad kan källan berätta? Dra streck.', b.berattar, 4, { lw: 290, rw: 330, min: 62, max: 80 }), g.tf(S2, b, 4)],
    2: () => [g.sort('Är källan från den tiden eller gjord senare? Kryssa.', ['från den tiden', 'gjord senare'], [b.tid, b.senare], 6, { colW: 120 }), g.ask(KR, b.fraga, 3)],
    3: () => [g.text('Två förklaringar till samma sten.', b.text, { art: 'flyttblock' }), g.sort('Sägen eller forskning? Kryssa.', ['sägen', 'forskning'], [b.sagen, b.forsk], 5, { colW: 110 }), g.write('Hur vet vi vilken förklaring som stämmer?', 2)],
  }));
  M.artionde = page('artionde', (g, b = B.ARTIONDE) => {
    const [i0, i1, i2, i3] = g.nth([[0, 2, 4, 6], [1, 3, 5, 6], [0, 3, 4, 6], [1, 2, 4, 6], [1, 3, 4, 5]]), ev = [i0, i1, i2, i3].map((i) => b.h[i]), dec = (y) => `${Math.floor(y / 10) * 10}-talet`;
    const line = (n, letters, h) => g.spots('Titta på tidslinjen.', (L) => X.timeline(W, ev.slice(0, n).map((e, i) => ({ y: e[0], s: L['e' + i] })), 104), 106, 'Vilken bokstav har händelsen på tidslinjen? Skriv.', ev.slice(0, n).map((e, i) => ({ id: 'e' + i, text: `${e[0]}: ${e[1]}`, short: String(e[0]) })), { cols: 1, ...h });
    const wr = (y) => [dec(y - 10), dec(y + 10)], D = ev.filter(([y]) => y % 100 > 9).map(([y]) => ({ q: `Vilket årtionde hör ${y} till?`, a: dec(y), w: wr(y) }));
    const df = (p, q) => ({ q: `Hur många år är det mellan ${p[0]} och ${q[0]}?`, a: String(q[0] - p[0]), unit: 'år' }), N3 = [df(ev[0], ev[1]), df(ev[1], ev[3]), df(ev[2], ev[3]), df(ev[0], ev[3])];
    return { how: { 1: 'Titta på tidslinjen. Ett steg är tio år. Eleverna skriver bokstäverna och kryssar.', 2: 'Repetera orden årtionde, århundrade och årtusende. Eleverna räknar mellanrummen på tidslinjen.', 3: 'Eleverna räknar själva och ritar en egen tidslinje. De väljer själva vad de vill visa.' }, words: ev.map((e) => String(e[0])),
      know: '1900-talet kan betyda hela århundradet, åren 1900–1999. 1960-talet är ett årtionde, åren 1960–1969.', safe: { 3: 'Säg att tidslinjen kan handla om skolan, orten eller ett intresse. Ingen måste berätta om sin familj.' },
      1: () => [...line(4, 1, { min: 40, max: 52 }), g.ask('Leta på tidslinjen. Kryssa.', D, 3)],
      2: () => [...line(3, 1, { min: 38, max: 46 }), g.gaps('Skriv rätt ord.', b.ord, 3, { extra: ['timme'] }), g.raw.nums('Räkna.', N3.slice(0, 1))],
      3: () => [g.art('', () => X.timeline(W, ev.map((e) => ({ y: e[0], t: e[2] })), 104), { min: 106 }), g.raw.nums('Räkna.', N3.slice(1)), g.tf(S2, b, 2, { min: 36 }), g.draw('Rita en egen tidslinje med minst fyra händelser. Skriv årtalen.', '', { min: 150, max: 220 })] }; });
  M.dosar = page('dosar', (g, b = B.DOSAR) => ({
    how: { 1: 'Läs texten tillsammans. Eleverna kryssar vad som stämmer.', 2: 'Titta på bilden av en gånggrift, uppskuren från sidan. Eleverna skriver bokstäverna och svarar.', 3: 'Eleverna läser själva. Prata om vad fynd kan visa och vad vi bara kan gissa.' },
    know: 'De flesta dösarna ligger i Skåne och Bohuslän, de flesta gånggrifterna på Falbygden i Västergötland. I Rössbergagånggriften låg minst 128 människor. Vad skålgroparna på takstenarna var till för vet ingen säkert.', safe: 'Prata lugnt om döden. En elev kan ha förlorat någon nära.',
    key: { 3: 'Skrivuppgiften: till exempel att många måste hjälpas åt för att flytta stenarna, och att de brydde sig om sina döda.' },
    1: () => [g.art('En dös.', () => mid(X.dolmen(230)), { min: 150 }), g.text('Läs.', b.text.slice(0, 2)), g.tf(S2, b, 5)],
    2: () => [g.text('Läs.', b.text.slice(1)), ...g.spots('En gånggrift från sidan.', (L) => X.grave(520, L), 196, 'Vilken bokstav har delen? Skriv.', b.del, { min: 40, max: 46 }), g.ask(KR, b.fraga, 1)],
    3: () => [g.text('Läs.', b.text), g.sort('Vet vi det av fynden eller gissar vi? Kryssa.', ['vi vet', 'vi gissar'], [b.vet, b.gissar], 6), g.write('Vad berättar gravarna om människorna som byggde dem?', 3)],
  }));
  M.amerika = page('amerika', (g, b = B.AMERIKA) => ({
    how: { 1: 'Läs texten högt. Eleverna skriver siffrorna och kryssar.', 2: 'Läs om skälen att flytta. Något drev bort människorna från Sverige och något lockade i Amerika.', 3: 'Eleverna läser brevet i par. Anna är påhittad, men så kunde ett brev låta. Sedan skriver de svaret.' },
    know: 'Mellan 1851 och 1910 utvandrade nästan 1,2 miljoner människor från Sverige, de flesta till USA (SCB). SCB räknar 116 107 invandrare från Amerika 1871–1910, ofta svenskar som kom tillbaka. Marken som nybyggarna fick hade tagits från urfolken.', safe: 'Några elever kan själva ha flyttat från ett annat land. De får berätta om de vill, men ingen ska behöva.',
    key: { 3: 'Skrivuppgiften: brevet ska svara på något som Anna skriver och berätta något hemifrån.' },
    1: () => [g.text('Läs.', b.text.slice(0, 2), { osc: 'angbat' }), g.steps('Resan till Minnesota. Skriv 1 till 5.', b.vag, { min: 38, max: 48 }), g.tf(S2, b.tf1, 3)],
    2: () => [g.text('Läs.', b.text), g.sort('Varför flyttade de? Kryssa.', ['bort från Sverige', 'lockade i Amerika'], [b.bort, b.dit], 6, { colW: 120 }), g.tf(S2, b.tf2, 2)],
    3: () => [g.text('Brev från Anna.', b.brev, { own: 'k-brev' }), g.ask('Leta i brevet. Kryssa.', b.fraga, 3), g.write('Du är Annas syster i Sverige. Skriv ett svar.', 5, { start: 'Kära Anna!' })],
  }));
  /* ------------------------------------------------------------ myter och berättelser */
  M.skapelse = page('skapelse', (g, b = B.SKAPELSE) => ({
    how: { 1: 'Läs den nordiska berättelsen högt två gånger. Eleverna skriver siffrorna och kryssar.', 2: 'Läs båda berättelserna. Eleverna sorterar och svarar i par.', 3: 'Eleverna läser själva och jämför berättelserna. Samla likheterna på tavlan.' },
    know: 'Så berättade människor i Norden före kristendomen och i Grekland för mer än två tusen år sedan. Många religioner har egna berättelser om hur världen blev till. Berättelserna jämförs, men ingen av dem betygsätts.', key: { 3: 'Tabellen: i början Ginnungagap / Kaos; människorna av två träd / av lera. Lika: i början finns ett tomrum, världen kommer före människorna, och människorna görs av något som finns i naturen.' },
    1: () => [g.text('Läs eller lyssna.', b.nord, { osc: 'askembla' }), g.steps('Vad händer? Skriv 1 till 5.', b.stegN.map((x) => (Array.isArray(x) ? x[1] : x)), { min: 38, max: 50 }), g.tf(S2, { ja: b.ja.filter((x) => !/Prometheus|Gaia|Uranos/.test(x)).concat(['Is och eld möttes i gapet.', 'Ymer var en jätte.']), nej: ['Ask och Embla gjordes av lera.', 'Ymer var en liten fågel.', 'Oden var ensam, utan bröder.', 'Träden stod på ett berg.'] }, 3)],
    2: () => [g.text('Läs.', [b.nord, b.grek]), g.sort('Nordisk eller grekisk? Kryssa.', ['nordisk', 'grekisk'], [b.n, b.g], 5), g.ask(KR, b.fraga, 1)],
    3: () => [g.text('Läs.', [b.nord, b.grek]), g.form('Jämför berättelserna. Skriv.', ['', 'Norden', 'Grekland'], ['I början', 'Människorna görs av'], { rh: 42, w0: 190 }), g.tf(S2, b, 2, { min: 36 }), g.write('Vad är lika i berättelserna?', 2)],
  }));
  M.tor = page('tor', (g, b = B.TOR) => ({
    how: { 1: 'Läs berättelsen högt. Spela gärna upp festen. Eleverna skriver siffrorna.', 2: 'Eleverna läser i par, kryssar och drar streck mellan dagen och guden.', 3: 'Eleverna läser själva och skriver. Prata om hur listen hjälpte.' },
    know: 'Berättelsen heter Trymskvädet. Fyra veckodagar har namn efter gudar: tisdag, onsdag, torsdag och fredag. För fredag nämns både Frigg och Freja. I kvädet är det Heimdall som hittar på att Tor ska klä sig till brud.', key: { 3: 'Skrivuppgiften: till exempel att Trym aldrig hade släppt in Tor, men en brud fick komma nära hammaren.' },
    1: () => [g.text('Läs eller lyssna.', b.text, { own: 'hammare' }), g.raw.steps('Vad händer? Skriv 1 till 4.', [0, 1, 3, 5].map((i) => b.steg[i]), K.perm(4, g.ctx, 'tor1'), { min: 38, max: 48 }), g.tf(S2, b, 3)],
    2: () => [g.text('Läs.', b.text), g.match('Vem har gett dagen sitt namn? Dra streck.', b.dag, 4, { lw: 200, rw: 250, min: 38, max: 44 }), g.ask(LT, b.fraga.slice(0, 4), 2)],
    3: () => [g.text('Läs.', b.text), g.steps('Vad händer? Skriv 1 till 6.', b.steg, { min: 36, max: 40 }), g.write('Varför fungerade planen? Skriv.', 2)],
  }));
  M.ikaros = page('ikaros', (g, b = B.IKAROS) => ({
    how: { 1: 'Läs berättelsen högt. Eleverna skriver siffrorna och kryssar.', 2: 'Eleverna läser i par, skriver orden och svarar på frågorna.', 3: 'Eleverna läser själva. Prata om vad ordet lagom betyder i berättelsen och i vardagen.' },
    know: 'Myten är från det gamla Grekland. En del av havet där kallas Ikariska havet. Myter förklarar och lär ut något, men de berättar inte vad som har hänt på riktigt.', safe: 'Berättelsen slutar med att Ikaros dör. Stanna inte vid det, utan prata om varningen och om hur glad han var.', key: { 3: 'Skrivuppgiften: exemplet ska visa vad som är för mycket, för lite och lagom.' },
    1: () => [g.text('Läs eller lyssna.', b.text, { osc: 'ikaros' }), g.steps('Vad händer? Skriv 1 till 5.', b.steg, { min: 38, max: 48 }), g.tf(S2, b, 3)],
    2: () => [g.text('Läs.', b.text), g.gaps('Skriv rätt ord.', b.ord, 4), g.ask(LT, b.fraga, 2)],
    3: () => [g.text('Läs.', b.text), g.ask(LT, b.fraga.filter((x) => !/Varför flög/.test(x[0])), 2), g.form('När är något för lite, lagom och för mycket? Skriv ett eget exempel.', ['', 'för lite', 'lagom', 'för mycket'], ['Ikaros', 'mitt exempel'], { rh: 48, w0: 140 }), g.write('Varför lyssnade inte Ikaros på varningen?', 2)],
  }));
  M.samarier = page('samarier', (g, b = B.SAMAR) => ({
    how: { 1: 'Läs berättelsen högt. Eleverna skriver siffrorna och kryssar vem som hjälpte.', 2: 'Eleverna läser i par. Prata om vad ordet barmhärtig betyder.', 3: 'Läs berättelsen. Grupperna flyttar den till skolgården och skriver vad som händer.' },
    know: 'Berättelsen står i Lukasevangeliet i Bibeln. Den är en liknelse som Jesus berättade. Prästen och leviten står inte för judar i allmänhet: Jesus och hans lyssnare var själva judar. Poängen är att hjälp kan komma från den man inte väntar sig.', safe: `Prata inte om vilka elever i klassen som hjälper eller inte. ${BRIS}`,
    key: { 3: 'Skrivuppgiften: ' + g.nth(b.skolsvar) }, words: [g.nth(b.skol)],
    1: () => [g.text('Läs eller lyssna.', b.text, { osc: 'samarier' }), g.steps('Vad händer? Skriv 1 till 5.', b.steg, { min: 36, max: 44 }), g.tf(S2, b, 3)],
    2: () => [g.text('Läs.', b.text), g.ask(KR, b.fraga, 3), g.tf(S2, b, 2)],
    3: () => [g.text('Läs.', b.text), g.ask(KR, b.fraga, 1), g.text('Nu händer det på en skola.', g.nth(b.skol)), g.write('Vem stannar? Vad säger och gör hon eller han? Skriv.', 4)],
  }));
  /* ------------------------------------------------------------ rättigheter och demokrati */
  M.barnkonvention = page('barnkonvention', (g, b = B.BARN) => ({
    how: { 1: 'Prata om skillnaden: en rättighet ska alla barn ha, en önskan kan man få eller inte få.', 2: 'Eleverna drar streck mellan rättigheten och exemplet och svarar på frågorna.', 3: 'Eleverna läser om olika barn och kryssar vilken rättighet det gäller. Sedan skriver de.' },
    know: 'Barnkonventionen är svensk lag sedan den 1 januari 2020. Den har 54 artiklar. Barn är alla som inte har fyllt 18 år.', safe: `Använd de påhittade exemplen. Be ingen elev berätta om sig själv inför klassen. ${BRIS}`, key: { 3: 'Skrivuppgiften: skälet ska säga vad som händer med ett barn om rättigheten inte finns.' },
    1: () => [g.sort('Rättighet eller önskan? Kryssa.', ['rättighet', 'önskan'], [b.ratt, b.onskan], 6, { min: 54, max: 66 }), g.tf(S2, b, 3)],
    2: () => [g.match('Vilken rättighet är det? Dra streck.', b.ex, 5, { lw: 250, rw: 350, min: 54, max: 64 }), g.ask(KR, b.fraga.slice(0, 2).concat(b.fraga.slice(2)), 2)],
    3: () => [g.ask('Vilken rättighet gäller det? Kryssa.', b.fraga.slice(2), 2), g.tf(S2, b, 4), g.write('Välj en rättighet. Varför behövs den?', 3)],
  }));
  M.manskliga = page('manskliga', (g, b = B.MANSK) => ({
    how: { 1: 'Läs texten tillsammans. Eleverna kryssar och drar streck.', 2: 'Eleverna läser i par och svarar. Slå gärna upp några av de 30 artiklarna.', 3: 'Eleverna arbetar själva. Prata om varför rättigheterna gäller alla, även den man inte håller med.' },
    know: 'FN betyder Förenta nationerna. Listan heter den allmänna förklaringen om de mänskliga rättigheterna. Den 10 december är FN:s dag för mänskliga rättigheter.', safe: 'Några elever kan ha varit med om krig. Håll dig till texten och ställ inga personliga frågor.', key: { 3: 'Skrivuppgiften: skälet ska säga vad som händer med någon som saknar rättigheten.' },
    1: () => [g.text('Läs.', b.text), g.match('Vilken rättighet är det? Dra streck.', b.ex, 4, { lw: 240, rw: 390, min: 42, max: 56 }), g.tf(S2, b, 3)],
    2: () => [g.text('Läs.', b.text), g.ask(KR, b.fraga, 2), g.match('Vilken rättighet är det? Dra streck.', b.ex, 5, { lw: 240, rw: 390, min: 40, max: 46 })],
    3: () => [g.text('Läs.', b.text), g.ask(KR, b.fraga.filter((x) => !/bara några/.test(x[0])), 2), g.tf(S2, b, 2), g.write('Välj en rättighet. Vad händer med den som inte har den?', 3)],
  }));
  M.riksdag = page('riksdag', (g, b = B.RIKSDAG) => ({
    how: { 1: 'Titta på bilderna. Eleverna drar streck och kryssar.', 2: 'Eleverna arbetar i par och kryssar vem som gör vad.', 3: 'Gå igenom hur en lag blir till. Klassen kan spela riksdag: några lämnar ett förslag och alla röstar.' },
    know: 'Riksdagen har 349 ledamöter som väljs vart fjärde år. Regeringen styr landet men måste ha riksdagens stöd. Kungen är statschef och har uppgifter vid ceremonier, men ingen politisk makt.', safe: 'Nämn inga partier och fråga inte hur någon röstar hemma.', key: { 3: 'Skrivuppgiften: till exempel att folket själva väljer vilka som bestämmer och kan byta ut dem i nästa val.' },
    1: () => [g.match('Vem gör vad? Dra streck.', b.bild, 3, { lw: 290, rw: 330, min: 92, max: 112 }), g.tf(S2, b, 4)],
    2: () => [g.sort('Vem gör det? Kryssa.', ['riksdagen', 'regeringen', 'kungen'], [b.riksdag, b.regering, b.kung], 6), g.ask(KR, b.fraga, 2)],
    3: () => [g.steps('Så blir en lag till. Skriv 1 till 4.', b.steg, { min: 38, max: 44 }), g.sort('Vem gör det? Kryssa.', ['riksdagen', 'regeringen', 'kungen'], [b.riksdag, b.regering, b.kung], 4, { size: [1, 2, 1] }), g.write('Varför är det bra att de som bestämmer är valda?', 3)],
  }));
  M.kommun = page('kommun', (g, b = B.KOMMUN) => ({
    how: { 1: 'Läs texten tillsammans. Eleverna kryssar vad kommunen ansvarar för.', 2: 'Eleverna följer ett förslag från elevrådet till ett färdigt beslut.', 3: 'Klassen väljer en sak på orten som kan bli bättre. Eleverna skriver ett förslag. Skicka gärna ett av breven på riktigt.' },
    know: 'Kommunen ansvarar för skola, förskola, äldreomsorg, sophämtning, vatten, bibliotek och räddningstjänst. Regionen ansvarar för sjukvården. Staten ansvarar för bland annat polisen.', key: { 3: 'Brevet ska ha ett förslag och minst ett skäl.' },
    1: () => [g.text('Läs.', b.text), g.sort('Vem ansvarar för det? Kryssa.', ['kommunen', 'någon annan'], [b.kom, b.annan], 6, { colW: 110 }), g.tf(S2, b, 2)],
    2: () => [g.text('', b.text, { osc: 'elevrad' }), g.steps('Från förslag till beslut. Skriv 1 till 5.', b.steg, { min: 38, max: 46 }), g.ask(KR, b.fraga, 2)],
    3: () => [g.sort('Vem ansvarar för det? Kryssa.', ['kommunen', 'någon annan'], [b.kom, b.annan], 4, { colW: 110 }), g.ask(KR, b.fraga, 1), g.write('Skriv ett förslag till politikerna i er kommun. Ge minst ett skäl.', 5, { start: 'Hej!' })],
  }));
  M.skatt = page('skatt', (g, b = B.SKATT) => { const bu = g.nth(b.budget), d = bu.map(([l, v]) => ({ lab: l, v })), hi = bu.slice().sort((p, q) => q[1] - p[1]), T = [{ q: 'Hur många av de 100 kronorna går till skolan och de äldre tillsammans?', a: String(bu[0][1] + bu[1][1]), unit: 'kronor' }, { q: `Hur mycket mer får ${bu[0][1] > bu[1][1] ? 'skolan än de äldre' : 'de äldre än skolan'}?`, a: String(Math.abs(bu[0][1] - bu[1][1])), unit: 'kronor' }];
    return { how: { 1: 'Läs texten tillsammans. Eleverna kryssar vad vi betalar gemensamt och vad man köper själv.', 2: 'En påhittad kommun delar 100 kronor. Eleverna färglägger staplarna och räknar.', 3: 'Grupperna får 100 låtsaskronor och bestämmer själva hur de ska användas. De skriver skäl.' },
      know: 'Kommunen, regionen och staten får pengar från skatten. Hur stor skatten är och vad den ska gå till är politiska frågor som människor tycker olika om. Siffrorna på bladet är påhittade.', safe: 'Fråga aldrig vad någons föräldrar tjänar eller arbetar med.', words: bu.map(([l, v]) => l + v), key: { 3: 'Summan i tabellen ska bli 100 kronor. Skälet ska säga vem som får hjälp av pengarna.' },
      1: () => [g.text('Läs.', b.text), g.sort('Hur betalas det? Kryssa.', ['med skatt', 'man köper själv'], [b.skatt, b.sjalv], 6, { colW: 120 }), g.tf(S2, b, 2)],
      2: () => [g.text('', b.text), g.table('En kommun delar 100 kronor så här.', ['Till', ...bu.map((x) => x[0])], [['kronor', ...bu.map((x) => String(x[1]))]], { w0: 110 }), g.bars('Färglägg staplarna. En ruta är tio kronor.', d, { step: 10, top: 60, min: 200, max: 260, unit: 'kronor' }), g.raw.nums('Räkna.', T)],
      3: () => [g.ask(KR, b.fraga, 2), g.form('Dela 100 kronor mellan fyra saker som ni tycker är viktigast.', ['Till vad?', 'kronor'], ['1', '2', '3', '4'], { rh: 44, w0: 440 }), g.write('Varför valde ni så? Skriv ett skäl.', 3)] }; });
  M.yttrande = page('yttrande', (g, b = B.YTTR) => { const q = g.nth(b.om);
    return { how: { 1: 'Läs meningarna högt. Eleverna kryssar vad som är en åsikt och vad som sårar eller hotar.', 2: 'Eleverna arbetar i par. Prata om skillnaden mellan att säga emot och att vara elak.', 3: 'Eleverna gör om en elak mening så att åsikten finns kvar men ingen blir sårad.' },
      know: 'Yttrandefriheten står i grundlagen. Man får kritisera beslut och personer med makt. Hot och hets mot folkgrupp är brott, också på nätet.', safe: `Hitta inte på meningar om någon i klassen. ${BRIS}`, words: [q], key: { 3: 'Skrivuppgiften: till exempel ”Jag tycker annorlunda, för att …”. Meningen ska handla om saken och inte om personen.' },
      1: () => [g.sort('Är det en åsikt, eller sårar eller hotar det? Kryssa.', ['en åsikt', 'sårar eller hotar'], [b.asikt, b.inte], 6, { colW: 120 }), g.tf(S2, b, 4)],
      2: () => [g.sort('Är det en åsikt, eller sårar eller hotar det? Kryssa.', ['en åsikt', 'sårar eller hotar'], [b.asikt, b.inte], 5, { colW: 120 }), g.ask(KR, b.fraga, 2)],
      3: () => [g.ask(KR, b.fraga, 2), g.write(`Någon skriver: ${q} Skriv om det så att åsikten finns kvar men ingen blir sårad.`, 2), g.write('Vad tycker du om skolgården? Ge ett skäl.', 3, { start: 'Jag tycker att' })] }; });
  M.minoriteter = page('minoriteter', (g, b = B.MINO) => ({
    how: { 1: 'Läs texten tillsammans. Eleverna letar upp språken i texten, drar streck och kryssar.', 2: 'Eleverna letar svaren i tabellen. Lyssna gärna på hur språken låter, till exempel hos Sveriges Radio.', 3: 'Eleverna läser själva. Slå upp minoritet.se tillsammans, en sida som Sametinget driver.' },
    know: 'De nationella minoriteterna är judar, romer, samer, sverigefinnar och tornedalingar. Uppgifterna kommer från minoritet.se och från lagen om nationella minoriteter och minoritetsspråk (2009:724). Tornedalingar räknas ofta tillsammans med kväner och lantalaiset.', safe: 'Peka aldrig ut en elev och fråga inte vem som hör till en minoritet. Den som vill berätta gör det själv.',
    key: { 3: 'Skrivuppgiften: till exempel att språket bär minnen, sånger och släktens berättelser, och att ett språk som ingen talar försvinner.' },
    1: () => [g.text('Läs.', [b.citat[0], b.vem]), g.match('Vilket språk hör till minoriteten? Dra streck.', b.sprak, 5, { lw: 250, rw: 250, min: 40, max: 48 }), g.tf(S2, b.tf1, 3)],
    2: () => [g.table('Sveriges fem nationella minoriteter.', ['Minoritet', 'Språk', 'Mer att veta'], g.take(b.rad, 5), { w0: 140 }), g.ask('Leta i tabellen. Kryssa.', b.fraga, 2), g.tf(S2, b.tf2, 3)],
    3: () => [g.text('Läs.', b.citat), g.table('', ['Minoritet', 'Språk', 'Mer att veta'], g.take(b.rad, 5), { w0: 140 }), g.write('Varför är det viktigt att få tala sitt språk?', 2)],
  }));
  M.forening = page('forening', (g, b = B.FOREN) => ({
    how: { 1: 'Titta på bilderna. Prata om vilka föreningar som finns på orten. Eleverna drar streck.', 2: 'Läs orden tillsammans. Eleverna skriver och kryssar.', 3: 'Eleverna startar en påhittad förening i par. Håll årsmöte i klassen och välj ordförande och kassör.' },
    know: 'Föreningar är vanliga i Sverige. En förening har stadgar, en vald styrelse och ett årsmöte där varje medlem har en röst. Många är ledare utan lön.', safe: 'Fråga inte vem som är med i en förening. Avgiften kan vara för hög för en familj.',
    1: () => [g.match('Vad gör föreningen? Dra streck.', b.vad, 5, { lw: 284, rw: 340, min: 56, max: 68 }), g.tf(S2, b, 3)],
    2: () => [g.gaps('Skriv rätt ord.', b.ord, 5), g.ask(KR, b.fraga, 3)],
    3: () => [g.ask(KR, b.fraga, 1), g.form('Starta en egen förening. Skriv.', ['', 'Vår förening'], ['Namn', 'Vad gör vi?', 'Vem är ordförande och kassör?', 'En regel i stadgarna'], { rh: 48, w0: 230 }), g.write('Skriv en inbjudan till det första mötet.', 4)],
  }));
  /* ------------------------------------------------------------ trafik och trygghet */
  M.cykel = page('cykel', (g, b = B.CYKEL) => ({
    how: { 1: 'Gå igenom skyltarna. Leta gärna efter dem på en promenad. Eleverna drar streck.', 2: 'Eleverna arbetar i par. Kontrollera sedan en cykel på skolgården med hjälp av meningarna.', 3: 'Öva på skolgården: titta bakåt, ge tecken, bromsa och sväng. Eleverna arbetar sedan med bladet.' },
    know: 'Till och med det år barnet fyller åtta får det cykla på gångbanan om det inte finns någon cykelbana. Sedan gäller cykelbanan eller vägen. Den som är under 15 år ska ha hjälm.', safe: 'Barn i årskurs 3 behöver en vuxen med sig i trafiken. Övningarna görs på en plats utan bilar.', key: { 3: 'Skrivuppgiften: till exempel titta bakåt i god tid, ge tecken, stanna om det kommer en bil, eller gå av och leda cykeln.' },
    1: () => [g.match('Vad betyder skylten? Dra streck.', b.skylt.map(([l, r]) => [{ f: l, text: '', key: b.skyltnamn[l.own.slice(2)] }, r]), 5, { lw: 130, rw: 440, min: 66, max: 80 }), g.tf(S2, b, 3)],
    2: () => [g.match('Vad betyder skylten? Dra streck.', b.skylt.map(([l, r]) => [{ f: l, text: '', key: b.skyltnamn[l.own.slice(2)] }, r]), 4, { lw: 120, rw: 440, min: 60, max: 68 }), g.ask('Vad gör du? Kryssa.', b.fraga, 1), g.tf(S2, b, 3)],
    3: () => [g.steps('Du ska svänga höger. Skriv 1 till 4.', b.steg, { min: 38, max: 46 }), g.ask('Vad gör du? Kryssa.', b.fraga, 2), g.write('Du ska svänga vänster över en gata. Hur gör du det säkert?', 3)],
  }));
  M.dodavinkeln = page('dodavinkeln', (g, b = B.DODA) => ({
    how: { 1: 'Titta på bilden uppifrån. De grå fälten är döda vinkeln, det som föraren inte ser. Eleverna skriver bokstäver och kryssar.', 2: 'Eleverna läser meningarna och avgör om föraren ser barnet.', 3: 'Bjud gärna in en förare med lastbil till skolgården. Eleverna får sitta i förarplatsen och se efter vad som syns.' },
    know: 'Föraren sitter högt och har speglar, men tätt framför, bakom och på höger sida finns platser som inte syns bra. När en lastbil svänger åt höger tar den stor plats.', safe: 'Stanna hellre och vänta än att gå eller cykla förbi. Också den som syns väntar tills lastbilen har svängt. En vuxen är med när ni är nära trafik.', key: { 3: 'Skrivuppgiften: rådet ska säga vad barnet gör, till exempel ”Vänta bakom lastbilen tills den har svängt”.' },
    1: () => [...g.spots('En lastbil ska svänga åt höger. De grå fälten är döda vinkeln.', (L) => X.lorry(560, L), 212, 'Vilken bokstav har barnet? Skriv.', b.plats, { min: 40, max: 48, n: 4 }), g.tf(S2, b, 3)],
    2: () => [g.art('En lastbil uppifrån. De grå fälten är döda vinkeln.', () => mid(X.lorry(480, {})), { min: 184 }), g.sort('Ser föraren dig? Kryssa.', ['nej, dold', 'ja, syns'], [b.dolt, b.syns], 5), g.ask('Vad gör du? Kryssa.', b.fraga, 1)],
    3: () => [g.ask('Vad gör du? Kryssa.', b.fraga, 3), g.sort('Ser föraren dig? Kryssa.', ['nej, dold', 'ja, syns'], [b.dolt, b.syns], 4), g.write('Skriv tre råd om lastbilar till ett yngre barn.', 3)],
  }));
  M.mobbning = page('mobbning', (g, b = B.MOBB) => ({
    how: { 1: 'Läs meningarna högt. Prata om vad som hjälper den som är utsatt. Exemplen är påhittade.', 2: 'Prata om skillnaden: ett bråk är mellan jämlika och tar slut, mobbning händer om och om igen mot samma person.', 3: 'Prata om nätet: samma regler gäller där. Eleverna svarar och skriver ett meddelande till en påhittad kompis.' },
    know: 'All personal ska motverka kränkningar och informera rektorn om dem som är allvarliga eller upprepas. De ska utredas skyndsamt och stoppas (skollagen 6 kap. 10 och 10 a §§, ny lydelse 1 augusti 2026). Barn- och elevombudet hjälper elever som inte får stöd av skolan.', safe: `Be ingen berätta inför klassen. Prata enskilt med den elev som verkar orolig. ${BRIS}`, key: { 3: 'Skrivuppgiften: meddelandet ska visa att kompisen inte är ensam och föreslå att de går till en vuxen tillsammans.' },
    1: () => [g.sort('Hjälper det den som är utsatt? Kryssa.', ['hjälper', 'hjälper inte'], [b.hjalper, b.inte], 6, { colW: 100 }), g.tf(S2, b, 4)],
    2: () => [g.sort('Bråk eller mobbning? Kryssa.', ['bråk', 'mobbning'], [b.brak, b.mobb], 5, { colW: 100 }), g.ask('Vad gör du? Kryssa.', b.fraga, 2)],
    3: () => [g.ask('Vad gör du? Kryssa.', b.fraga, 3), g.tf(S2, b, 2), g.write('Din kompis får elaka meddelanden på nätet. Skriv ett meddelande som hjälper.', 3)],
  }));
  /* ------------------------------------------------------------ geografi */
  M.skala = page('skala', (g, b = B.SKALA) => { const kt = g.nth(b.karta), P = Object.fromEntries(Object.entries(kt).map(([k, [x, y]]) => [k, { x, y, n: b.namn[k] }])), D = (k) => Math.abs(kt[k][0] - kt.hem[0]) + Math.abs(kt[k][1] - kt.hem[1]), ids = ['skola', 'bad', 'affar', 'bibl'], km = { 1: 1, 2: 2, 3: 5 }[g.lv], s = (k) => String(k);
    const rutor = ids.map((k) => ({ q: `Hur många rutor är det från hemmet till ${b.namn[k]}?`, a: s(D(k)), unit: D(k) === 1 ? 'ruta' : 'rutor' })), veg = ids.map((k) => ({ q: `Hur långt är det i verkligheten från hemmet till ${b.namn[k]}?`, a: s(D(k) * km), unit: 'km' })), far = ids.slice().sort((p, q) => D(q) - D(p)), both = { q: `Hur långt är det från ${b.namn[far[0]]} hem och sedan till ${b.namn[far[3]]}?`, a: s((D(far[0]) + D(far[3])) * km), unit: 'km' }, tur = { q: `Hur långt är det till ${b.namn[far[1]]} och hem igen?`, a: s(D(far[1]) * 2 * km), unit: 'km' };
    const mw = g.lv === 3 ? 510 : 540, map = (h) => g.art(h, () => mid(X.gridMap(mw, P, km)), { min: g.lv === 3 ? 288 : 304 }), o = K.perm(4, g.ctx, 'skala');
    return { how: { 1: 'Titta på kartan. En ruta är en kilometer. Eleverna räknar rutor längs vägen.', 2: 'En ruta är två kilometer. Eleverna räknar rutor och sedan kilometer.', 3: 'Eleverna räknar och ritar sedan klassrummet uppifrån på rutpapper. En ruta är en meter.' }, words: [String(g.no % 5)],
      know: 'Skalan 1:100 betyder att en centimeter på ritningen är en meter i verkligheten. På kartan på bladet räknar vi med rutor i stället.', safe: { 3: 'Mät med stegmått eller måttband. Gå lugnt mellan bänkarna.' },
      1: () => [map('Titta på kartan.'), g.raw.nums('Räkna rutor längs vägen.', [rutor[o[0]], veg[o[1]]]), g.tf(S2, b, 2, { min: 36 })],
      2: () => [map('Titta på kartan.'), g.raw.nums('Räkna rutorna. Hur långt är det?', [veg[o[0]], veg[o[1]], tur, both].slice(0, 4))],
      3: () => [map('Titta på kartan.'), g.raw.nums('Hur långt är det i verkligheten?', [g.no % 2 ? both : tur]), g.art('Rita klassrummet uppifrån. En ruta är en meter.', () => mid(X.squares(660, 186, 18)), { min: 186 })] }; });
  M.klimat = page('klimat', (g, b = B.KLIMAT) => { const R = K.perm(5, g.ctx, 'klimat').map((i) => b.rad[i]), nm = (r) => r[0].split(',')[0], by = (i, dir) => R.slice().sort((p, q) => dir * (q[i] - p[i])).map(nm), grader = (n) => String(n).replace('-', '−') + ' °C';
    const ta = (rows) => g.table('Så är klimatet på fem platser.', ['Plats', 'januari', 'juli', 'nederbörd på ett år'], rows.map((r) => [r[0], grader(r[1]), grader(r[2]), `${r[3] >= 1000 ? '2 110' : r[3]} mm`]), { w0: 200 });
    const three = (l, i = 0) => ({ a: l[0], w: [l[4 - i], l[2]] }), QS = [{ q: 'Var är det kallast i januari?', ...three(by(1, -1)) }, { q: 'Var regnar det mest?', ...three(by(3, 1)) }, { q: 'Var regnar det minst?', ...three(by(3, -1)) }, { q: 'Var är det nästan lika varmt i januari som i juli?', a: 'Singapore', w: ['Kiruna', 'Stockholm'] }, { q: 'Var är det varmast i juli?', ...three(by(2, 1)) }];
    const st = b.rad.slice(0, 3).map((r) => ({ lab: nm(r), v: r[2] })).concat([{ lab: 'Singapore', v: 28 }]), dif = b.rad.slice(0, 3).map((r) => ({ q: `Hur många grader varmare är det i juli än i januari i ${nm(r)}?`, a: String(r[2] - r[1]), unit: 'grader' }));
    return { how: { 1: 'Leta upp platserna på en jordglob. Eleverna drar streck och kryssar.', 2: 'Läs tabellen tillsammans, en rad i taget. Eleverna letar upp svaren.', 3: 'Eleverna läser tabellen själva, färglägger staplar och skriver.' },
      know: 'Siffrorna är medelvärden för flera år och avrundade. Nära ekvatorn står solen högt hela året. Därför är det varmt där. Nairobi ligger högt över havet och är därför svalare.', key: { 3: 'Skrivuppgiften: till exempel att husen, kläderna och det man odlar passar för klimatet.' }, words: R.map(nm),
      1: () => [g.match('Hur är klimatet? Dra streck.', b.para, 5, { lw: 240, rw: 380, min: 46, max: 60 }), g.tf(S2, b, 4)],
      2: () => [ta(R), g.raw.ask('Leta i tabellen. Kryssa.', K.Q(QS, 3, g.ctx, 'klimat2', 3)), g.tf(S2, b, 2, { min: 36 })],
      3: () => [ta(R), g.bars('Så varmt är det i juli. Avrunda och färglägg. En ruta är fem grader.', st.map((x) => ({ ...x, v: Math.round(x.v / 5) * 5 })), { step: 5, top: 30, min: 112, max: 220, unit: '°C' }), g.nums('Räkna.', dif, 1), g.write('Välj en plats. Hur märks klimatet i vardagen där?', 2)] }; });
  M.landskap = page('landskap', (g, b = B.LANDSKAP) => { const side = (H, n, h2, o = {}) => { const P = K.take(b.plats, n, g.ctx, 'natur' + g.lv), at = K.perm(n, g.ctx, 'naturb' + g.lv), L = {}; P.forEach((p, i) => { L[p.id] = 'ABCDEFGH'[at[i]]; });
      const rows = P.map((p) => ({ text: p.text, ans: L[p.id], short: p.short })), rh = Math.floor((H - 12) / n) - 6;
      return g.art(h2, () => `<div style="display:flex;gap:14px;width:${W}px;align-items:stretch"><div style="flex-shrink:0">${X.natur(H, L)}</div><div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:space-between">${rows.map((r, i) => K.K.card(`<div data-c3-item="b${i + 1}" data-c3-key="${r.ans}" style="flex-shrink:0">${K.N.S.numBox(36)}</div>${K.flexSent(r.text)}`, '100%', rh, '', 'display:flex;align-items:center;gap:10px;padding:0 12px;box-sizing:border-box;')).join('')}</div></div>`, { min: H + 4, key: rows.map((r) => `${r.short}: ${r.ans}`).join(' · '), words: rows.map((r) => r.text + r.ans) }); };
    return { how: { 1: 'Titta på kartan tillsammans. Eleverna skriver rätt bokstav vid varje plats.', 2: 'Eleverna läser av kartan och drar streck till hur naturen ser ut.', 3: 'Eleverna drar streck och förklarar hur människor använder naturen. Ha gärna en Sverigekarta framme.' },
      know: 'Kebnekaise är 2 097 meter högt. Skogen täcker mer än hälften av Sverige. Kraftverken i Luleälven ger ungefär en elftedel av landets el.', key: { 3: 'Skrivuppgiften: till exempel att staden ligger vid vatten, på slätt eller i skog, och vad man arbetar med där.' },
      1: () => [side(364, 6, 'Vilken plats är det? Skriv rätt bokstav.'), g.tf(S2, b, 4)],
      2: () => [side(330, 5, 'Vilken plats är det? Skriv rätt bokstav.'), g.match('Hur ser det ut där? Dra streck.', b.hur, 4, { lw: 180, rw: 400, min: 38, max: 46 })],
      3: () => [g.match('Hur använder vi naturen? Dra streck.', b.bruk, 5, { lw: 180, rw: 420, min: 38, max: 48 }), g.ask('Förklara. Kryssa.', b.fraga, 2), g.write('Vilken natur finns där du bor? Hur använder människor den?', 3)] }; });
  /* ------------------------------------------------------------ resurser och pengar */
  M.resan = page('resan', (g, b = B.RESAN) => { const ta = () => g.table('Elsa ska till badet, fem kilometer bort.', ['Sätt', 'Tid', 'Kostar', 'Utsläpp'], K.perm(4, g.ctx, 'resan').map((i) => b.nara[i]), { w0: 150 }), T = b.rakna.map(([q, a, unit]) => ({ q, a: String(a), unit }));
    return { how: { 1: 'Läs tabellen tillsammans. Eleverna letar upp svaren.', 2: 'Eleverna arbetar i par. Räkna för båda vägarna när det står hem igen.', 3: 'Läs båda tabellerna. Grupperna planerar en klassresa och skriver sina skäl.' }, know: 'Tiderna och priserna är exempel. Utsläppen per person blir mindre när många åker tillsammans. Tåg som går på el ger mycket små utsläpp i Sverige.', safe: 'Fråga inte hur familjen reser. Alla har inte råd eller möjlighet att välja.', key: { 3: 'Skrivuppgiften: två skäl, till exempel tid, pris, utsläpp eller hur många som ryms.' },
      1: () => [ta(), g.ask('Leta i tabellen. Kryssa.', b.fraga, 3), g.tf(S2, b, 2)],
      2: () => [ta(), g.nums('Räkna.', T, 3), g.tf(S2, b, 3)],
      3: () => [ta(), g.table('Från Göteborg till Stockholm.', ['Sätt', 'Tid', 'Utsläpp per person'], K.perm(4, g.ctx, 'resan3').map((i) => b.langt[i]), { w0: 170 }), g.write('Klassen ska från Göteborg till Stockholm. Vad väljer ni? Ge två skäl.', 3)] }; });
  M.tshirt = page('tshirt', (g, b = B.TSHIRT) => ({
    how: { 1: 'Följ tröjans väg på bilderna. Eleverna skriver siffrorna och kryssar.', 2: 'Eleverna räknar och sorterar. Visa gärna lappen i en tröja: var är den sydd?', 3: 'Eleverna räknar och skriver. Ordna gärna en klädbytardag där alla får ta något, även den som inte har något att lämna.' },
    know: 'EU-kommissionen räknar med ungefär 2 700 liter vatten för en T-shirt av bomull. Lika mycket dricker en person på ungefär två och ett halvt år.', safe: 'Kommentera aldrig hur en elevs kläder ser ut eller var de är köpta.', key: { 3: 'Skrivuppgiften: till exempel ge den vidare, sälja den, byta med en vän eller göra den till något annat.' },
    1: () => [g.order('Tröjans väg. Skriv 1 till 5.', b.steg, { cols: 3, max: 190 }), g.tf(S2, b, 3)],
    2: () => [g.sort('Räcker tröjan längre? Kryssa.', ['räcker längre', 'räcker kortare'], [b.langre, b.inte], 5, { colW: 110 }), g.nums('Räkna.', b.rakna.map(([q, a, unit]) => ({ q, a: String(a), unit })), 2), g.ask(KR, b.fraga, 1)],
    3: () => [g.steps('Tröjans väg. Skriv 1 till 5.', b.steg.map((x) => x[1]), { min: 36, max: 42 }), g.nums('Räkna.', b.rakna.map(([q, a, unit]) => ({ q, a: String(a), unit })), 2), g.write('En tröja har blivit för liten. Skriv tre saker man kan göra med den.', 3)],
  }));
  M.narodlat = page('narodlat', (g, b = B.NARO) => ({
    how: { 1: 'Titta på bilderna. Eleverna kryssar vad som växer i Sverige och vad som kommer från varmare länder.', 2: 'Läs tabellen tillsammans. Eleverna letar upp svaren.', 3: 'Eleverna läser skyltar i en mataffär tillsammans med en vuxen eller hemma. Klassen skriver om fördelar och nackdelar.' },
    know: 'På skylten i affären står vilket land frukten kommer från. En kort resa är inte hela svaret: ett uppvärmt växthus på vintern kan också ge stora utsläpp.', safe: 'Prata om var maten växer, inte om vad någon borde äta.', key: { 3: 'Skrivuppgiften: till exempel bra – färska varor och kort resa. Mindre bra – allt växer inte här och inte hela året.' },
    1: () => [g.sort('Växer det i Sverige eller kommer det långt bortifrån? Kryssa.', ['växer i Sverige', 'kommer långt bortifrån'], [b.har, b.borta], 7, { min: 52, max: 62, colW: 120 }), g.tf(S2, b, 2)],
    2: () => [g.table('När skördas det i Sverige?', ['Vad?', 'Skörd', 'Kan det sparas?'], g.take(b.tab, 5), { w0: 170 }), g.ask('Leta i tabellen. Kryssa.', b.fraga, 2), g.tf(S2, b, 2)],
    3: () => [g.table('När skördas det i Sverige?', ['Vad?', 'Skörd', 'Kan det sparas?'], g.take(b.tab, 5), { w0: 170 }), g.form('Titta på skyltarna i en affär. Skriv två frukter eller grönsaker.', ['Vad?', 'Vilket land?', 'Hur kom den hit?'], ['1', '2'], { rh: 46, w0: 210 }), g.write('Vad är bra med närodlat? Vad är svårt?', 3)],
  }));
  /* ------------------------------------------------------------ jag och andra */
  M.reklam = page('reklam', (g, b = B.REKLAM) => { const an = g.nth(b.annons);
    return { how: { 1: 'Läs meningarna högt och prata om hur en reklambild görs: ljus, smink och dator.', 2: 'Eleverna skiljer på fakta och på ord som ska locka oss.', 3: 'Eleverna gör om en annons så att den blir ärlig.' },
      know: 'Reklambilder är ofta ändrade i dator. Forskning visar att många barn och unga jämför sig med bilder. Säg tydligt att alla kroppar duger som de är.', safe: `Ingen elevs kropp, kläder eller utseende ska kommenteras, inte ens med beröm. ${BRIS}`, words: [an], key: { 3: 'Skrivuppgiften: den nya texten ska berätta fakta om saken, till exempel material, pris och storlek.' },
      1: () => [g.tf(S2, b, 6, { min: 42, max: 56 }), g.ask(KR, b.fraga, 2)],
      2: () => [g.sort('Fakta eller ord som ska locka? Kryssa.', ['fakta', 'lockar'], [b.fakta, b.lock], 6, { colW: 100 }), g.ask(KR, b.fraga, 2)],
      3: () => [g.ask(KR, b.fraga, 2), g.sort('Fakta eller ord som ska locka? Kryssa.', ['fakta', 'lockar'], [b.fakta, b.lock], 4, { colW: 100 }), g.write(`I en annons står det: ${an} Skriv om annonsen så att den blir ärlig.`, 3)] }; });
  M.kanslor = page('kanslor', (g, b = B.KANSLOR) => { const tr = K.take(b.trappa, 2, g.ctx, 'tr' + g.lv), h = g.nth(b.hand), stair = (n, min) => tr.slice(0, n).map((t, i) => g.raw.steps(i ? 'En känsla till. Skriv 1, 2 och 3.' : 'Från svag till stark. Skriv 1, 2 och 3.', t, K.perm(3, g.ctx, 'trappa' + i), { min, max: min + 12 }));
    return { how: { 1: 'Säg orden högt och visa med ansiktet. Eleverna ordnar orden från svag till stark.', 2: 'Prata om skillnaden mellan att säga vad man känner och att säga att någon är dum.', 3: 'Läs om det påhittade barnet. Eleverna skriver vad barnet kan säga och göra.' },
      know: 'En stark känsla känns i kroppen och går över efter en stund. Den som sätter ord på känslan blir ofta lugnare. Alla lugnar sig på olika sätt.', safe: `Eleverna väljer själva om de vill visa sitt blad. ${BRIS}`, key: { 3: 'Skrivuppgiften: en mening som börjar med ”Jag” och säger känslan, och en sak som lugnar.' }, words: [h],
      1: () => [...stair(1, 42), g.text('Regeln när känslan är stark.', b.text), g.check('Vad brukar göra dig lugn? Kryssa. Du bestämmer om du vill visa.', b.lugn, { cols: 3, min: 62, max: 100 }), g.tf(S2, b, 3)],
      2: () => [...stair(1, 40), g.sort('Säger man vad man känner, eller skyller man på någon? Kryssa.', ['säger sin känsla', 'skyller på någon'], [b.jag, b.du], 5, { colW: 120 }), g.tf(S2, b, 3)],
      3: () => [...stair(2, 36), g.text('', h), g.write('Vad kan barnet säga? Vad kan barnet göra för att bli lugn?', 3, { start: 'Jag blir' })] }; });
  M.hogtid = page('hogtid', (g, b = B.HOGTID) => ({
    how: { 1: 'Första passet: eleverna väljer en högtid i par och läser frågorna. Andra passet: de letar svar och berättar.', 2: 'Första passet: prata om vilka källor man kan lita på. Eleverna letar svar i två källor. Andra passet: de berättar.', 3: 'Första passet: grupperna planerar och letar fakta. Andra passet: de berättar i fem minuter och visar en bild eller en sak.' },
    know: 'Alla högtider visas på samma sätt: vad familjer gör, äter och sjunger. Familjer som firar samma högtid kan göra på olika sätt.', safe: 'Låt eleverna välja fritt, och be aldrig en elev att vara expert på sin familjs högtid.', key: { 3: 'Skrivuppgiften: någonting som gruppen har läst i en källa, med källans namn.' },
    1: () => [g.choose('Välj en högtid som ni vill ta reda på mer om. Kryssa en.', g.take(b.fest, 8), { cols: 4, max: 150, figMax: 90 }), g.form('Vad har ni fått veta? Skriv korta svar.', ['Fråga', 'Svar'], g.take(b.fragor, 3), { rh: 56, w0: 250 })],
    2: () => [g.sort('Är det en bra källa? Kryssa.', ['bra källa', 'mindre bra'], [b.bra, b.daliga], 5, { colW: 110 }), g.form('Vi undersöker: ______________________', ['Fråga', 'Svar', 'Källa'], g.take(b.fragor, 4), { rh: 54, w0: 220 })],
    3: () => [g.steps('Så arbetar vi. Skriv 1 till 5.', b.steg, { min: 36, max: 42 }), g.form('Vår plan. Skriv.', ['Vad?', 'Vårt svar'], ['Vår högtid', 'Källa 1', 'Källa 2', 'Vad visar vi för klassen?'], { rh: 42, w0: 230 }), g.write('Det viktigaste vi vill berätta:', 3)],
  }));
  M.dilemma = page('dilemma', (g, b = B.DILEM) => { const [t, val] = g.nth(b.kort), o = K.perm(3, g.ctx, 'dilemma'), PV = o.map((i) => val[i]);
    return { how: { 1: 'Läs dilemmat högt. Eleverna drar streck mellan valet och det som kan hända. Sedan väljer de själva.', 2: 'Läs dilemmat i grupper. Alla säger ett skäl innan någon väljer.', 3: 'Ställ upp de tre valen i tre hörn av klassrummet. Eleverna går till ett hörn och säger sina skäl. Den som vill får byta.' },
      know: 'Ett dilemma har flera möjliga svar. Målet är att ge skäl och lyssna på andras, inte att hitta det svar som läraren vill ha.' + (/hundralapp/.test(t) ? ' Lagen säger ändå att den som hittar pengar ska lämna in dem eller anmäla fyndet. Prata om varför det kan locka att behålla sedeln.' : ''), safe: 'Dilemmat är påhittat. Eleverna behöver inte berätta om något de själva har gjort.', words: [t], key: { all: 'Sista uppgiften: flera svar är möjliga. Svaret ska ha ett skäl.' },
      1: () => [g.text('Läs.', t), g.match('Vad kan hända då? Dra streck.', val, 3, { lw: 270, rw: 340, min: 56, max: 72 }), g.tf(S2, b, 3), g.write('Vad skulle du göra? Varför?', 3, { start: 'Jag skulle' })],
      2: () => [g.text('Läs.', t), g.form('Vad kan hända? Skriv ett skäl för och ett skäl emot.', ['Val', 'bra för att …', 'inte bra för att …'], [...PV.map((x) => x[0]), 'Eget förslag:'], { rh: 62, w0: 190 }), g.write('Vad skulle du göra? Varför?', 3, { start: 'Jag skulle' })],
      3: () => [g.text('Läs.', t), g.form('Skriv ett eget skäl för varje val.', ['Val', 'Skäl'], PV.map((x) => x[0]), { rh: 56, w0: 230 }), g.write('Lyssna på någon som tycker annorlunda. Vilket är hennes eller hans bästa skäl?', 2), g.write('Vad väljer du nu? Varför?', 3)] }; });
  return M;
}
module.exports = { make };
