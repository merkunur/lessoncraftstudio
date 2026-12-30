/**
 * it-lit-3-figure.js: the pictures of Batch it-lit-3 (Italian classe terza: reading, writing, speaking, 2026-12-30): word -> picture. The
 * bank of it-lit-23 and the words this batch adds. 'q:<id>' = drawn in types/_shared/native/_it-lit-3-disegni.js. Every picture was looked at
 * beside its word and its text.
 */
'use strict';
const F = Object.fromEntries(Object.entries(require('./it-lit-23-figure.js')).map(([k, v]) => [k, { p: v.p }]));
for (const x of `
corvo=sachunterricht/mx-cuervo;nido con le uova=sachunterricht/br-ninho-ovos;pescatori=sachunterricht/pescatori-barca;etna=sachunterricht/volcan-lave;nonna abbraccia=sachunterricht/situation-oma-umarmung
muretto a secco=sachunterricht/muretto-secco;soffione=sachunterricht/pusteblume;edicola=sachunterricht/it-edicola;salvagente=beach/lifeguard;monopattino=vehicles/scooter;giradischi=sachunterricht/giradischi;calamaio=sachunterricht/calamaio
carretto=sachunterricht/br-carroca;telefono con la rotella=around the house/telephone;lume a petrolio=sachunterricht/lume-petrolio;tram=sachunterricht/strassenbahn;delfino=ocean life/dolphin;civetta=sachunterricht/civetta
pennello=tools/paint_brush;scuolabus=sachunterricht/it-scuolabus;ascensore=sachunterricht/hissi
pallone=q:pallone;cervo=camping/deer;rubinetto=around the house/faucet;canna da pesca=camping/fishing_rod;cucina=around the house/kitchen;bicicletta=toys/bicycle
piazza=sachunterricht/it-piazza;mercato=sachunterricht/it-mercato-vento;alpi=sachunterricht/it-alpi;scogli=sachunterricht/it-costa-rocciosa;vigna=sachunterricht/it-vigna
lucciola=camping/firefly;camper=camping/camper;teiera=kitchen tools/teapot;gondola=sachunterricht/gondola
`.split(/[;\n]+/).map((q) => q.trim()).filter(Boolean)) { const i = x.indexOf('='); F[x.slice(0, i)] = { p: x.slice(i + 1) }; }
module.exports = F;
