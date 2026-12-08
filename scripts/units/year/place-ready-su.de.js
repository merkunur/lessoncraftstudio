#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht (2026-12-08): every lesson of the German Sachunterricht year design
 * (scripts/units/year/design.de.sachunterricht.json; Klasse 1: 8 units, 34 lessons; Klasse 2: 9 units, 36 lessons;
 * Klasse 3: 8 units, 33 lessons) into a NEW unit of its design, subject `sachunterricht` (the subject the site carries
 * for Germany: docs/daily-teaching-system/year/YEAR-DESIGN.de.sachunterricht.md, "Can the site carry one German subject
 * Sachunterricht?"), and one plan per Klasse ("Sachunterricht Klasse N: Stoffverteilung für {weeks} Wochen").
 *
 * Every lesson stands on ONE teaching point (scripts/units/year/add-points-su.de.js runs first) and hands out only the
 * pages of that point: its new German page (SU-1, SU-2, SU-3) and, where the point has them, older pages made German or
 * published in German before. Every lesson has two real assets (units/gates.js P3): its page(s) and the hands-on
 * routine of its teacher note (routine: true; scripts/units/notes/de-sachunterricht-1/2/3.js), or its page and the
 * classroom tool that models its point. A tool is added only to a NEW point (no live lesson of any language stands on
 * it): Unser Tag for the parts of one's own day, Die Geldmatte for shopping with pocket money. The Gefühlswetter models
 * the feelings point already. The design's other tools (Kalendertafel, Klassendiagramm, Sortierreifen) model points
 * that live lessons of other languages stand on, so those lessons carry their hands-on routine instead.
 * The three-day experiment lessons of the design carry `days: 3` (a third session; assemble.js: investigateDays).
 * Each lesson carries the Länder `cites` of its design row (NRW, Bayern, Sachsen): the page shows them (assemble.js,
 * option (a) of the record), because the KMK registry has no Bildungsstandards for Sachunterricht.
 *
 *   node scripts/units/year/place-ready-su.de.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-su.de.js --list     (the lessons as JSON, for the note writer)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const writeJsonLike = (f, raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(file(f), out + (raw.endsWith('\n') ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
};
const LOC = 'de';
const SUBJECT = 'sachunterricht';
// L(key, types, tool, design, opts): key = point or point#id; tool = a key of tools.json or null; design = the exact
// title of the lesson's row in the year design. R(...): a lesson whose second asset is its hands-on routine.
const L = (key, types, tool, design, o = {}) => ({ key, types, tool, design, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, design, { routine: true, ...o });
const U = (grade, id, slug, title, metaTitle, metaDescription, lessons) => ({ unit: { id, slug, status: 'live', grade, subject: SUBJECT, title, metaTitle, metaDescription, weeks: 4 }, lessons });
const UNITS = [
  // ── Klasse 1 ─────────────────────────────────────────────────────────────────────────────────────────────────────
  U('1', 'su1-wir-sind-eine-klasse', 'wir-sind-eine-klasse-sachunterricht-klasse-1', 'Wir sind eine Klasse', 'Sachunterricht Klasse 1: Wir sind eine Klasse',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zum Steckbrief „Das bin ich“, zu Gefühlen, zu unseren Klassenregeln und zum fairen Abstimmen.', [
      R('K:human-body', ['K-344'], 'Ich bin ich: Das macht mich besonders'),
      L('K:feelings', ['K-319', 'K-331'], 'feelings-check-in', 'Gefühle erkennen und zeigen'),
      R('K:class-rules', ['K-712'], 'Unsere Klassenregeln'),
      R('K:class-vote', ['K-726'], 'Abstimmen und Streit fair lösen'),
    ]),
  U('1', 'su1-sicher-auf-dem-schulweg', 'sicher-auf-dem-schulweg-sachunterricht-klasse-1', 'Sicher auf dem Schulweg', 'Sachunterricht Klasse 1: Sicher auf dem Schulweg',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zur Fußgängerampel, zum sicheren Überqueren, zu heller Kleidung im Dunkeln und zum eigenen Schulweg.', [
      R('K:road-safety', ['K-369', 'K-373'], 'Die Fußgängerampel: Rot heißt stehen'),
      R('K:road-safety#zebrastreifen-und-luecken', ['G1-767', 'K-374'], 'Sicher über die Straße: Zebrastreifen und Lücken'),
      R('1:be-seen-in-the-dark', ['G1-758'], 'Sehen und gesehen werden'),
      R('1:road-signs', ['G1-759', 'G1-384'], 'Mein Schulweg: Zeichen und gefährliche Stellen'),
    ]),
  U('1', 'su1-herbst-baeume-blaetter-fruechte', 'herbst-baeume-blaetter-und-fruechte-klasse-1', 'Herbst: Bäume, Blätter und Früchte', 'Sachunterricht Klasse 1: Herbst – Bäume, Blätter und Früchte',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zu den Teilen des Baumes, zu Laubbäumen und ihren Früchten, zum Erntekalender und zu Tieren im Winter.', [
      R('1:tree-parts', ['G1-754'], 'Der Baum: Wurzel, Stamm und Krone'),
      R('1:tree-leaves-fruits', ['G1-764'], 'Laubbäume an ihren Blättern erkennen', { days: 3 }),
      R('K:fruit-vegetable', ['G1-763', 'K-202'], 'Obst und Gemüse: Was im Herbst reif ist'),
      R('K:seasons', ['G1-753', 'K-341'], 'Wie Bäume und Tiere sich auf den Winter vorbereiten'),
    ]),
  U('1', 'su1-koerper-und-sinne', 'mein-koerper-und-meine-sinne-klasse-1', 'Mein Körper und meine Sinne', 'Sachunterricht Klasse 1: Mein Körper und meine Sinne',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zu den Körperteilen, zu den fünf Sinnen, zu Sinnesversuchen und zum Neinsagen, wenn sich etwas falsch anfühlt.', [
      R('1:body-parts', ['G1-356'], 'Mein Körper: Teile benennen'),
      R('1:five-senses', ['G1-357', 'G1-358'], 'Unsere fünf Sinne'),
      R('1:five-senses#sinne-erforschen', ['G1-361'], 'Sinne erforschen: tasten, riechen, hören, schmecken', { days: 3 }),
      R('1:say-no-go-tell', ['G1-651'], 'Mein Körper gehört mir: Nein sagen'),
    ]),
  U('1', 'su1-gesund-essen-zaehne-fit', 'gesund-essen-zaehne-putzen-fit-bleiben-klasse-1', 'Gesund essen, Zähne putzen, fit bleiben', 'Sachunterricht Klasse 1: Gesund essen, Zähne putzen, fit bleiben',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zum gesunden Frühstück, zum Ernährungskreis, zum Zähneputzen nach KAI und zu Bewegung und Schlaf.', [
      R('K:healthy-food', ['K-203'], 'Ein gesundes Frühstück und Pausenbrot'),
      R('1:nutrition-circle', ['G1-762'], 'Der Ernährungskreis'),
      R('1:healthy-habits', ['G1-752', 'G1-403'], 'Zähne putzen mit KAI'),
      R('K:sleep-play', ['K-706'], 'Bewegung, Schlaf und Freizeit'),
    ]),
  U('1', 'su1-zeit-tag-jahr-frueher-heute', 'zeit-tag-jahr-frueher-und-heute-klasse-1', 'Zeit: Tag, Jahr, früher und heute', 'Sachunterricht Klasse 1: Zeit – Tag, Jahr, früher und heute',
    'Vier Wochen Sachunterricht Klasse 1: 6 Stunden zum Tagesablauf, zum Jahreskreis, zu Festen, zur eigenen Zeitleiste, zu Spielzeug früher und zu Sachbuch und Märchen.', [
      R('1:my-day', ['G1-755'], 'Mein Tag: morgens, mittags, abends'),
      R('K:seasons#jahreskreis', ['K-322', 'K-339'], 'Woche, Monat, Jahr: der Jahreskreis'),
      R('1:festivals-of-the-year', ['G1-766'], 'Feste im Jahreslauf'),
      R('1:my-timeline', ['G1-756'], 'Meine Zeitleiste: von der Geburt bis heute'),
      R('1:school-play-long-ago', ['G1-658'], 'Spielzeug früher und heute'),
      R('1:fact-or-fiction', ['G1-757'], 'Wahr oder erfunden? Sachbuch und Märchen'),
    ]),
  U('1', 'su1-fruehling-fruehblueher-samen', 'fruehling-fruehblueher-und-samen-klasse-1', 'Frühling: Frühblüher und Samen', 'Sachunterricht Klasse 1: Frühling – Frühblüher und Samen',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zu Frühblühern, zu den Teilen der Pflanze, zum Bohnen-Tagebuch und zum Kresseversuch mit Licht und Wasser.', [
      R('1:spring-flowers', ['G1-765'], 'Frühblüher erkennen'),
      R('1:plant-parts', ['G1-376'], 'Die Teile einer Pflanze'),
      R('K:seed-journal', ['K-702'], 'Bohnen keimen lassen und beobachten', { days: 3 }),
      R('K:plant-needs', ['G1-760', 'K-376'], 'Säen und pflegen: Was Pflanzen zum Wachsen brauchen'),
    ]),
  U('1', 'su1-tiere-haustiere-bauernhof', 'tiere-um-uns-haustiere-und-bauernhof-klasse-1', 'Tiere um uns: Haustiere und Bauernhof', 'Sachunterricht Klasse 1: Haustiere und Bauernhof',
    'Vier Wochen Sachunterricht Klasse 1: 4 Stunden zur Pflege von Haustieren, zur Körpersprache von Hund und Katze, zu Tierkindern und zu dem, was Tiere uns geben.', [
      R('1:pet-care', ['G1-761'], 'Haustiere richtig pflegen'),
      R('1:dog-cat-body-language', ['G1-768'], 'Hund und Katze verstehen'),
      R('K:animal-babies', ['K-205'], 'Tiere auf dem Bauernhof und ihre Kinder'),
      R('1:animal-products', ['G1-751'], 'Was uns die Tiere geben'),
    ]),
  // ── Klasse 2 ─────────────────────────────────────────────────────────────────────────────────────────────────────
  U('2', 'su2-familie-wuensche-werbung', 'familie-wuensche-und-werbung-klasse-2', 'Familie, Wünsche und Werbung', 'Sachunterricht Klasse 2: Familie, Wünsche und Werbung',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zum Stammbaum, zu Wünschen und Bedürfnissen, zum Einkaufen mit Taschengeld und zu Werbung und Medien.', [
      R('1:family-generations', ['G1-386', 'G1-387'], 'Familien sind verschieden'),
      R('K:wants-needs', ['K-212'], 'Was wir brauchen und was wir uns wünschen'),
      L('2:pocket-money', ['G2-676'], 'money-mat', 'Einkaufen mit Taschengeld'),
      R('2:ad-detective', ['G2-677'], 'Werbung und Medien in meinem Alltag'),
    ]),
  U('2', 'su2-unser-ort-plaene-wege', 'unser-ort-plaene-und-wege-klasse-2', 'Unser Ort: Pläne und Wege', 'Sachunterricht Klasse 2: Unser Ort – Pläne und Wege',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Plänen von oben, zu Dorf und Stadt, zum sicheren Busfahren und zum Rollerparcours auf dem Schulhof.', [
      R('K:birds-eye-view', ['G2-678', 'K-377'], 'Von oben gesehen: Pläne lesen und zeichnen'),
      R('1:city-suburb-town', ['G2-679'], 'Unser Wohnort: Stadt oder Land?'),
      R('2:safe-by-bus', ['G2-680'], 'Unterwegs zu Fuß, mit Bus und Bahn'),
      R('2:scooter-course', ['G2-681'], 'Mit dem Roller durch den Parcours'),
    ]),
  U('2', 'su2-luft-wind-wetter', 'luft-wind-und-wetter-klasse-2', 'Luft, Wind und Wetter', 'Sachunterricht Klasse 2: Luft, Wind und Wetter',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Luftversuchen, zur Windbeobachtung, zum Thermometer und zum richtigen Verhalten bei Gewitter, Hitze und Glätte.', [
      R('2:air-takes-space', ['G2-682'], 'Luft ist nicht nichts'),
      R('K:wind-watch', ['K-688'], 'Wind ist bewegte Luft'),
      R('K:weather-temperature', ['K-365', 'K-364'], 'Das Thermometer: Temperatur messen'),
      R('K:weather-ready', ['G2-683'], 'Bei Gewitter, Hitze und Glätte richtig handeln'),
    ]),
  U('2', 'su2-feuer-notruf-berufe', 'feuer-notruf-112-und-berufe-klasse-2', 'Feuer, Notruf 112 und Berufe', 'Sachunterricht Klasse 2: Feuer, Notruf 112 und Berufe',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Nutzen und Gefahr des Feuers, zum Brandschutz in der Schule, zum Notruf 112 und zu Berufen in unserem Ort.', [
      R('2:fire-useful-dangerous', ['G2-684'], 'Feuer: nützlich und gefährlich'),
      R('2:fire-protection-school', ['G2-685'], 'Brandschutz in unserer Schule'),
      R('2:emergency-call', ['G2-686'], 'Notruf 112 und erste Hilfe'),
      R('K:community-helpers', ['G2-687', 'K-213'], 'Berufe in unserem Ort'),
    ]),
  U('2', 'su2-licht-schatten-magnete', 'licht-schatten-und-magnete-klasse-2', 'Licht, Schatten und Magnete', 'Sachunterricht Klasse 2: Licht, Schatten und Magnete',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zur Sonne und zu Tag und Nacht, zu Licht und Material, zur Entstehung von Schatten und zu Magneten.', [
      R('2:day-and-night', ['G2-688', 'G2-368'], 'Die Sonne: Licht, Wärme, Tag und Nacht'),
      R('1:light-through-materials', ['G1-630'], 'Licht geht durch – oder nicht'),
      R('1:shadows-near-far', ['G2-689'], 'Wie ein Schatten entsteht'),
      R('3:what-magnets-pull', ['G3-585'], 'Was zieht der Magnet an?'),
    ]),
  U('2', 'su2-wasser-und-stoffe', 'wasser-und-andere-stoffe-untersuchen-klasse-2', 'Wasser und andere Stoffe untersuchen', 'Sachunterricht Klasse 2: Wasser und andere Stoffe untersuchen',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Versuchen mit Wasser, zum Lösen von Stoffen, zum Untersuchen von Materialien und zu gefährlichen Flüssigkeiten.', [
      R('2:water-is-liquid', ['G2-690'], 'Wasser ist flüssig'),
      R('2:dissolving', ['G2-691'], 'Was löst sich in Wasser?'),
      R('1:materials-recycling', ['G1-364'], 'Stoffe mit allen Sinnen untersuchen'),
      R('1:ask-a-grown-up', ['G2-692'], 'Vorsicht: gefährliche Flüssigkeiten'),
    ]),
  U('2', 'su2-umwelt-muell-wasser-energie', 'achtsam-mit-der-umwelt-muell-wasser-energie-klasse-2', 'Achtsam mit der Umwelt: Müll, Wasser, Energie', 'Sachunterricht Klasse 2: Müll, Wasser und Energie',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zum Mülltrennen, zum Vermeiden von Müll, zum Wasser- und Stromsparen und zum Schutz unseres Schulhofs.', [
      R('K:recycling', ['K-357', 'K-366'], 'Müll trennen: Welche Tonne?'),
      R('2:avoid-waste', ['G2-693'], 'Müll vermeiden und wiederverwenden'),
      R('2:save-water-energy', ['G2-694'], 'Wasser und Strom sparen'),
      R('1:caring-for-places', ['G2-695', 'G1-661'], 'Unser Schulhof: nutzen und schützen'),
    ]),
  U('2', 'su2-wiese-und-hecke', 'wiese-und-hecke-pflanzen-und-tiere-klasse-2', 'Wiese und Hecke: Pflanzen und Tiere', 'Sachunterricht Klasse 2: Wiese und Hecke – Pflanzen und Tiere',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Wiesenpflanzen und Giftpflanzen, zu Tieren in Wiese und Hecke, zu Nahrungsketten und zur Ausbreitung von Samen.', [
      R('2:meadow-plants', ['G2-696'], 'Pflanzen der Wiese bestimmen'),
      R('1:habitats-needs', ['G2-697', 'G1-398'], 'Tiere in Wiese und Hecke'),
      R('2:food-chains', ['G2-698'], 'Wer frisst wen? Nahrungsketten'),
      R('2:seeds-on-the-move', ['G2-600'], 'Wie Pflanzen sich ausbreiten'),
    ]),
  U('2', 'su2-werkzeuge-tuerme-fahrzeuge', 'werkzeuge-tuerme-und-fahrzeuge-klasse-2', 'Werkzeuge, Türme und Fahrzeuge', 'Sachunterricht Klasse 2: Werkzeuge, Türme und Fahrzeuge',
    'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zum sicheren Umgang mit Werkzeug, zu stabilen Türmen, zu Fahrzeugen, die rollen, und zum Bauen nach Plan.', [
      R('2:tool-safety', ['G2-699'], 'Werkzeuge sicher benutzen'),
      R('2:stable-tower', ['G2-700'], 'Ein Turm, der stehen bleibt'),
      R('2:rolling-vehicles', ['G2-701'], 'Fahrzeuge bauen, die rollen'),
      R('2:build-to-plan', ['G2-702'], 'Nach Plan bauen: Modellzeichnung und Bauwerke'),
    ]),
  // ── Klasse 3 ─────────────────────────────────────────────────────────────────────────────────────────────────────
  U('3', 'su3-kinderrechte-mitbestimmung-medien', 'kinderrechte-mitbestimmung-und-medien-klasse-3', 'Kinderrechte, Mitbestimmung und Medien', 'Sachunterricht Klasse 3: Kinderrechte, Mitbestimmung, Medien',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu Kinderrechten, zu Wahlen in Klasse und Gemeinde, zu Festen verschiedener Religionen und zu sicheren Medien.', [
      R('3:childrens-rights', ['G3-708'], 'Kinder haben Rechte'),
      R('3:ways-to-decide', ['G3-709'], 'Wählen und mitbestimmen: Klasse und Gemeinde'),
      R('3:festivals-religions', ['G3-710'], 'Feste und Bräuche verschiedener Kulturen'),
      R('3:media-safety', ['G3-711'], 'Medien klug nutzen'),
    ]),
  U('3', 'su3-der-wald', 'der-wald-sachunterricht-klasse-3', 'Der Wald', 'Sachunterricht Klasse 3: Der Wald',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu den Stockwerken des Waldes, zum Nahrungsnetz, zum Vergleich von Wald, Wiese und Teich und zur Entwicklung des Frosches.', [
      R('2:habitats-adaptations', ['G3-712', 'G2-380'], 'Die Stockwerke des Waldes'),
      R('3:forest-food-web', ['G3-713'], 'Nahrungsnetz im Wald und der Mensch'),
      R('3:compare-habitats', ['G3-714'], 'Lebensräume vergleichen: Wald, Wiese und Teich'),
      R('3:life-cycles-compare', ['G3-393'], 'Vom Laich zum Frosch'),
    ]),
  U('3', 'su3-vom-korn-zum-brot', 'vom-korn-zum-brot-getreide-und-kartoffel-klasse-3', 'Vom Korn zum Brot: Getreide und Kartoffel', 'Sachunterricht Klasse 3: Vom Korn zum Brot',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu den Getreidearten, zum Weg vom Korn zum Brot, zur Kartoffelpflanze und zur Herkunft unserer Lebensmittel.', [
      R('3:grain-types', ['G3-715'], 'Getreidearten erkennen'),
      R('3:grain-to-bread', ['G3-716'], 'Vom Korn zum Brot'),
      R('2:plant-parts', ['G3-717', 'G2-363'], 'Die Kartoffel: Anbau und Verwendung'),
      R('2:where-it-comes-from', ['G3-718'], 'Woher unsere Lebensmittel kommen'),
    ]),
  U('3', 'su3-wasser-fest-fluessig-gasfoermig', 'wasser-fest-fluessig-gasfoermig-klasse-3', 'Wasser: fest, flüssig, gasförmig', 'Sachunterricht Klasse 3: Wasser – fest, flüssig, gasförmig',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu Eis, Wasser und Wasserdampf, zum Wasserkreislauf, zu einem eigenen Schwimm-und-Sinken-Versuch und zum Wassersparen.', [
      R('3:changes-of-state', ['G3-719'], 'Eis, Wasser, Wasserdampf', { days: 3 }),
      R('3:water-cycle', ['G3-720', 'G3-385'], 'Der Wasserkreislauf und das Wetter'),
      R('3:investigation', ['G3-400'], 'Schwimmen und Sinken: einen Versuch planen'),
      R('3:save-water', ['G3-721'], 'Wasser ist kostbar: schützen und sparen'),
    ]),
  U('3', 'su3-magnete-und-strom', 'magnete-und-elektrischer-strom-klasse-3', 'Magnete und elektrischer Strom', 'Sachunterricht Klasse 3: Magnete und elektrischer Strom',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu Polen und Kraft von Magneten, zum einfachen Stromkreis, zum sicheren Umgang mit Strom und zum Energiesparen.', [
      R('3:magnet-poles', ['G3-722'], 'Magnete: Pole und Kraft'),
      R('3:electric-circuit', ['G3-723'], 'Ein Stromkreis: Leiter und Nichtleiter', { days: 3 }),
      R('3:electricity-safety', ['G3-724'], 'Sicher mit Strom umgehen'),
      R('3:energy-sources', ['G3-725'], 'Strom erzeugen und Energie sparen'),
    ]),
  U('3', 'su3-gesund-bleiben', 'gesund-bleiben-sinne-erste-hilfe-grenzen-klasse-3', 'Gesund bleiben: Sinne, Erste Hilfe, Grenzen', 'Sachunterricht Klasse 3: Sinne, Erste Hilfe und Grenzen',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zum Auge, zum Schutz vor Lärm, Sonne und Drogen, zur ersten Hilfe und zu guten und schlechten Geheimnissen.', [
      R('3:the-eye', ['G3-726'], 'Das Auge'),
      R('2:healthy-habits-why', ['G3-727', 'G2-379'], 'Den Körper schützen: Lärm, Sonne, Drogen'),
      R('2:emergency-call#erste-hilfe', ['G2-686'], 'Erste Hilfe bei kleinen Verletzungen', { core: { 'G2-686': 1 }, noHard: ['G2-686'] }),
      R('3:good-and-bad-secrets', ['G3-728'], 'Mein Körper gehört mir: Gefühle und Grenzen'),
    ]),
  U('3', 'su3-orientierung', 'orientierung-himmelsrichtungen-karten-verkehr-klasse-3', 'Orientierung: Himmelsrichtungen, Karten und Verkehr', 'Sachunterricht Klasse 3: Himmelsrichtungen, Karten, Verkehr',
    'Fünf Wochen Sachunterricht Klasse 3: 5 Stunden zu Kompass und Himmelsrichtungen, zu Legende und Maßstab, zu Ort, Land und Europa, zum Fahrrad und zu Gefahren im Verkehr.', [
      R('2:cardinal-directions', ['G2-369', 'G2-371'], 'Himmelsrichtungen und Kompass'),
      R('3:map-scale', ['G3-729'], 'Vom Modell zur Karte: Legende und Maßstab'),
      R('3:continents-oceans', ['G3-730', 'G3-396'], 'Unser Ort im Landkreis, Land und in Europa'),
      R('3:safe-bicycle', ['G3-731'], 'Das verkehrssichere Fahrrad'),
      R('3:anticipate-traffic-dangers', ['G3-732'], 'Gefahren im Verkehr vorausdenken'),
    ]),
  U('3', 'su3-frueher-und-heute', 'frueher-und-heute-zeit-und-geschichte-klasse-3', 'Früher und heute: Zeit und Geschichte', 'Sachunterricht Klasse 3: Früher und heute',
    'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zur Zeitleiste mit Jahrzehnten, zum Leben in der Steinzeit, zu Spuren der Vergangenheit und zu Erfindungen.', [
      R('3:timeline-decades', ['G3-733'], 'Zeitleiste: Jahr, Jahrzehnt, Jahrhundert'),
      R('3:stone-age', ['G3-734'], 'Leben in der Steinzeit'),
      R('3:primary-secondary', ['G3-735'], 'Spuren der Vergangenheit in unserem Ort'),
      R('3:inventions', ['G3-736'], 'Erfindungen verändern den Alltag'),
    ]),
];
// one plan per Klasse, after the plans of Deutsch; its units in the design's order
const PLAN = (g) => ({ id: 'plan-' + g + '-' + SUBJECT, slug: 'stoffverteilung-sachunterricht-klasse-' + g, grade: g, subject: SUBJECT,
  title: 'Sachunterricht Klasse ' + g + ': Stoffverteilung für {weeks} Wochen', metaTitle: 'Sachunterricht Klasse ' + g + ': Stoffverteilung für {weeks} Wochen ({units} Einheiten)',
  metaDescription: '{units} Unterrichtseinheiten für Sachunterricht Klasse ' + g + ' in Unterrichtsreihenfolge, etwa {weeks} Wochen (kein ganzes Schuljahr), mit den Stunden jeder Einheit.',
  units: UNITS.filter((x) => x.unit.grade === g).map((x) => x.unit.id) });
