#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO and SO (2026-12-21, HANDOFF item e): every lesson of the two Swedish year designs
 * (design.sv.no.json, design.sv.so.json; förskoleklass and åk 1-3) into a NEW unit of its design, subject `science`
 * (shown as "NO", teknik included) or `social` (shown as "SO"), and one year plan per grade and subject.
 *
 *  - Every lesson stands on ONE teaching point and hands out only pages of that point; its second real asset is its
 *    hands-on routine (scripts/units/notes/sv-no.js, sv-so.js), a tool or a live activity.
 *  - The Lgr22 lines of the design row stay on the lesson (`cites`): the page shows them (assemble.js, citedStandards).
 *  - A worksheet type two lessons of the year hand out is SPLIT between them: by level (`core`, `noEasy`, `noHard`) where
 *    it has one page per level, else by copy (`prefer` its own part, `avoid` the other lesson's part), so that no
 *    child meets the same page twice.
 *  - The design lesson no-3-074 (lake and sea) is two lessons: its two pages stand on two points.
 *
 *   node scripts/units/year/place-ready-noso.sv.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-noso.sv.js --replace  replaces the NO/SO units and plans it wrote before
 *   node scripts/units/year/place-ready-noso.sv.js --list     the lessons as JSON, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { pagesOf } = require('../catalog.js');
const file = (f) => path.join(REPO, f);
const J = (f) => JSON.parse(fs.readFileSync(file(f), 'utf8'));
// design key → [point or point#id, types, options]
const S = {
  'no-k-001': ['K:autumn-finds-sort', 'K-745'],
  'no-k-002': ['K:fruit-vegetable', 'K-202'],
  'no-k-003': ['K:animal-groups-homes', 'K-204 K-209'],
  'no-k-004': ['K:living-nonliving', 'K-201'],
  'no-k-005': ['K:right-of-public-access', 'K-746', { noHard: ['K-746'] }],
  'no-k-006': ['K:day-night', 'K-208'],
  'no-k-007': ['K:human-body', 'K-363 K-360'],
  'no-k-008': ['K:healthy-food', 'K-203'],
  'no-k-009': ['K:snow-ice-melt', 'K-747'],
  'no-k-010': ['K:what-things-are-for', 'K-748', { noHard: ['K-748'] }],
  'no-k-011': ['K:build-towers-bridges', 'K-749'],
  'no-k-012': ['K:plant-needs', 'K-376'],
  'no-1-013': ['K:seasons', 'K-322 K-339'],
  'no-1-014': ['1:tree-parts', 'G1-754'],
  'no-1-015': ['1:tree-leaves-fruits', 'G1-764'],
  'no-1-016': ['1:mushrooms-look-never-taste', 'G1-769'],
  'no-1-017': ['K:seasons#djuren-pa-vintern', 'G1-753'],
  'no-1-018': ['1:body-parts', 'G1-356'],
  'no-1-019': ['1:five-senses', 'G1-357 G1-358'],
  'no-1-020': ['1:five-senses#sinnesstationer', 'G1-770'],
  'no-1-021': ['1:healthy-habits', 'G1-403 G1-404'],
  'no-1-022': ['1:plate-model-lunch', 'G1-771'],
  'no-1-023': ['3:changes-of-state', 'G3-719', { core: { 'G3-719': 1 }, noHard: ['G3-719'] }],
  'no-1-024': ['2:ice-melt-fastest', 'G2-595'],
  'no-1-025': ['1:animal-tracks', 'G1-772'],
  'no-1-026': ['1:sink-float', 'G1-204 G1-399'],
  'no-1-027': ['K:what-things-are-for#uppfinn-battre', 'K-748', { core: { 'K-748': 3 }, noEasy: ['K-748'] }],
  'no-1-028': ['1:materials-recycling', 'G1-364'],
  'no-1-029': ['3:inventions', 'G3-736', { core: { 'G3-736': 1 }, noHard: ['G3-736'] }],
  'no-1-030': ['2:stable-tower', 'G2-700'],
  'no-1-031': ['1:spring-flowers', 'G1-765'],
  'no-1-032': ['1:plant-parts', 'G1-376'],
  'no-1-033': ['1:life-cycles', 'G1-388'],
  'no-1-034': ['K:animal-babies', 'K-205'],
  'no-2-035': ['2:habitats-adaptations', 'G3-712', { activity: null }],
  'no-2-036': ['1:habitats-needs', 'G1-202 G1-206', { core: { 'G1-202': 3, 'G1-206': 3 }, noEasy: ['G1-202', 'G1-206'] }] /* level 2 has birds and insects that live on land under «Luft», and a fox under «Köttätare» */,
  'no-2-037': ['1:animal-classes-coverings', 'G1-201 G1-205'],
  'no-2-038': ['2:food-chains', 'G2-698'],
  'no-2-039': ['2:forest-species-hunt', 'G2-742'],
  'no-2-040': ['2:air-takes-space', 'G2-682'],
  'no-2-041': ['3:changes-of-state#vattnet-byter-form', 'G3-719', { noEasy: ['G3-719'] }],
  'no-2-042': ['2:evaporation-diary', 'G2-744'],
  'no-2-043': ['2:filter-water', 'G2-745'],
  'no-2-044': ['2:dissolving', 'G2-691'],
  'no-2-045': ['1:shadows-near-far', 'G2-689'],
  'no-2-046': ['1:light-through-materials', 'G1-630'],
  'no-2-047': ['1:vibrations-make-sound', 'G1-626'],
  'no-2-048': ['3:the-eye', 'G3-726'],
  'no-2-049': ['3:what-magnets-pull', 'G3-585'],
  'no-2-050': ['3:magnet-poles', 'G3-722'],
  'no-2-051': ['2:simple-machines', 'G2-746'],
  'no-2-052': ['2:rolling-vehicles', 'G2-701'],
  'no-2-053': ['2:life-cycles', 'G2-365 G2-366'],
  'no-2-054': ['2:small-animals-in-the-grass', 'G2-743'],
  'no-2-055': ['2:be-a-pollinator', 'G2-601'],
  'no-2-056': ['2:seeds-on-the-move', 'G2-600'],
  'no-3-057': ['3:skeleton-muscles', 'G3-215'],
  'no-3-058': ['3:measure-pulse', 'G3-216'],
  'no-3-059': ['3:way-of-the-food', 'G3-217'],
  'no-3-060': ['2:healthy-habits-why', 'G2-379'],
  'no-3-061': ['3:gravity-falling-balls', 'G3-218'],
  'no-3-062': ['3:balance-devices', 'G3-422'],
  'no-3-063': ['3:friction', 'G3-583'],
  'no-3-064': ['3:fair-test-ramp', 'G3-219'],
  'no-3-065': ['2:day-and-night', 'G2-368'],
  'no-3-066': ['2:moon-phases', 'G2-367'],
  'no-3-067': ['3:planets', 'G3-394 G3-395'],
  'no-3-068': ['3:people-in-space-timeline', 'G3-220'],
  'no-3-069': ['3:computer-in-out-store', 'G3-221'],
  'no-3-070': ['3:controlled-by-a-program', 'G3-222'],
  'no-3-071': ['3:program-a-traffic-light', 'G3-223'],
  'no-3-072': ['3:electricity-safety', 'G3-724'],
  'no-3-073': ['3:water-cycle', 'G3-385'],
  'no-3-074': ['3:life-in-a-lake', 'G3-224'],
  'no-3-074b': ['3:life-by-the-sea', 'G3-225'],
  'no-3-075': ['3:life-cycles-compare', 'G3-393'],
  'no-3-076': ['3:flower-parts', 'G3-392'],
  'no-3-077': ['3:pond-dipping-field-sheet', 'G3-226'],
  'so-k-001': ['K:me-and-a-friend', 'K-750', { noHard: ['K-750'] }],
  'so-k-002': ['K:feelings', 'K-319 K-331', { tool: 'feelings-check-in' }],
  'so-k-003': ['K:take-turns-share', 'K-713'],
  'so-k-004': ['K:class-rules', 'K-712'],
  'so-k-005': ['K:rights-of-every-child', 'K-751', { noHard: ['K-751'] }],
  'so-k-006': ['K:class-vote', 'K-726'],
  'so-k-007': ['K:family', 'K-370 K-375'],
  'so-k-008': ['K:long-ago-today', 'K-716'],
  'so-k-009': ['K:community-helpers', 'K-213'],
  'so-k-010': ['K:transport-flying', 'K-210 K-206'],
  'so-k-011': ['K:birds-eye-view', 'K-377'],
  'so-k-012': ['K:wants-needs', 'K-212'],
  'so-1-013': ['K:me-and-a-friend#jag-och-min-klass', 'K-750', { core: { 'K-750': 3 }, noEasy: ['K-750'] }],
  'so-1-014': ['K:class-rules#vara-klassregler', 'K-712'],
  'so-1-015': ['K:class-vote#klassrad-vi-rostar', 'K-726'],
  'so-1-016': ['3:solve-a-conflict', 'G3-610'],
  'so-1-017': ['3:good-and-bad-secrets', 'G3-728'],
  'so-1-018': ['1:ask-someone-older#familjens-hogtider', 'G1-774'],
  'so-1-019': ['3:festivals-religions', 'G3-710'],
  'so-1-020': ['1:advent-lucia-christmas', 'G1-775'],
  'so-1-021': ['1:christmas-story', 'G1-776'],
  'so-1-022': ['K:road-safety', 'K-369 K-374'],
  'so-1-023': ['1:road-signs', 'G1-384'],
  'so-1-024': ['1:my-way-to-school-map', 'G1-777'],
  'so-1-025': ['1:be-seen-in-the-dark', 'G1-758'],
  'so-1-026': ['1:family-generations', 'G1-385 G1-386'],
  'so-1-027': ['1:family-generations#familjer-ser-olika-ut', 'G1-387'],
  'so-1-028': ['1:ask-someone-older', 'G1-774'],
  'so-1-029': ['1:school-play-long-ago', 'G1-658'],
  'so-1-030': ['1:my-timeline', 'G1-756'],
  'so-1-031': ['1:map-key', 'G1-379'],
  'so-1-032': ['1:explore-the-neighbourhood', 'G1-778'],
  'so-1-033': ['K:community-helpers#yrken-i-naromradet', 'G2-687'],
  'so-1-034': ['1:caring-for-places', 'G2-695'],
  'so-2-035': ['1:class-meeting', 'G1-773'],
  'so-2-036': ['2:majority-decides-vote', 'G2-747'],
  'so-2-037': ['K:rights-of-every-child#barnkonventionen', 'K-751', { core: { 'K-751': 3 }, noEasy: ['K-751'] }],
  'so-2-038': ['2:equal-worth', 'G2-748'],
  'so-2-039': ['2:cardinal-directions', 'G2-369 G2-371', { activity: null }],
  'so-2-040': ['1:map-key#karttecken', 'G1-379'],
  'so-2-041': ['2:sweden-nordic-map', 'G2-749'],
  'so-2-042': ['2:continents', 'G2-370'],
  'so-2-043': ['2:bible-stories-order', 'G2-750'],
  'so-2-044': ['2:religions-symbols-places', 'G2-751'],
  'so-2-045': ['2:religions-symbols-places#judendomen', 'G2-751'],
  'so-2-046': ['2:local-church-long-ago', 'G2-752'],
  'so-2-047': ['2:places-change', 'G2-618'],
  'so-2-048': ['3:inventions#gamla-foremal', 'G3-736', { core: { 'G3-736': 3 } }],
  'so-2-049': ['2:old-photo-questions', 'G2-625'],
  'so-2-050': ['2:family-relationships', 'G2-362'],
  'so-2-051': ['2:money-then-now', 'G2-754'],
  'so-2-052': ['1:prices-market', 'G1-670', { tool: 'money-mat' }],
  'so-2-053': ['1:jobs-earning-money', 'G1-667'],
  'so-2-054': ['1:saving-goal', 'G1-668'],
  'so-2-055': ['K:right-of-public-access#allemansratten', 'K-746', { core: { 'K-746': 3 }, noEasy: ['K-746'] }],
  'so-2-056': ['2:natural-cultural-landscape', 'G2-753'],
  'so-2-057': ['2:ice-age-traces', 'G2-755'],
  'so-2-058': ['2:where-it-comes-from', 'G3-718'],
  'so-3-059': ['3:first-humans', 'G3-230'],
  'so-3-060': ['3:ice-melts-first-people-north', 'G3-231'],
  'so-3-061': ['3:stone-age', 'G3-734'],
  'so-3-062': ['3:timeline-thousands-of-years', 'G3-232'],
  'so-3-063': ['3:bronze-age-rock-carvings', 'G3-233'],
  'so-3-064': ['3:runes-younger-futhark', 'G3-234'],
  'so-3-065': ['3:vikings-journeys-and-myths', 'G3-235'],
  'so-3-066': ['3:norse-and-greek-gods', 'G3-236'],
  'so-3-067': ['3:sami-stories-and-beliefs', 'G3-237'],
  'so-3-068': ['3:who-helps-in-society', 'G3-238'],
  'so-3-069': ['2:emergency-call', 'G2-686'],
  'so-3-070': ['3:fire-escape-plan', 'G3-607'],
  'so-3-071': ['3:media-safety', 'G3-882'],
  'so-3-072': ['3:check-sources', 'G3-468'],
  'so-3-073': ['3:continents-oceans', 'G3-396'],
  'so-3-074': ['3:why-people-move', 'G3-239'],
  'so-3-075': ['3:where-people-live-sweden', 'G3-240'],
  'so-3-076': ['3:news-five-questions', 'G3-241'],
  'so-3-077': ['3:energy-sources', 'G3-725'],
  'so-3-078': ['3:weigh-food-waste', 'G3-227'],
  'so-3-079': ['3:safe-bicycle', 'G3-731'],
  'so-3-080': ['3:class-environment-plan', 'G3-228'],
};
// unit of the design ("no K 1" = first NO unit of the förskoleklass) → id part, slug, search title, what the
// description lists, the subject words at its start (default: NO or SO), the unit's own title where the design's is long
const U = {
  'no K 1': ['naturen-runt-oss', 'naturen-runt-oss-forskoleklass', 'Naturen runt oss – lektionsplanering förskoleklass', 'höstpromenaden, frukt och grönsaker, djur i skogen och på gården och levande och inte levande'],
  'no K 2': ['kroppen-och-vintern', 'kroppen-och-vintern-forskoleklass', 'Kroppen och vintern – lektionsplanering förskoleklass', 'dag och natt, kroppen och sinnena, mat, sömn och rörelse och var snön smälter'],
  'no K 3': ['teknik-och-var', 'teknik-och-var-i-naturen-forskoleklass', 'Teknik och vår i naturen – planering förskoleklass', 'vad saker är till för, torn och broar, hur vi är rädda om naturen och frön som gror'],
  'no 1 1': ['hosten-i-naturen', 'hosten-i-naturen-no-ak-1', 'Hösten i naturen – lektionsplanering NO åk 1', 'årstiderna, trädets delar, löv och kottar, svampar i skogen och hur djuren gör sig redo för vintern'],
  'no 1 2': ['kroppen-och-sinnena', 'kroppen-och-sinnena-no-ak-1', 'Kroppen och våra sinnen – lektionsplanering NO åk 1', 'kroppens delar, våra fem sinnen, sinnesstationer, handtvätt och tänder, mat och sömn', null, 'Kroppen och våra sinnen'],
  'no 1 3': ['is-sno-och-vatten', 'is-sno-och-vatten-no-ak-1', 'Is, snö och vatten – lektionsplanering NO åk 1', 'is, vatten och ånga, var isen smälter fortast, djurspår i snön och vad som flyter eller sjunker', null, 'Is, snö och vatten'],
  'no 1 4': ['teknik-i-vardagen', 'teknik-i-vardagen-ak-1', 'Teknik i vardagen – lektionsplanering teknik åk 1', 'vad saker är till för, trä, metall och plast, telefonen förr och nu och torn som står', 'Teknik'],
  'no 1 5': ['varen-i-naturen', 'varen-i-naturen-no-ak-1', 'Våren i naturen – lektionsplanering NO åk 1', 'vårtecken som tussilago och blåsippa, växtens delar, från frö till planta och djurens ungar', null, 'Våren i naturen'],
  'no 2 1': ['skogen', 'skogen-no-ak-2', 'Skogen – lektionsplanering NO åk 2', 'skogens våningar, djurens livsmiljöer, djurgrupper, näringskedjor och en fältstudie i skogen'],
  'no 2 2': ['vatten-och-luft', 'vatten-och-luft-no-ak-2', 'Vatten och luft – lektionsplanering NO åk 2', 'luft som tar plats, is, vatten och ånga, avdunstning, att filtrera vatten och vad som löser sig'],
  'no 2 3': ['ljus-och-ljud', 'ljus-och-ljud-no-ak-2', 'Ljus och ljud – lektionsplanering NO åk 2', 'skuggor, material som släpper igenom ljus, vad som darrar när det låter och ögat och örat'],
  'no 2 4': ['magneter-och-mekanismer', 'magneter-och-enkla-mekanismer-ak-2', 'Magneter och enkla mekanismer – NO och teknik åk 2', 'vad magneten drar till sig, magnetens poler, hävstång och hjul och fordon som rullar', 'NO och teknik'],
  'no 2 5': ['smadjur-och-blommor', 'smadjur-och-blommor-no-ak-2', 'Smådjur och blommor – lektionsplanering NO åk 2', 'fjärilens livscykel, smådjur i gräset med håv och lupp, pollinering och hur frön sprids', null, 'Smådjur och blommor'],
  'no 3 1': ['kroppens-organ', 'kroppens-organ-och-halsa-no-ak-3', 'Kroppens organ och hälsa – lektionsplanering NO åk 3', 'skelett och muskler, hjärta och puls, matens väg genom kroppen och goda vanor', null, 'Kroppens organ och hälsa'],
  'no 3 2': ['kraft-och-rorelse', 'kraft-och-rorelse-no-ak-3', 'Kraft och rörelse – lektionsplanering NO åk 3', 'tyngdkraft, balans och tyngdpunkt, friktion och ett rättvist test med en ramp'],
  'no 3 3': ['rymden', 'rymden-no-ak-3', 'Rymden – lektionsplanering NO åk 3', 'dag och natt, månens faser, planeterna i solsystemet och människan i rymden'],
  'no 3 4': ['programmering-och-teknik', 'programmering-och-teknik-ak-3', 'Programmering och teknik – lektionsplanering åk 3', 'datorns delar, saker som styrs av program, att programmera ett trafikljus och säkerhet med el', 'Teknik'],
  'no 3 5': ['sjon-och-havet', 'sjon-och-havet-no-ak-3', 'Sjön och havet – lektionsplanering NO åk 3', 'vattnets kretslopp, livet i sjön och vid havet, livscykler, blommans delar och håvning', null, 'Sjön och havet'],
  'so K 1': ['jag-du-och-vi', 'jag-du-och-vi-forskoleklass', 'Jag, du och vi – lektionsplanering förskoleklass', 'vem jag är, känslor och kompisar, att turas om och dela och regler i leken'],
  'so K 2': ['rattigheter-och-familj', 'barns-rattigheter-och-min-familj-forskoleklass', 'Barns rättigheter och min familj – förskoleklass', 'alla barns rättigheter, att rösta tillsammans, min familj och när mormor var liten'],
  'so K 3': ['var-hemort', 'var-hemort-forskoleklass', 'Vår hemort – lektionsplanering förskoleklass', 'yrken på hemorten, buss, båt och flyg, saker sedda uppifrån och behov och önskningar'],
  'so 1 1': ['vi-i-klassen', 'vi-i-klassen-so-ak-1', 'Vi i klassen – lektionsplanering SO åk 1', 'vilka vi är, klassregler, klassråd med omröstning, att bli sams igen och att min kropp är min'],
  'so 1 2': ['hogtider-och-traditioner', 'hogtider-och-traditioner-so-ak-1', 'Högtider och traditioner – lektionsplanering SO åk 1', 'familjernas högtider, id och chanukka, advent och lucia och berättelsen om Jesus födelse'],
  'so 1 3': ['trafiken-och-skolvagen', 'trafiken-och-skolvagen-so-ak-1', 'Trafiken och skolvägen – lektionsplanering SO åk 1', 'trafikljus och övergångsställe, trafikmärken, en karta över skolvägen och reflexen i mörkret'],
  'so 1 4': ['familj-forr-och-nu', 'min-familj-forr-och-nu-so-ak-1', 'Min familj förr och nu – lektionsplanering SO åk 1', 'släktträdet, olika familjer, att intervjua någon äldre, barns liv förr och min tidslinje'],
  'so 1 5': ['naromradet-och-yrken', 'naromradet-och-yrken-so-ak-1', 'Närområdet och yrken – lektionsplanering SO åk 1', 'kartan, en upptäcktsfärd i närområdet, yrken nära skolan och hur vi är rädda om vår plats'],
  'so 2 1': ['demokrati-barnkonventionen', 'demokrati-och-barnkonventionen-so-ak-2', 'Demokrati och barnkonventionen – planering SO åk 2', 'klassråd, majoritet och minoritet, barnkonventionen och alla människors lika värde'],
  'so 2 2': ['sverige-pa-kartan', 'sverige-pa-kartan-so-ak-2', 'Sverige på kartan – lektionsplanering SO åk 2', 'väderstrecken, kartans tecken, Sverige och Norden på kartan och jordens världsdelar'],
  'so 2 3': ['religionernas-berattelser', 'religionernas-berattelser-och-hogtider-ak-2', 'Religionernas berättelser – lektionsplanering SO åk 2', 'berättelser ur Bibeln, islam och moskén, judendomen och synagogan och kyrkan förr i tiden'],
  'so 2 4': ['hemortens-historia', 'hemortens-historia-so-ak-2', 'Hemortens historia – lektionsplanering SO åk 2', 'hur platser förändras, vad gamla föremål berättar, gamla bilder som källa och släkten'],
  'so 2 5': ['pengar-och-arbete', 'pengar-och-arbete-so-ak-2', 'Pengar och arbete – lektionsplanering SO åk 2', 'pengar förr och nu, vad saker kostar, arbete och lön och att spara till något'],
  'so 2 6': ['allemansratten-och-landskapet', 'allemansratten-och-landskapet-so-ak-2', 'Allemansrätten och landskapet – planering SO åk 2', 'allemansrätten, natur- och kulturlandskap, spår av istiden och varifrån maten kommer'],
  'so 3 1': ['stenaldern', 'stenaldern-so-ak-3', 'Stenåldern – lektionsplanering SO åk 3', 'de första människorna, hur Norden befolkades, från jägare till bönder och tidslinjen'],
  'so 3 2': ['bronsalder-jarnalder-vikingar', 'bronsaldern-jarnaldern-och-vikingarna-ak-3', 'Bronsåldern, järnåldern och vikingarna – SO åk 3', 'hällristningar, runor, vikingar, nordiska och grekiska gudar och samiska berättelser', null, 'Bronsåldern, järnåldern och vikingarna'],
  'so 3 3': ['trygghet-i-samhallet', 'trygghet-i-samhallet-so-ak-3', 'Trygghet i samhället – lektionsplanering SO åk 3', 'samhällets viktiga funktioner, att ringa 112, utrymning vid brand, trygghet på nätet och källkritik'],
  'so 3 4': ['varlden-och-flytten', 'varlden-och-manniskor-som-flyttar-so-ak-3', 'Världen och människor som flyttar – SO åk 3', 'världsdelar och världshav, varför människor flyttar, var i Sverige vi bor och nyheter för barn'],
  'so 3 5': ['hallbar-framtid', 'hallbar-framtid-so-ak-3', 'Hållbar framtid – lektionsplanering SO åk 3', 'energi i skolan, matsvinn, att cykla säkert och en miljöplan för klassen'],
};
const SUBJ = { no: 'science', so: 'social' }, G = { K: 'förskoleklass', 1: 'åk 1', 2: 'åk 2', 3: 'åk 3' };
const GRADES = ['K', '1', '2', '3'];
const matches = {}, design = {};
for (const s of ['no', 'so']) { design[s] = J(`scripts/units/year/design.sv.${s}.json`); for (const r of J(`scripts/units/year/match.sv.${s}.json`).matches) matches[s + '|' + r.grade + '|' + r.title] = r.key.slice(3); }
const pages = pagesOf('sv');
// a point another subject's lesson stands on already (Känslor in svenska): the NO/SO lesson gets an id from its unit
const taken = new Set(J('frontend/content/units/defs/sv.json').units.filter((u) => u.subject !== 'science' && u.subject !== 'social').flatMap((u) => u.lessons.map((l) => l.id || l.point)));
// förskoleklass: the design's two long units of six lessons become three of four (a year plan has at least three units),
// in the order of the school year
const K_UNITS = {
  no: [['Naturen runt oss', [1, 2, 3, 4]], ['Kroppen och vintern', [6, 7, 8, 9]], ['Teknik och vår i naturen', [10, 11, 5, 12]]],
  so: [['Jag, du och vi', [1, 2, 3, 4]], ['Barns rättigheter och min familj', [5, 6, 7, 8]], ['Vår hemort', [9, 10, 11, 12]]],
};
for (const s of ['no', 'so']) { const rows = design[s].K.units.flatMap((u) => u.lessons); design[s].K = { units: K_UNITS[s].map(([title, ns]) => ({ title, lessons: ns.map((n) => rows[n - 1]) })) }; }
const units = [], placed = [], seen = new Set();
for (const s of ['no', 'so']) for (const g of GRADES) design[s][g].units.forEach((du, i) => {
  const k = `${s} ${g} ${i + 1}`, [idp, slug, metaTitle, about, label, title] = U[k];
  const id = `sv-${g === 'K' ? 'f' : g}-${s}-${idp}`, lessons = [];
  const add = (key, row) => {
    const [pk, types, o = {}] = S[key]; if (seen.has(key)) throw new Error(key + ' twice'); seen.add(key);
    const l = { point: pk.split('#')[0] }; if (pk.includes('#')) l.id = pk; else if (taken.has(pk)) l.id = pk + '#' + idp;
    l.types = types.split(' ');
    for (const f of ['core', 'noEasy', 'noHard']) if (o[f]) l[f] = o[f];
    l.tool = o.tool || null; if ('activity' in o) l.activity = o.activity;
    if (row.days === 3) l.days = 3;
    l.cites = row.cites;
    lessons.push(l); placed.push({ key, unit: id, grade: g, subject: SUBJ[s], l, design: row });
  };
  for (const row of du.lessons) { const key = matches[s + '|' + g + '|' + row.title]; if (!key) throw new Error('no match row for ' + row.title); add(key, row); if (S[key + 'b']) add(key + 'b', row); }
  let d = (g === 'K' ? 'Förskoleklass' : (label || s.toUpperCase()) + ' ' + G[g]) + `: lektionsplanering om ${about}. ${lessons.length} lektioner med lärarkommentar och arbetsblad.`;
  if (d.length < 135) d = d.replace(/arbetsblad\.$/, 'arbetsblad till varje lektion.');
  if (d.length > 160) d = d.replace('lärarkommentar och ', '');
  if (d.length < 110 || d.length > 170 || metaTitle.length > 60) throw new Error(k + ': description ' + d.length + ', title ' + metaTitle.length + ': ' + d);
  units.push({ id, slug, status: 'live', grade: g, subject: SUBJ[s], title: title || du.title, metaTitle, metaDescription: d, weeks: 1, lessons });
});
for (const k of Object.keys(S)) if (!seen.has(k)) throw new Error(k + ' is not placed');
// split a type between the lessons that hand it out, by copy (see the head)
const uses = {}; for (const x of placed) for (const t of x.l.types) (uses[t] = uses[t] || []).push(x.l);
for (const [t, ls] of Object.entries(uses)) {
  if (ls.length < 2 || ls.some((l) => l.core || l.noEasy || l.noHard)) continue;
  ls.forEach((l, i) => {
    const own = [], other = [];
    for (const r of ['easy', 'core', 'hard']) { const xs = pages.get(t)[r]; if (xs.length >= ls.length) xs.forEach((p, j) => (Math.floor(j * ls.length / xs.length) === i ? own : other).push(p.slug)); }
    // the interview sheet: its odd copies ask about a festival, its even copies about childhood long ago
    l.prefer = own; l.avoid = other;
  });
}
if (process.argv.includes('--list')) { console.log(JSON.stringify(placed, null, 1)); process.exit(0); }
const PLAN = (s, g) => {
  const w = s === 'so' ? 'SO' : 'NO och teknik';
  return { id: `plan-${g.toLowerCase()}-${SUBJ[s]}`, slug: `planering-${s === 'so' ? 'so' : 'no-och-teknik'}-${g === 'K' ? 'forskoleklass' : 'ak-' + g}`, grade: g, subject: SUBJ[s],
    title: `${w} ${G[g]}: planering för {weeks} veckor`, metaTitle: `Planering ${w} ${G[g]} – {weeks} veckor`,
    metaDescription: `{units} arbetsområden i ${w} för ${G[g]} i den ordning ni arbetar med dem, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.`,
    units: units.filter((u) => u.grade === g && u.subject === SUBJ[s]).map((u) => u.id) };
};
const DF = 'frontend/content/units/defs/sv.json', defs = J(DF);
const mine = (x) => x.subject === 'science' || x.subject === 'social';
if (defs.units.some(mine)) {
  if (!process.argv.includes('--replace')) throw new Error('NO/SO units exist: this script ran before (--replace)');
  defs.units = defs.units.filter((x) => !mine(x)); defs.plans = defs.plans.filter((x) => !mine(x));
}
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const keys = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
for (const u of units) {
  if (defs.units.some((x) => x.slug === u.slug || x.id === u.id)) throw new Error(u.id + ': id or slug exists');
  for (const l of u.lessons) {
    const p = points.get(l.point), key = l.id || l.point;
    if (!p) throw new Error('no point ' + l.point);
    for (const t of l.types) if (!p.types.includes(t) && !(p.sharedTypes || []).includes(t)) throw new Error(l.point + ' has no type ' + t);
    if (keys.has(key)) throw new Error(key + ' is a lesson already'); keys.add(key);
  }
}
defs.units.push(...units);
for (const s of ['no', 'so']) for (const g of GRADES) defs.plans.push(PLAN(s, g));
fs.writeFileSync(file(DF), JSON.stringify(defs, null, 1) + '\n');
console.log(units.length + ' units, ' + placed.length + ' lessons, 8 plans written');
