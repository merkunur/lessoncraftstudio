/**
 * it-lit-k.js: words and pictures of the Italian pages for the last year of the scuola dell'infanzia (5 anni, batch it-lit-k, Daily
 * Teaching System, 2026-12-30). A word stands for exactly one picture, and the picture shows what an Italian child of five calls by
 * that word. The base is the picture list of classe prima (it-lit-1-figure.js); here stand the words this year adds.
 * SIL says how a word is clapped (given by hand, by the rule: ca-sta-gna, for-bi-ci, pal-la); a word that is not in it is refused.
 * Never in SIL: words children clap in two ways (aereo, zaino, aiuola, uovo, leone, ruota): two vowels side by side.
 * SUONI: words in which every sound is heard and is one letter (sole, uva); no double, no C, G, GN, SC, Z.
 */
'use strict';
const F1 = require('./it-lit-1-figure.js');
const PICS = {};
for (const [w, { p }] of Object.entries(F1)) PICS[w] = p.replace(/^d:(\w+)$/, 'd:uno-$1');
Object.assign(PICS, Object.fromEntries(`
animali: capretto=farm animals/goat passero=birds 2/sparrow pappagallo=birds/parrot lepre=art:hare corvo=art:mx-cuervo civetta=art:civetta rospo=art:br-sapo lucertola=forest creatures/lizard maialino=farm animals/pig lombrico=forest creatures/earthworm criceto=pets/hamster struzzo=birds 2/ostrich coccodrillo=reptiles and Amphibians/alligator pipistrello=animals/bat stella_marina=beach/starfish gattino=art:kattunge lama=farm animals/llama grillo=d:it-grilloverde squalo=ocean life/shark capriolo=art:capriolo
casa: bicchiere=kitchen tools/glass ciotola=kitchen tools/bowl tappeto=around the house/rug orologio=around the house/clock bottiglia=kitchen tools/bottle teiera=kitchen tools/teapot caraffa=kitchen tools/pitcher frigorifero=around the house/fridge rubinetto=around the house/faucet scale=around the house/stairs lucchetto=around the house/lock sveglia=around the house/alarm_clock libreria=around the house/bookshelf televisione=art:platt-tv aspirapolvere=art:dammsugare torcia=camping/flashlight lanterna=camping/lantern cuscino=around the house/pillow cestino=bakery/basket
scuola: carta=classroom/paper pennello=around the house/brush pastello=classroom/crayon pennarello=classroom/marker computer=classroom/computer mappamondo=classroom/globe tablet=art:tablet-klick puzzle=activities/puzzle costruzioni=toys/blocks orsacchiotto=toys/teddy_bear macchinina=toys/car trenino=toys/train barchetta=d:it-barchettacarta palloncino=Things That Fly/balloon pallone=d:ding-voetbal pallone_da_spiaggia=beach/beach_ball merenda=art:brotdose borraccia=art:trinkflasche grembiule=art:it-grembiule busta=post office/letter girandola=weather/pinwheel bolla=art:bolla-di-sapone corda=art:corda-saltare biglie=art:br-bolas-de-gude flauto=music/flute pianoforte=music/piano campanella=christmas/bell monopattino=vehicles/scooter
vestiti: pantaloni=clothing/pants scarpa=art:gympasko scarpe=d:it-scarpe calzini=accessories/sock cappotto=clothing/coat impermeabile=art:regnjacka pigiama=clothing/pajamas guanti=accessories/glove muffole=winter/mittens muffola=accessories/mitten berretto_di_lana=accessories/beanie occhiali_da_sole=accessories/sunglasses casco=art:casque-velo sandali=beach/sandals costume=clothing/swimsuit
corpo: bocca=body parts/mouth lingua=body parts/tongue piede=body parts/foot ginocchio=body parts/knee testa=body parts/head occhi=body parts/eye orecchie=body parts/ear collo=body parts/neck
cibo: pane=bakery/bread uova=At the Supermarket/egg succo=breakfast/juice mele=fruits/apple minestra=art:suppe pasta=At the Supermarket/pasta prugna=fruits/plum albicocca=fruits/apricot mandarino=fruits/clementine cetriolo=vegetables/cucumber torta_di_compleanno=art:geburtstagstorte acqua_nel_bicchiere=art:glas lampone=fruits/raspberry
natura: tana=d:it-tana ulivo=art:olivo-albero pozzanghera=weather/puddle pioggia=spring/rain neve=winter/snowflake pupazzo_di_neve=winter/snowman bosco=camping/forest cespuglio=d:it-siepe siepe=d:it-siepe mare=art:nordisk-strand spiaggia=art:nordisk-strand mais=vegetables/corn stelle=art:stjernehimmel palma=tree/palm pino=tree/pine alveare=art:bikupa ragnatela=art:edderkoppnett piuma=easter/feather mucchio_di_foglie=art:lovhog spaventapasseri=miscellaneous/scarecrow portafoglio=accessories/wallet lavastoviglie=around the house/dishwasher mongolfiera=Things That Fly/hot_air_balloon arcobaleno=spring/rainbow temporale=weather/thunderstorm
posti: biblioteca=art:buecherei farmacia=art:it-farmacia panificio=art:it-panificio piazza=art:it-piazza scuola=art:it-scuola parco=activities/playground faro=beach/lighthouse pozzo=art:br-poco castello=art:burg semaforo=art:it-semaforo-verde autobus=vehicles/bus camion=vehicles/truck gru=vehicles/crane tram=art:strassenbahn grattacielo=art:hochhaus fiume=camping/river
persone: maestra=occupations/teacher collaboratrice=art:it-collaboratrice vigile=art:it-vigile-urbana dottore=hospital/doctor bibliotecaria=occupations/librarian pompiere=occupations/firefighter postino=occupations/mail_carrier fata=art:fee strega=art:sorciere re=d:it-re folletto=christmas/elf nonno=d:mens-papi nonna=d:mens-mamie mamma=d:mens-maman bambina=toys/girl
cose: regalo=christmas/present termometro=hospital/thermometer cerotto=art:pflaster binocolo=camping/binoculars bussola=art:kompass medaglia=accessories/medal scatola=post office/package carte=toys/cards clessidra=art:clessidra imbuto=art:imbuto mangiatoia=art:mangiatoia-uccelli lana=art:gomitolo schiaccianoci=art:schiaccianoci-attrezzo asciugamano=d:it-asciugamano portaombrelli=d:it-portaombrelli salvagente=d:it-salvagente portachiavi=d:it-portachiavi canna_da_pesca=camping/fishing_rod rete=beach/net chiavi=around the house/key valigia=d:it-valigia valigetta=d:it-valigetta
facce: felice=emotions/happy triste=emotions/sad arrabbiato=emotions/angry spaventato=emotions/scared stanco=emotions/tired sorpreso=emotions/surprised
`.split('\n').filter((l) => /^\w+: /.test(l)).flatMap((l) => [...l.replace(/^\w+: /, '').matchAll(/([^\s=]+)=(.+?)(?= [^\s=]+=|$)/g)].map((m) => [m[1], m[2].trim()]))));
/** a word without a picture never stops the module from loading: only the page that needs it fails when it is built */
const P = (w) => (PICS[w] || PICS[w.replace(/ /g, '_')] || 'no picture for/' + w).replace(/^art:/, 'sachunterricht/');
/** "gatto" -> ['gatto', path]; "x=folder/file" gives the path itself; an underscore is a space, two in a path as well */
const p = (t) => { const i = t.indexOf('='); return i > 0 ? [t.slice(0, i).replace(/_/g, ' '), t.slice(i + 1).replace(/^art:/, 'sachunterricht/').replace(/__/g, ' ')] : [t.replace(/_/g, ' '), P(t)]; };
const ps = (s) => (Array.isArray(s) ? s : s.split(/\s+/).filter(Boolean)).map((x) => (Array.isArray(x) ? x : p(x)));
/** one right picture among wrong ones: v('Chi fa «muu»?', 'mucca', 'cavallo pecora') */
const v = (say, r, x, more = {}) => ({ say, r: Array.isArray(r) ? r : p(r), x: ps(x), ...more });