const PLAN_AFTER = 'plan-3-literacy';
// the tools that model a NEW point (no live lesson of any language stands on these points)
// our-day is a classroom tool (it may name no point, teaching-graph G3): the my-day lesson carries its routine
const TOOLS = { 'money-mat': ['2:pocket-money'] };
const COUNT_RE = / (\d+) Stunden\b/;

const design = JSON.parse(read('scripts/units/year/design.' + LOC + '.' + SUBJECT + '.json'));
const rowOf = (grade, title) => {
  const rows = design[grade].units.flatMap((u) => u.lessons).filter((l) => l.title === title);
  if (rows.length !== 1) throw new Error('Klasse ' + grade + ': ' + rows.length + ' design rows carry the title "' + title + '"');
  return rows[0];
};
const toLesson = (grade, x) => {
  const [point] = x.key.split('#');
  const l = { point };
  if (x.key !== point) l.id = x.key;
  l.types = x.types;
  if (x.core) l.core = x.core;
  if (x.noHard) l.noHard = x.noHard;
  l.tool = x.tool; l.activity = null;
  const row = rowOf(grade, x.design);
  if (x.days === 3 || row.days === 3) { if (x.days !== 3 || row.days !== 3) throw new Error(x.key + ': the design gives ' + row.days + ' days, the lesson ' + (x.days || 2)); l.days = 3; }
  l.cites = row.cites;
  return l;
};
const allLessons = () => UNITS.flatMap((n) => n.lessons.map((x) => ({ loc: LOC, grade: n.unit.grade, unit: n.unit.id, ...x })));
if (process.argv.includes('--list')) { console.log(JSON.stringify(allLessons(), null, 1)); process.exit(0); }

