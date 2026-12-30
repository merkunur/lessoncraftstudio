/**
 * it-lit-12-figure.js: the pictures of Batch it-lit-12 (Italian classes prima and seconda, 2026-12-30): word -> picture. The bank of it-lit-1
 * and the words that batch did not need. 'q:<id>' = drawn in types/_shared/native/_it-lit-12-disegni.js. Every picture was looked at beside
 * its word: the word is the one an Italian child says.
 */
'use strict';
const F = Object.fromEntries(Object.entries(require('./it-lit-1-figure.js')).map(([k, v]) => [k, { p: v.p }]));
for (const x of `
lanterna=camping/lantern;torcia=camping/flashlight;pigna del bosco=sachunterricht/tannenzapfen;foglia di platano=sachunterricht/platano-foglia;mare=beach/wave;bosco=camping/forest;mercato=sachunterricht/it-mercato-vento;piazza=sachunterricht/it-piazza;
cane che corre=pets/dog;pettirosso=birds 2/robin;merlo=sachunterricht/amsel;passero=birds 2/sparrow;pupazzo di neve=winter/snowman;slitta=winter/sled;cappotto=winter/coat;casetta=camping/cabin;
cicala=sachunterricht/cicala;colomba=sachunterricht/colomba-pace;osso=q:osso;uovo d’oro=sachunterricht/mx-huevo-oro;sole che brilla=weather/sun;vento=q:vento;fiume=camping/river;fiocco di neve=weather/snowflake;chicco=q:chicco;
costruzioni=toys/blocks;burattini=sachunterricht/guignol;libro chiuso=q:chiuso;libro aperto=q:aperto;libro finito=q:finito;sveglia=around the house/alarm_clock;
bambino che dipinge=activities/painting;bambino che corre=activities/running;bambina che salta=activities/jumping;bambina che balla=activities/dancing;che suona il piano=activities/piano;che canta=activities/singing;che cucina=activities/baking;che gioca a calcio=activities/soccer;che pesca=activities/fishing;che va in bici=activities/biking;che legge=activities/reading;che scrive=activities/writing;che pattina=activities/skating;
maestra=occupations/teacher;bibliotecaria=occupations/librarian;dottoressa=occupations/doctor;pompiere=occupations/firefighter;contadino=occupations/farmer;giardiniera=occupations/gardener;fornaio=occupations/baker;panificio=sachunterricht/it-panificio;farmacia=sachunterricht/it-farmacia;sindaca=sachunterricht/it-sindaca;biblioteca=sachunterricht/buecherei;collaboratrice scolastica=sachunterricht/it-collaboratrice;postina=occupations/mail_carrier;
talpa=q:talpa;lepre=sachunterricht/hare;civetta=sachunterricht/civetta;rapa=q:rapa;gomitolo di lana=sachunterricht/gomitolo;pozzanghera=weather/puddle;cassetta della posta=sachunterricht/it-cassetta-posta;carte=toys/cards;valigia=q:valigia;borraccia=sachunterricht/trinkflasche;merenda=sachunterricht/brotdose;
foglio piegato=q:p1;foglio a casetta=q:p2;foglio con la riga=q:p3;foglio a freccia=q:p4;foglio a punta=q:p5;foglio colorato=q:v1;foglio con le prime pieghe=q:v2;striscia piegata=q:v3;ventaglio di carta=q:v4;
striscia di cartoncino=q:s1;striscia colorata=q:s2;striscia con il buco=q:s3;vasetto di terra=q:f1;fagiolo nella terra=q:f2;acqua sul vasetto=q:f3;piantina nel vasetto=q:f4;
stambecco=sachunterricht/stambecco;tartaruga marina=ocean life/sea_turtle;lucertola=forest creatures/lizard;pipistrello=forest creatures/bat;fenicottero=birds/flamingo;picchio=birds 2/woodpecker;farfalla sul fiore=insects and bugs/butterfly;lombrico=forest creatures/earthworm;ghiandaia=sachunterricht/ghiandaia;marmotta=sachunterricht/marmotta;capriolo=sachunterricht/capriolo;rospo=sachunterricht/br-sapo;
panino=q:panino;succo=beach/juice_box;corda=sachunterricht/corda-saltare;fischietto dell’arbitro=accessories/whistle;clessidra=sachunterricht/clessidra;segnalibro=q:segnalibro;
pinocchio=sachunterricht/pinocchio;orco=sachunterricht/ogre;castello=sachunterricht/burg;strega=sachunterricht/sorciere;fata=sachunterricht/fee;corona=accessories/crown;stivali=clothing/boots;zucca=vegetables/pumpkin;specchio=around the house/mirror;
barchetta di carta=q:barchetta;cappello di carta=q:cappello;aereo di carta=q:aereo;busta=post office/envelope;francobollo=q:francobollo;pagina a fumetti=q:fumetto;teatro=sachunterricht/guignol;
trenino=toys/train;nave=vehicles/ship;treno=sachunterricht/treno-alta-velocita;tavolo=around the house/table;finestra=around the house/window;cuscino=around the house/cushion;girotondo=sachunterricht/girotondo;ciotola=around the house/bowl;semi=q:semi;annaffiatoio=spring/watering_can;ape sul fiore=insects and bugs/bee;
stivali di gomma=spring/rain_boots;castello di sabbia=beach/sandcastle;bruco verde=insects and bugs/caterpillar;camino acceso=winter/fireplace;
`.split(/[;\n]+/).map((q) => q.trim()).filter(Boolean)) { const i = x.indexOf('='); F[x.slice(0, i)] = { p: x.slice(i + 1) }; }
module.exports = F;