/* ---------------------------------------------------------------- sillabe: one clap each, divided by the rule */
const SIL = Object.fromEntries(`
re gru
so-le lu-na ma-no na-so ca-sa ca-ne pa-ne ra-na to-po ro-sa me-la pe-ra va-so na-ve tre-no or-so gat-to pal-la mu-lo fa-ta u-va a-pe lu-po da-do ni-do ve-la ne-ve la-na la-go ma-re mo-to gon-na let-to por-ta stel-la vol-pe ti-gre pe-sce bru-co la-ma pal-ma gom-ma pi-no ze-bra scar-pa tor-ta li-bro ten-da pan-da ca-pra muc-ca mo-sca ra-gno fo-ca pon-te col-la fo-glia pa-sta
ba-na-na ma-ti-ta ca-ro-ta ge-la-to lu-ma-ca far-fal-la for-mi-ca om-brel-lo ca-val-lo li-mo-ne pa-ta-ta fra-go-la co-ro-na cu-sci-no ca-mi-no pul-ci-no gi-raf-fa bot-to-ne trot-to-la tam-bu-ro ca-stel-lo la-va-gna mi-ne-stra ta-vo-lo ba-le-na del-fi-no can-gu-ro lam-pa-da can-de-la bic-chie-re fi-ne-stra mu-li-no me-lo-ne pin-gui-no co-ni-glio gal-li-na cam-mel-lo bot-ti-glia pi-gia-ma ca-sta-gna co-me-ta pa-del-la
tar-ta-ru-ga e-le-fan-te po-mo-do-ro coc-ci-nel-la bi-ci-clet-ta te-le-fo-no la-va-tri-ce ri-no-ce-ron-te e-li-cot-te-ro pi-pi-strel-lo mon-gol-fie-ra ar-co-ba-le-no o-ro-lo-gio fi-sar-mo-ni-ca pap-pa-gal-lo se-ma-fo-ro ca-ra-mel-la mar-ghe-ri-ta tu-li-pa-no pe-pe-ro-ne lu-cer-to-la cioc-co-la-to
`.split(/\s+/).filter(Boolean).map((q) => [q.replace(/-/g, ''), q.split('-')]));
/** names are given with their hyphens where they are used: 'So-fi-a' */
const SILL = (w) => { const k = String(w).toLowerCase(); if (SIL[k]) return SIL[k]; throw new Error('it-lit-k: no syllables for ' + w); };
const BATT = (w) => SILL(w).length, divisa = (s) => String(s).split(/[\s-]+/).filter(Boolean);
/* ---------------------------------------------------------------- suoni: every sound heard, one letter */
const SUONI = Object.fromEntries('r-e n-o s-ì u-v-a a-p-e s-o-l-e m-e-l-a l-u-n-a r-a-n-a n-a-s-o v-a-s-o t-o-p-o m-a-n-o l-u-p-o n-i-d-o d-a-d-o p-e-r-a n-a-v-e l-a-m-a p-i-n-o f-a-r-o m-o-t-o t-u-b-o d-i-t-o m-a-r-e n-e-v-e f-i-o-r-e p-i-e-d-e a-e-r-e-o'.split(' ').map((s) => [s.replace(/-/g, ''), s.split('-')]));
const SUON = (w) => { if (!SUONI[w]) throw new Error('it-lit-k: no sounds for ' + w); return SUONI[w]; };
module.exports = { PICS, P, p, ps, v, SIL, SILL, BATT, divisa, SUONI, SUON, VOC: /^[aeiouàèéìòù]+$/ };
