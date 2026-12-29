'use strict';
/**
 * Kort skrevet i hånden til niveautjekkene i dansk (1. til 3. klasse), 29. december 2026. Kortene i evalueringerne til forløbene og skoleåret
 * er brugt op, og et niveautjek må ikke spørge om det samme en gang til. Hvert trin har tre opgaver i udgave A og tre lige så svære i
 * udgave B (samme slags, i samme rækkefølge), ét rigtigt svar til hver, og svarets plads skifter. Motor: kit.js.
 * Nøgle: »niveautjek|forløb|lektion«. I svarene står * foran det rigtige; _ er den tomme plads.
 */
const path = require('path');
const K = require('./kit.js');
const { esc } = K;
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const KIT = require(path.join(WG, 'types', '_shared', 'de-check-kit.js'));
const PICS = Object.assign({}, require(path.join(WG, 'data', 'literacy', 'da-lit-1-billeder.js')), require(path.join(WG, 'data', 'literacy', 'da-lit-2-billeder.js')));
const INK = '#3A3530', TEAL = '#146B5E', F = "font-family:'Nunito',sans-serif;";
const CSS = `[data-dec] .dp{display:flex;flex-direction:column;gap:8px}[data-dec] .dp-row{display:flex;align-items:center;gap:10px}
[data-dec] .dp-t{${F}font-weight:700;font-size:16.5px;line-height:1.36;color:${INK}}
[data-dec] .dp-box{padding:5px 9px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box;max-width:100%}
[data-dec] .dp-ord{${F}font-weight:800;font-size:23px;line-height:30px;color:${INK};white-space:nowrap}
[data-dec] .dp-q{${F}font-weight:800;font-size:16px;line-height:1.28;color:${TEAL}}
[data-dec] .dp-gap{display:inline-block;box-sizing:border-box;height:26px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .dp-r{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:36px;min-width:34px;padding:0 8px;border:2px solid ${INK};border-radius:7px;background:#FFFFFF;${F}font-weight:800;font-size:21px;color:${INK}}
[data-dec] .dp-w{display:inline-block;box-sizing:border-box;height:38px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF;vertical-align:middle}
[data-dec] .dp-w.ruder{display:inline-flex}[data-dec] .dp-w.ruder i{flex:1;border-left:2px solid #C8BFAE}[data-dec] .dp-w.ruder i:first-child{border-left:0}
[data-dec] .dp .dec-opts{gap:5px;justify-content:flex-start}[data-dec] .dp .dec-o{min-width:0;padding:4px 10px}[data-dec] .dp .dec-opts.col .dec-o{padding:2px 11px;font-size:17px;line-height:1.25;text-align:left}[data-dec] .dp .dec-opts.col{gap:4px}[data-dec] .dp.dp-l .dec-opts.col{gap:8px}[data-dec] .dp.dp-l .dec-opts.col .dec-o{font-size:22px;padding:3px 14px}[data-dec] .dp .dp-s.col .dec-o{font-size:16px;padding:3px 9px}
[data-dec] .dp-b .dec-o{font-size:22px;padding:3px 13px}[data-dec] .dp-p .dec-o{padding:2px 4px;border-radius:12px}
[data-dec] .dp-v{display:flex;align-items:center;gap:14px}[data-dec] .dec-card{padding:10px 0 3px}`;
const EAR = `<svg width="34" height="34" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const die = (m) => { throw new Error('authored/da.js: ' + m); };
const pathOf = (x) => { const p = PICS[x] && PICS[x].p; if (!p || /^(art|d):/.test(p)) die('intet billede til »' + x + '«'); return p; };
const img = (x, px) => KIT.picImg(pathOf(x), px);
const gap = (px) => `<span class="dp-gap" style="width:${px}px"></span>`;
const line = (t, w) => esc(t).replace(/(\S*)_(\S*)/, (m, a, b) => `<span style="white-space:nowrap">${a}${gap(w)}${b}</span>`);

/** ét kort; it.v: »*hus|hul|bus« (svarene i den rækkefølge, de står), it.b: det samme med billeder, it.skriv: det, eleven skriver */
function kort(it) {
  const raw = String(it.v || it.b || '').split('|').filter(Boolean), ok = raw.filter((x) => x[0] === '*').map((x) => x.slice(1)), all = raw.map((x) => x.replace(/^\*/, ''));
  if (it.skriv ? raw.length : ok.length !== 1 || all.length !== 3 || new Set(all).size !== 3) die('svarene: ' + JSON.stringify(it));
  const W = 189, col = !it.b && (it.col || all.join('').length * 9.6 + all.length * 26 > W), ved = col && (it.says || it.pic), names = [...new Set([it.pic, ...(it.rad || []), ...(it.b ? all : [])].filter(Boolean))];
  const at = `${names.length && !it.tavs ? ` data-lcs-names="${esc(names.join(', '))}"` : ''}${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}`;
  const p = [];
  if (it.rad) p.push(`<div class="dp-row dp-box">${it.rad.map((x) => img(x, 46)).join('')}</div>`);
  if (it.ruder) p.push(`<div class="dp-row" style="gap:${it.stav ? 6 : 4}px">${it.ruder.split('-').map((x) => `<span class="dp-r">${esc(x)}</span>`).join('')}</div>`);
  if (it.rk) p.push(`<div class="dp-row" style="gap:5px">${it.rk.split(' ').map((x) => (x === '_' ? `<span class="dp-r" style="border-style:dashed;width:36px"></span>` : `<span class="dp-r">${esc(x)}</span>`)).join('')}</div>`);
  const boks = (a, w, n) => (ctx) => `<span class="dp-w${n ? ' ruder' : ''}" data-lcs-answer="${esc(a)}" style="width:${w}px${n && ctx.key ? ';letter-spacing:15px;padding-left:15px' : ''}">${n && !ctx.key ? '<i></i>'.repeat(n) : ''}</span>`;
  if (it.skriv && it.hul) p.push((c) => `<div class="dp-row">${img(it.pic, 46)}<span class="dp-ord">${esc(it.hul[0])}${boks(it.skriv, 56)(c)}${esc(it.hul[1])}</span></div>`);
  else if (it.skriv) p.push((c) => `<div class="dp-row">${img(it.pic, 48)}${boks(it.skriv, it.skriv.length * 38, it.skriv.length)(c)}</div>`);
  else if (it.pic && !ved) p.push(`<div class="dp-row">${img(it.pic, 58)}</div>`);
  if (it.t) p.push(`<div class="dp-t${it.ram ? ' dp-box' : ''}">${[].concat(it.t).map((l) => `<div>${line(l, it.w || 54)}</div>`).join('')}</div>`);
  if (it.q) p.push(`<div class="dp-q">${esc(it.q)}</div>`);
  const svar = `<div class="dec-opts${col ? ' col' : ''}${all.some((x) => / /.test(x)) ? ' dp-s' : ''}">${all.map((x) => KIT.opt({ choice: x, ok: x === ok[0], html: it.b ? img(x, 45) : esc(x) })).join('')}</div>`;
  if (raw.length) p.push(ved ? `<div class="dp-v">${it.says ? EAR : img(it.pic, 74)}${svar}</div>` : svar);
  return (ctx) => KIT.card(`<div class="dp${it.stor ? ' dp-b' : ''}${it.says ? ' dp-l' : ''}${it.b ? ' dp-p' : ''}" style="width:${W}px">${p.map((x) => (typeof x === 'function' ? x(ctx) : x)).join('')}</div>`, at);
}
const P = {}, plads = (it) => String(it.v || it.b || '').split('|').findIndex((x) => x[0] === '*');
/** et trin: tre opgaver til hver udgave; svarets plads er ikke den samme i alle tre og ikke den samme række pladser i A og B */
function trin(sti, unit, lektion, instr, A, B, o = {}) {
  for (const l of [A, B]) if (l.length !== 3 || (!l[0].skriv && new Set(l.map(plads)).size < 2)) die(unit + ' ' + lektion + ': tre opgaver, svaret på forskellige pladser');
  if (!A[0].skriv && A.map(plads).join() === B.map(plads).join()) die(unit + ' ' + lektion + ': A og B har svarene på de samme pladser');
  P['placement-' + sti + '|' + unit + '|' + lektion] = { cols: 3, instr, css: CSS, A: A.map((x) => kort({ ...o, ...x })), B: B.map((x) => kort({ ...o, ...x })) };
}
const v = (l) => l.map(([pic, x]) => ({ pic, v: x }));

/* ================================================= bogstaver og lyde */
const BL = 'letters-sounds', FOERST = 'Sig ordet til billedet. Hvilken lyd hører du først? Sæt ring om bogstavet.', STOR = { stor: 1 };
trin(BL, 'da1-dan-bogstaver-1', '1:letter-sound-intro', FOERST, v([['sol', 'l|*s|o'], ['lampe', '*l|i|s'], ['is', 's|l|*i']]), v([['løve', 'i|s|*l'], ['isbjørn', 'l|*i|s'], ['sofa', '*s|o|l']]), STOR);
trin(BL, 'da1-dan-bogstaver-2', '1:letter-sound-intro#n-t-aa-og-b', FOERST, v([['nøgle', '*n|b|t'], ['tiger', 'b|n|*t'], ['bamse', 'n|*b|å']]), v([['bi', 't|*b|n'], ['næse', 'å|b|*n'], ['trappe', '*t|n|b']]), STOR);
trin(BL, 'da1-dan-bogstaver-2', '1:letter-sound-intro#v-u-f-og-h', FOERST, v([['vase', 'f|u|*v'], ['ulv', '*u|f|v'], ['fisk', 'h|*f|v']]), v([['hane', '*h|v|u'], ['vaffel', 'u|*v|f'], ['ugle', 'v|h|*u']]), STOR);
trin(BL, 'da1-dan-bogstaver-3', 'K:letter-identification', 'Sig ordet til billedet. Begynder det med b, d eller p? Sæt ring om bogstavet.', v([['pølse', 'b|d|*p'], ['bus', '*b|d|p'], ['due', 'b|*d|p']]), v([['druer', 'p|b|*d'], ['pindsvin', 'd|*p|b'], ['ballon', '*b|p|d']]), STOR);
const RK = (l) => l.map(([rk, x]) => ({ rk, v: x }));
trin(BL, 'da1-dan-bogstaver-3', 'K:alphabet-order', 'Sig alfabetet. Hvilket bogstav mangler i den tomme rude? Sæt ring om det.', RK([['h i _ k', 'g|*j|y'], ['x _ z æ', '*y|j|ø'], ['z æ _ å', 'y|o|*ø']]), RK([['w x _ z', 'j|ø|*y'], ['y z _ ø', '*æ|å|a'], ['i _ k l', 'y|*j|g']]), STOR);
trin(BL, 'da1-dan-blodt-d', '1:soft-d', 'Læs de tre ord højt. I ét af dem hører du et blødt d. Sæt ring om det.', [{ v: 'dame|*bade|hund' }, { v: '*sød|dør|mand' }, { v: 'vand|dukke|*gade' }], [{ v: '*side|dyr|hund' }, { v: 'dag|mand|*glad' }, { v: 'vand|*rede|delfin' }], { col: 1 });
trin(BL, 'da1-dan-blodt-d', '1:letter-sound-intro#ng-og-nk-seng-ring-og', 'Læs sætningen. Hvad mangler: ng, nk eller n? Sæt ring om det.', [{ t: 'Hun sy_er en sang.', v: 'nk|*ng|n' }, { t: 'Jeg tæ_er på dig.', v: 'n|ng|*nk' }, { t: 'Vejen er la_.', v: '*ng|n|nk' }], [{ t: 'Far vi_er til mig.', v: '*nk|ng|n' }, { t: 'Klokken ri_er nu.', v: 'n|*ng|nk' }, { t: 'Katten er u_.', v: 'nk|n|*ng' }], { stor: 1, w: 42 });

/* ================================================= fra lyde til ord */
const LO = 'blending-decoding';
const R = (l) => l.map(([ruder, b]) => ({ ruder, b, tavs: 1 }));
trin(LO, 'da1-dan-bogstaver-1', 'K:segment-phonemes', 'Sig lydene i ruderne, og træk dem sammen til et ord. Sæt ring om det billede, der passer.', R([['s-o-l', 'sok|*sol|sofa'], ['r-o-s-e', '*rose|ring|reol'], ['l-a-m', 'lim|lampe|*lam']]), R([['l-i-m', 'løve|lam|*lim'], ['r-e-o-l', 'rose|*reol|robot'], ['i-s', '*is|isbjørn|sofa']]));
trin(LO, 'da1-dan-bogstaver-3', '1:word-families-syllable-reading', 'Se på billedet, og læs ordene. Sæt ring om det ord, der passer.', v([['hue', 'hul|hun|*hue'], ['hest', '*hest|fest|rest'], ['pose', 'rose|*pose|pote']]), v([['myg', '*myg|syg|mus'], ['kost', 'kast|*kost|post'], ['rive', 'ride|rise|*rive']]), { col: 1, tavs: 1 });
trin(LO, 'da1-dan-ord', '1:word-families-syllable-reading#laes-ord-i-bidder', 'Læs stavelserne, og sæt dem sammen til et ord. Sæt ring om det billede, der passer.', R([['ping-vin', 'pindsvin|*pingvin|pensel'], ['gu-le-rod', '*gulerod|guitar|gris'], ['vaf-fel', 'vase|gaffel|*vaffel']]), R([['ham-mer', '*hammer|hane|hat'], ['kar-tof-fel', 'kamel|kasse|*kartoffel'], ['del-fin', 'due|*delfin|kanin']]), { stav: 1 });
const RAD = (l) => l.map(([rad, x]) => ({ rad: rad.split(' '), v: x, col: 1 }));
trin(LO, 'da1-dan-saetninger', '1:read-and-follow#passer-det-laes-og-svar', 'Se på billederne, og læs sætningerne. Kun én er rigtig. Sæt ring om den.', RAD([['hest gås kat', 'Gåsen er først.|*Gåsen er i midten.|Hesten er sidst.'], ['kage kage hat', '*Der er to kager.|Der er to hatte.|Hatten er først.'], ['gris mus ræv', 'Musen er først.|Grisen er sidst.|*Ræven er sidst.']]), RAD([['ugle frø abe', '*Uglen er først.|Frøen er først.|Aben er i midten.'], ['kop bil bil', 'Der er to kopper.|Koppen er sidst.|*Der er to biler.'], ['kanin hund and', 'Anden er i midten.|*Hunden er i midten.|Kaninen er sidst.']]), { tavs: 1 });
const T = (l) => l.map(([t, q, x]) => ({ t, q, v: x, ram: 1 }));
trin(LO, 'da1-dan-historier', '1:story-key-details', 'Læs historien og spørgsmålet. Sæt ring om svaret.', T([
  [['Amina og Ib er ved søen.', 'Amina ser en frø. Ib ser en stor fugl.'], 'Hvad ser Ib?', 'en frø|*en fugl|en fisk'],
  [['Hunden er sulten. Skålen er tom.', 'Far henter mad til den.'], 'Hvem henter mad?', 'hunden|mor|*far'],
  [['Elias skal i bad. Han leder efter sin båd.', 'Den ligger i sengen.'], 'Hvor er båden?', '*i sengen|i badet|i skabet']]), T([
  [['Nora og Hassan laver en snemand.', 'Nora finder en gulerod. Hassan finder en hat.'], 'Hvad finder Hassan?', 'en gulerod|en kost|*en hat'],
  [['Anna er på gården. Grisen sover.', 'Hesten spiser hø.'], 'Hvem spiser?', '*hesten|grisen|Anna'],
  [['Vi skal have kage. Den er ikke på bordet.', 'Mor har gemt den i skabet.'], 'Hvor er kagen?', 'på bordet|*i skabet|i tasken']]));
const LM = 'Læs teksten. Svaret kan stå på linjen eller mellem linjerne. Sæt ring om det.';
trin(LO, 'da2-dan-laesestrategier', '2:questions-on-and-between-lines', LM, T([
  [['Ida skulle have haft støvler på.', 'Hun tog sandaler på i stedet.'], 'Hvad har Ida på fødderne?', '*sandaler|støvler|sokker'],
  [['Alma hopper på stedet og puster på fingrene.', 'Hun leder efter sine vanter.'], 'Hvordan har Alma det?', 'Hun er sulten.|Hun keder sig.|*Hun fryser.'],
  [['Bamsen ligger på gulvet, og lillesøster græder.', 'Oliver giver hende bamsen.'], 'Hvad vil Oliver?', 'drille hende|*trøste hende|vække hende']]), T([
  [['Familien ville i biografen om lørdagen.', 'De kom først af sted om søndagen.'], 'Hvornår var de i biografen?', 'om lørdagen|*om søndagen|om fredagen'],
  [['Malik gaber og gnider sine øjne.', 'Hans hoved falder ned på puden.'], 'Hvordan har Malik det?', '*Han er træt.|Han er bange.|Han er tørstig.'],
  [['Mor sidder med nål og rød tråd.', 'Der er et stort hul i bukserne.'], 'Hvad vil mor?', 'vaske bukserne|købe bukser|*sy bukserne']]));
trin(LO, 'da3-dan-boger', '3:story-evidence', LM, T([
  ['Freja havde pakket både kikkert og lygte. Kikkerten lånte hun ud, og lygten beholdt hun selv.', 'Hvad lånte Freja ud?', 'lygten|rygsækken|*kikkerten'],
  ['Sofus så på sit ur for tredje gang. Bussen kom stadig ikke, og filmen begyndte om ti minutter.', 'Hvad er Sofus bange for?', '*at komme for sent|at blive våd|at miste sit ur'],
  ['Da Yasmin kom ind, var der helt stille. Nogen fnisede bag sofaen, og der hang balloner i lampen.', 'Hvad kan man regne ud?', 'De er gået hjem.|*De vil overraske hende.|De er blevet uvenner.']]), T([
  ['Bjørn havde malet sit fuglehus blåt. Døren malede han gul, for der var ikke mere af den blå maling.', 'Hvilken farve fik døren?', '*gul|blå|grøn'],
  ['Nanna gik langsommere og langsommere hen mod klatrevæggen. Hun spurgte, om en anden ville begynde.', 'Hvordan har Nanna det?', 'Hun er stolt.|Hun er sulten.|*Hun er nervøs.'],
  ['Køkkenet var fuldt af røg. Farfar åbnede vinduet og så trist på den sorte kage.', 'Hvad kan man regne ud?', 'Farfar kan ikke lide kage.|*Kagen er brændt på.|Kagen er med chokolade.']]));

/* ================================================= hyppige ord */
const HO = 'sight-words', SIGER = 'Læreren siger et ord og en sætning med ordet. Sæt ring om ordet.';
const S = (l) => l.map(([w, s, x]) => ({ says: `»${w}«. ${s} »${w}«.`, v: x, col: 1 }));
trin(HO, 'da1-dan-bogstaver-2', '1:tricky-words-said-was-of-could#de-hyppige-ord-det-paa-ikke', SIGER, S([['det', 'Det er sjovt.', 'de|*det|dit'], ['har', 'Far har travlt.', 'hat|her|*har'], ['ikke', 'Det er ikke min.', '*ikke|inde|lige']]), S([['med', 'Kom med mig hjem.', '*med|mad|men'], ['til', 'Vi går til søen.', 'tit|*til|ti'], ['på', 'Skriv dit navn på arket.', 'så|få|*på']]));
trin(HO, 'da1-dan-blodt-d', '1:tricky-words-said-was-of-could#de-hyppige-ord-ogsaa-mig-dig', SIGER, S([['mig', 'Vent på mig!', '*mig|mit|min'], ['hvem', 'Hvem har min sko?', 'hjem|hvor|*hvem'], ['at', 'Jeg tror, at det regner.', 'og|*at|af']]), S([['også', 'Jeg vil også have is.', 'over|*også|altså'], ['dig', 'Jeg kan se dig.', 'din|dit|*dig'], ['af', 'Skålen er lavet af glas.', '*af|at|og']]));
trin(HO, 'da2-dan-lyde', '2:spell-frequent-words', 'Læs sætningen. Hvilket ord er stavet rigtigt? Sæt ring om det.', [{ t: 'Vi spiser is _ skole.', v: '*efter|efer|æfter' }, { t: 'Jeg vil _ hjælpe dig.', v: 'gærne|gerner|*gerne' }, { t: '_ griner du?', v: 'Vorfor|*Hvorfor|Hvorfår' }], [{ t: 'Vi ses _ i morgen.', v: 'igæn|*igen|ien' }, { t: 'Der er _ biler på vejen.', v: '*mange|mannge|mage' }, { t: '_ har du det?', v: 'Vordan|Hvorden|*Hvordan' }], { col: 1 });
trin(HO, 'da3-dan-laesehastighed', '3:word-fluency', 'Læs sætningen. De tre ord ligner hinanden. Sæt ring om det, der passer.', [{ t: 'Kom hjem, _ det bliver mørkt.', v: 'ingen|uden|*inden' }, { t: 'Vi bankede på, men _ lukkede op.', v: '*ingen|inden|igen' }, { t: 'Han tegner bedre _ mig.', v: 'en|*end|ind' }], [{ t: 'Suppen smager bedst _ salt.', v: '*uden|under|inden' }, { t: 'Katten gemmer sig _ bordet.', v: 'uden|*under|undrer' }, { t: 'Hun er lige så høj _ sin mor.', v: 'sum|sammen|*som' }], { col: 1 });

/* ================================================= stavning */
const ST = 'spelling-patterns';
trin(ST, 'da1-dan-ord', '1:spell-picture-words', 'Sig ordet til billedet lyd for lyd. Skriv ét bogstav i hver rude.', ['net', 'gås', 'fly'].map((x) => ({ pic: x, skriv: x })), ['lam', 'lås', 'sæk'].map((x) => ({ pic: x, skriv: x })));
const H = (l) => l.map(([pic, s]) => { const [a, m, b] = s.split('/'); return { pic, hul: [a, b], skriv: m }; });
trin(ST, 'da1-dan-vokaler', '1:first-double-consonants', 'Sig ordet til billedet. Mangler der ét bogstav eller to ens? Skriv det, der mangler.', H([['kasse', 'ka/ss/e'], ['rive', 'ri/v/e'], ['tæppe', 'tæ/pp/e']]), H([['kylling', 'ky/ll/ing'], ['lama', 'la/m/a'], ['bolle', 'bo/ll/e']]));
const SV = (l) => l.map(([t, x]) => ({ t, v: x, col: 1 })), RIGTIGT = 'Læs sætningen. Hvilket ord er stavet rigtigt? Sæt ring om det.';
trin(ST, 'da2-dan-dobbelt', '2:spelling-rules', RIGTIGT, SV([['Kan du _ højt?', 'hope|*hoppe|hobe'], ['Vil I _ om kap?', '*løbe|løbbe|løppe'], ['Hun vil _ sit hår.', 'klipe|klibe|*klippe']]), SV([['Vi vil _ et hus.', '*bygge|byge|bykke'], ['Du må ikke _ det.', 'tabbe|tave|*tabe'], ['Vil du _ en pind?', 'snite|*snitte|snide']]));
trin(ST, 'da2-dan-stumme', '2:silent-letters', RIGTIGT, SV([['Fisk bor i _.', 'van|vann|*vand'], ['Er der _ i ovnen?', '*ild|il|ill'], ['Må _ gå ind her?', 'mand|*man|mann']]), SV([['Jeg har _ i skoen.', 'san|*sand|sann'], ['Min ring er af _.', 'gul|gull|*guld'], ['Han er _ fem år.', '*kun|kund|kunn']]));
trin(ST, 'da2-dan-lyde', '2:short-o-for-aa', 'Læs sætningen. Skal der være o eller å? Sæt ring om det ord, der er stavet rigtigt.', SV([['Du må _ med i biografen.', '*komme|kåmme|kumme'], ['Han har en ring på _.', 'honden|handen|*hånden'], ['Fuglen sidder i _ af træet.', 'tåppen|*toppen|tuppen']]), SV([['Jeg har det _ i dag.', 'gådt|gudt|*godt'], ['Døren er _.', 'lost|*låst|lust'], ['Vandet er meget _.', '*koldt|kåldt|kuldt']]));
trin(ST, 'da3-dan-udsagnsord', '3:infinitive-or-present', 'Læs sætningen. Hvilken form af udsagnsordet passer? Sæt ring om den.', SV([['Du må ikke _ ved maleriet.', 'rører|*røre|rør'], ['Han _ på alle spørgsmål.', 'svare|svar|*svarer'], ['Kan du _ den tunge kasse?', '*bære|bærer|bær']]), SV([['Vil du _ på mit spørgsmål?', '*svare|svarer|svar'], ['Hun _ tasken op ad trappen.', 'bære|*bærer|bær'], ['Må jeg _ hesten?', 'fodrer|fodret|*fodre']]));
trin(ST, 'da3-dan-stavning', '3:words-that-sound-alike', 'Nogle ord lyder ens eller næsten ens. Hvilket passer i sætningen? Sæt ring om det.', SV([['Cyklen har to _.', '*hjul|jul|juld'], ['Jeg kan _ på maskine.', 'syg|syk|*sy'], ['Jeg har aldrig _ i Norge.', 'vejret|*været|værret']]), SV([['Nissen kommer til _.', 'hjul|juld|*jul'], ['Hun er _ og ligger i sengen.', 'sy|*syg|syk'], ['I dag er _ dejligt.', '*vejret|været|værret']]));

/* ================================================= skrive sætninger */
const SS = 'sentence-writing', lav = (s) => s[0].toLowerCase() + s.slice(1), O = (l) => l.map((x) => ({ v: x, col: 1 }));
const stort = ([s, at]) => { const w = [lav(s), s.slice(0, -1)]; w.splice(at, 0, '*' + s); return w.join('|'); };
trin(SS, 'da1-dan-saetninger', 'K:capital-letter', 'Hvilken sætning har både stort bogstav først og punktum til sidst? Sæt ring om den.', O([['Mor laver mad.', 1], ['Vi har en hund.', 2], ['Jeg kan svømme.', 0]].map(stort)), O([['Far vasker op.', 0], ['De bor i en by.', 1], ['Han er på ferie.', 2]].map(stort)));
trin(SS, 'da1-dan-skrive', 'K:spaces-between-words', 'Hvilken sætning har mellemrum de rigtige steder? Sæt ring om den.', O(['Viskal på tur.|Vi skalpå tur.|*Vi skal på tur.', '*Min bil er rød.|Min biler rød.|Minbil er rød.', 'Jegser en fugl.|*Jeg ser en fugl.|Jeg seren fugl.']), O(['*Hun har en hue.|Hun haren hue.|Hunhar en hue.', 'Vispiser is nu.|*Vi spiser is nu.|Vi spiseris nu.', 'Min brorer syv.|Minbror er syv.|*Min bror er syv.']));
trin(SS, 'da2-dan-saetninger', '2:sentence-boundaries', 'Punktum og stort bogstav står de rigtige steder i kun ét af svarene. Sæt ring om det.', O(['Ea har en. Kat den er sort.|*Ea har en kat. Den er sort.|Ea har en kat den. Er sort.', '*Det sner i dag. Vi vil kælke.|Det sner i. Dag vi vil kælke.|Det sner i dag vi. Vil kælke.', 'Musen. Løber katten ser den.|Musen løber katten. Ser den.|*Musen løber. Katten ser den.']), O(['Bo har en. Bil den er rød.|Bo har en bil den. Er rød.|*Bo har en bil. Den er rød.', 'Det er. Mandag vi skal i skole.|*Det er mandag. Vi skal i skole.|Det er mandag vi. Skal i skole.', '*Barnet græder. Far trøster det.|Barnet. Græder far trøster det.|Barnet græder far. Trøster det.']));
const TEGN = (l) => l.map(([t, ok]) => ({ t, ram: 1, stor: 1, v: ['.', '?', '!'].map((x) => (x === ok ? '*' : '') + x).join('|') }));
trin(SS, 'da2-dan-saetninger', '2:sentence-types', 'Læs sætningen. Hvilket tegn passer bedst til sidst? Sæt ring om det.', TEGN([['Hvad hedder din hund', '?'], ['Min mor kører bus', '.'], ['Pas på, isen knækker', '!']]), TEGN([['Vi har en hvid kat', '.'], ['Skynd dig, toget kører', '!'], ['Hvornår kommer du hjem', '?']]));
const BIND = (l) => l.map(([t, ok]) => ({ t, w: 54, v: ['for', 'men', 'så'].map((x) => (x === ok ? '*' : '') + x).join('|') }));
trin(SS, 'da2-dan-saetninger', '1:joining-words', 'Læs hele sætningen. Hvilket ord passer på den tomme plads? Sæt ring om det.', BIND([['Butikken var lukket, _ vi gik hjem igen.', 'så'], ['Vi tog regntøj på, _ det regnede.', 'for'], ['Opgaven var svær, _ jeg løste den alligevel.', 'men']]), BIND([['Vi måtte vente, _ bussen var forsinket.', 'for'], ['Vandet var koldt, _ de badede alligevel.', 'men'], ['Alle stole var optaget, _ vi måtte stå op.', 'så']]));
trin(SS, 'da3-dan-tegn', '3:commas-in-lists', 'Sætningen har en opremsning. Hvor står kommaet rigtigt? Sæt ring om sætningen.', O(['*Vi plukkede æbler, pærer og blommer.|Vi plukkede æbler pærer, og blommer.|Vi plukkede, æbler pærer og blommer.', 'Ib Nora, og Sami kom først.|*Ib, Nora og Sami kom først.|Ib Nora og Sami, kom først.', 'Huset er, gammelt gult og skævt.|Huset er gammelt gult, og skævt.|*Huset er gammelt, gult og skævt.']), O(['Jeg har blyant lim, og saks med.|Jeg har, blyant lim og saks med.|*Jeg har blyant, lim og saks med.', '*Ida, Kaj og Omar vandt.|Ida Kaj, og Omar vandt.|Ida Kaj og Omar, vandt.', 'Hunden er, stor sort og glad.|*Hunden er stor, sort og glad.|Hunden er stor sort, og glad.']));
trin(SS, 'da3-dan-tegn', '3:dialogue-and-description', 'En siger noget. Hvor står anførselstegnene rigtigt? Sæt ring om sætningen.', O(['»Vent på mig! råbte Nora.«|Vent på mig! »råbte Nora.«|*»Vent på mig!« råbte Nora.', '*»Hvad er klokken?« spurgte Kaj.|»Hvad er klokken? spurgte Kaj.«|Hvad er klokken? »spurgte Kaj.«', 'Nu er det nok! »sagde læreren.«|*»Nu er det nok!« sagde læreren.|»Nu er det nok! sagde læreren.«']), O(['Se den sky! »sagde Ib.«|*»Se den sky!« sagde Ib.|»Se den sky! sagde Ib.«', '»Hvor skal vi hen? spurgte Anna.«|Hvor skal vi hen? »spurgte Anna.«|*»Hvor skal vi hen?« spurgte Anna.', '*»Den er min!« råbte lillebror.|»Den er min! råbte lillebror.«|Den er min! »råbte lillebror.«']));

Object.assign(P, require('./da-math.js').P);   // niveautjekkene i matematik

module.exports = { P };