const out = [];
const points = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const [k, ps] of Object.entries(TOOLS)) { if (!j.tools[k]) throw new Error('no tool ' + k); for (const p of ps) { if (!points.has(p)) throw new Error(p + ' is no teaching point'); if (j.tools[k].points.includes(p)) throw new Error(k + ' models ' + p + ' already: this script ran before'); j.tools[k].points.push(p); } }
  out.push([f, raw, j]);
}
// a tool added to a point must not reach a live lesson of any language (only new points get one)
for (const df of fs.readdirSync(file('frontend/content/units/defs'))) {
  const d = JSON.parse(read('frontend/content/units/defs/' + df));
  for (const u of d.units) for (const l of u.lessons) for (const ps of Object.values(TOOLS)) if (ps.includes(l.point)) throw new Error(df + ' ' + u.id + ': a lesson stands on ' + l.point + ', which would get a new tool');
}
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => {
  if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already (this script ran before, or a live German lesson stands on the point: give the lesson an id)'); all.add(keyOf(l));
  const p = points.get(l.point); if (!p) throw new Error(l.point + ' is no teaching point (run add-points-su.de.js first)');
  for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': ' + t + ' is no page of ' + l.point + ' (a lesson hands out only pages of its own point)');
  return l;
};
// every lesson of the design is placed, once
const designTitles = ['1', '2', '3'].flatMap((g) => design[g].units.flatMap((u) => u.lessons.map((l) => g + ' ' + l.title)));
const placed = allLessons().map((x) => x.grade + ' ' + x.design);
for (const t of designTitles) if (!placed.includes(t)) throw new Error('the design lesson ' + t + ' is not placed');
if (new Set(placed).size !== placed.length || placed.length !== designTitles.length) throw new Error('a design lesson is placed twice');
for (const n of UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id || x.slug === n.unit.slug)) throw new Error(n.unit.id + ' (or its slug) exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(n.unit.grade, x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription, cm = COUNT_RE.exec(m);
  if (!cm || +cm[1] !== u.lessons.length || m.length < 110 || m.length > 170 || u.metaTitle.length > 70 || !/^(Eine Woche|\S+ Wochen) Sachunterricht Klasse \d: /.test(m)) throw new Error(u.id + ': its description (' + m.length + ': ' + m + ') or meta title (' + u.metaTitle.length + ')');
  if (/\b(kostenlos|gratis|umsonst)\b/i.test(m + ' ' + u.metaTitle + ' ' + u.title)) throw new Error(u.id + ': a text says free');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(u.slug)) throw new Error(u.id + ': slug');
  defs.units.push(u);
}
if (defs.plans.some((p) => p.subject === SUBJECT)) throw new Error('a Sachunterricht plan exists: this script ran before');
const at = defs.plans.findIndex((p) => p.id === PLAN_AFTER); if (at < 0) throw new Error('no plan ' + PLAN_AFTER);
defs.plans.splice(at + 1, 0, PLAN('1'), PLAN('2'), PLAN('3'));
out.push([f, raw, defs]);
// the design rows: marked placed (the key of their lesson)
const dr = 'scripts/units/year/design.' + LOC + '.' + SUBJECT + '.json'; const draw = read(dr); const d = JSON.parse(draw);
let marked = 0;
for (const x of allLessons()) { const rows = d[x.grade].units.flatMap((u) => u.lessons).filter((l) => l.title === x.design); if (rows.length !== 1 || rows[0].placed) throw new Error('design row ' + x.grade + ' ' + x.design); rows[0].placed = x.key; marked++; }
out.push([dr, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
console.log(LOC + ' Sachunterricht: ' + UNITS.length + ' units, ' + allLessons().length + ' lessons (' + ['1', '2', '3'].map((g) => 'Klasse ' + g + ': ' + UNITS.filter((x) => x.unit.grade === g).length + ' units, ' + allLessons().filter((x) => x.grade === g).length + ' lessons').join('; ') + '); design rows marked: ' + marked + '; tools added: ' + Object.entries(TOOLS).map(([k, v]) => k + ' → ' + v.join(', ')).join('; '));
