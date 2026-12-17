/**
 * Batch DE-SU-D (German Sachunterricht Klasse 3 additions, G5d, 2026-12-17): the German bank entries of the bank-driven
 * English types (the curr-en batches tx1, tx2, tx3, tx5, tx7b) made German for the Klasse-3 Sachunterricht year. Each
 * entry has the SHAPE of the English entry (data/curr-en/<batch>.js), so the factory builds the German page from it
 * unchanged (types/_shared/su-de-k-german.js puts it in the factory's bank for one German build). Pictures are the English
 * entry's library pictures unless a note says why one was changed or dropped. German as a Grundschule writes it in
 * Klasse 3 (du-form to the child). Facts as in Germany: Notruf 112, Nummer gegen Kummer 116 111, DGE, Euro, Grad Celsius,
 * Deutsches Rotes Kreuz, Tafel, Tierheim, Förderverein, Schutzkonzept der Schule.
 * `lines` is the Lehrplan reference of the Stunde (frontend/content/units/lists/de-sachunterricht-add.json), as the Land
 * and its Lernbereich or Bereich a teacher can look up (no internal codes on the teacher page).
 */
'use strict';
const LPJ = require('./su-de-3d-lp.json');
const LAND = { 'by 3-4': 'Bayern LehrplanPLUS HSU 3/4', 'by 1-2': 'Bayern LehrplanPLUS HSU 1/2', 'nw 3-4': 'NRW Sachunterricht', 'nw 1-2': 'NRW Sachunterricht', 'sn 3': 'Sachsen Sachunterricht Kl. 3/4', 'sn 3-4': 'Sachsen Sachunterricht Kl. 3/4', 'sn 4': 'Sachsen Sachunterricht Kl. 3/4', 'sn 1-2': 'Sachsen Sachunterricht Kl. 1/2' };
/** the Lehrplan reference of a Stunde: its row's codes, each as its Land and Lernbereich */
/* The review of 2026-12-17: a Klasse-3 page cites only Klasse-3/4 lines (a Bayern Lernbereich of HSU 1/2 is cited by the
 * same Lernbereich of HSU 3/4, which exists under the same name); NRW is cited by the Bereich names of the Lehrplan
 * Sachunterricht 2021 only (no Schwerpunkt: one we cannot name truly is left out); where a code's Lernbereich does not
 * match the page, the Stunde's line names the matching one (LP_FIX). */
const NW_BEREICH = { 'Natur und Umwelt': 'Natur und Leben', 'Körper und Gesundheit': 'Körper, Sinne, Ernährung und Gesundheit',
  'Raum und Mobilität': 'Raum, Umwelt und Mobilität', 'Demokratie und Gesellschaft': 'Demokratie und Gesellschaft',
  'Technik, digitale Technologie und Arbeit': 'Technik, digitale Technologie und Arbeit', 'Zeit und Wandel': 'Zeit und Wandel' };
const LP_FIX = {
  'de-su-27': { drop: ['SU.3.3.2', 'HSU3/4.3.1.9'], add: [['by', 'Lernbereich 2: Körper und Gesundheit', '3-4'], ['nw', 'Bereich Körper und Gesundheit', '3-4']] },
  'de-su-44': { drop: ['SU.3.1.k3'], add: [['nw', 'Bereich Demokratie und Gesellschaft', '3-4']] },
  'de-su-55': { drop: ['SU.3.5.3.3'], add: [['sn', 'Lernbereich 1: Zusammen leben und lernen', '3']] },
  'de-su-59': { drop: ['HSU3/4.1.2.4'], add: [['by', 'Lernbereich 2: Körper und Gesundheit', '3-4']] },
  'de-su-65': { drop: ['HSU3/4.3.2.i3'], add: [['by', 'Lernbereich 1: Demokratie und Gesellschaft', '3-4']] },
};
const lpRef = (x) => {
  let [land, text, band] = x;
  if (band === '1-2' && (land === 'by' || land === 'nw')) band = '3-4';
  if (land === 'nw') {
    const b = String(text).replace(/^Bereich\s+/, '').split(/\s+–\s+/)[0];
    if (!NW_BEREICH[b]) throw new Error('su-de-3d-banks: no NRW Bereich for ' + text);
    text = 'Bereich ' + NW_BEREICH[b];
  }
  return [land, text, band];
};
const LN = (id) => {
  const fix = LP_FIX[id] || { drop: [], add: [] };
  const codes = String(LPJ.lines[id] || '').split(/\s+/).filter(Boolean).filter((c) => !fix.drop.includes(c));
  if (!codes.length && !fix.add.length) throw new Error('su-de-3d-banks: no Lehrplan line for ' + id);
  const g = new Map();
  for (const c of [...codes, ...fix.add]) {
    const x0 = Array.isArray(c) ? c : LPJ.codes[c]; if (!x0) throw new Error('su-de-3d-banks: no Lehrplan reference for ' + c);
    const x = lpRef(x0);
    const land = LAND[x[0] + ' ' + x[2]]; if (!land) throw new Error('su-de-3d-banks: no Land name for ' + x[0] + ' ' + x[2]);
    if (!g.has(land)) g.set(land, []);
    if (!g.get(land).includes(x[1])) g.get(land).push(x[1]);
  }
  return 'Lehrplanbezug: ' + [...g].map(([k, v]) => `${k}, ${v.join('; ')}`).join(' · ') + '.';
};

/* ================================================================ tx1 (data/curr-en/tx1.js) */
const TX1 = {
  /* G3-881 Jedes Kind hat ein Recht auf Schutz. Changed: the Texas reporting law → the school's Schutzkonzept (§ 4 KKG);
   * the Nummer gegen Kummer for children; wants as German children name them. */
  'G3-881': {
    sensitive: true,
    lines: LN('G3-881'),
    teach: 'Jedes Kind hat das Recht, sicher zu sein und gut versorgt zu werden. Vernachlässigung heißt: Ein Kind bekommt nicht, was es braucht – genug zu essen, saubere Kleidung, einen sicheren Schlafplatz, einen Arzt, wenn es krank ist, Aufsicht und Schule. Misshandlung heißt: Jemand tut einem Kind absichtlich am Körper oder an der Seele weh oder berührt es auf eine Art, die nicht in Ordnung ist. Das Kind ist nie schuld. Ein Geheimnis, bei dem ein Kind verletzt wird, darf und soll erzählt werden: einem Erwachsenen, dem es vertraut, und immer weiter, bis jemand hilft.',
    note: 'Haben Sie gewichtige Anhaltspunkte für eine Gefährdung, folgen Sie dem Schutzkonzept Ihrer Schule (§ 4 KKG): Schulleitung informieren, eine insoweit erfahrene Fachkraft hinzuziehen, das Kind nicht weiter befragen. Die Seite zeigt kein verletztes Kind und fragt kein Kind nach seinem Zuhause. Wünsche, die nicht erfüllt werden (Spielsachen, Spiele, ein Handy), sind keine Vernachlässigung; eine Familie mit wenig Geld ist nicht dasselbe wie Vernachlässigung. Kinder können sich auch selbst Hilfe holen: Nummer gegen Kummer 116 111 (kostenlos).',
    learn: { title: 'Jedes Kind hat ein Recht auf Schutz', lines: [
      'Jedes Kind braucht genug zu essen, saubere Kleidung, einen sicheren Schlafplatz, einen Arzt, wenn es krank ist, die Schule und einen Erwachsenen, der auf es aufpasst. Fehlt das, heißt es Vernachlässigung.',
      'Misshandlung heißt: Jemand tut einem Kind absichtlich weh, am Körper oder an der Seele, oder berührt es auf eine Art, die nicht in Ordnung ist. Das Kind ist nie schuld. Erzähl es einem Erwachsenen, dem du vertraust, und erzähl es weiter, bis dir jemand hilft.',
      'Eine Überraschung macht Freude und wird bald gelüftet. Ein Geheimnis, das wehtut oder Angst macht, muss man erzählen.'] },
    sort: { cols: ['braucht jedes Kind', 'ist ein Wunsch'], lead: 'Braucht das jedes Kind, oder ist es ein schöner Wunsch? Kreise ein.', cards: [
      ['jeden Tag genug zu essen', 0], ['ein sicherer Schlafplatz', 0], ['ein Arzt, wenn man krank ist', 0], ['saubere Kleidung, die passt', 0], ['ein Erwachsener, der aufpasst', 0], ['in die Schule gehen', 0],
      ['die neueste Spielkonsole', 1], ['ein eigenes Handy', 1], ['ein Pool im Garten', 1], ['teure Marken-Turnschuhe', 1], ['ein Ausflug in einen Freizeitpark', 1]] },
    choose: { items: [
      { s: 'Jemand tut einem Kind weh und sagt: „Das ist unser Geheimnis.“', q: 'Was soll das Kind tun?', right: 'Einem Erwachsenen erzählen, dem es vertraut.', wrong: ['Das Geheimnis gut für sich behalten.', 'Abwarten, bis es von allein aufhört.'] },
      { s: 'Wer ist schuld, wenn ein Erwachsener einem Kind wehtut?', q: 'Kreuze die beste Antwort an.', right: 'Nie das Kind.', wrong: ['Das Kind, weil es frech war.', 'Niemand.'] },
      { s: 'Ein Kind erzählt es einer Lehrerin, aber nichts ändert sich.', q: 'Was soll das Kind tun?', right: 'Weiter erzählen, bis jemand hilft.', wrong: ['Aufgeben und nichts mehr sagen.', 'Versprechen, es nie mehr zu sagen.'] },
      { s: 'Ein Freund sagt: „Ich habe das Spielzeug nicht bekommen, das ich wollte. Also werde ich vernachlässigt.“', q: 'Ist das Vernachlässigung?', right: 'Nein. Ein Spielzeug ist ein Wunsch, kein Bedürfnis.', wrong: ['Ja, jeder Wunsch eines Kindes muss erfüllt werden.'] },
      { s: 'Eine Freundin erzählt dir, dass ein Erwachsener ihr zu Hause wehtut.', q: 'Was sollst du tun?', right: 'Einer Lehrerin davon erzählen.', wrong: ['Es geheim halten, wie sie es will.', 'Es der ganzen Klasse erzählen.'] }] },
    write: { frames: [
      { prompt: 'Schreibe drei Erwachsene auf, denen du es erzählen könntest, wenn du oder ein Freund in Gefahr wäre.', accept: 'drei Erwachsene, denen das Kind vertraut (z. B. Mama, Opa, die Lehrerin, die Schulsozialarbeiterin)' },
      { prompt: 'Was ist der Unterschied zwischen einer Überraschung und einem schlimmen Geheimnis?', accept: 'eine Überraschung macht Freude und wird bald gelüftet; ein Geheimnis, bei dem jemand verletzt oder komisch berührt wird, muss erzählt werden' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G3-882 Sicher im Internet. Changed: «a video call with your aunt while your dad is nearby» as German children know it. */
  'G3-882': {
    lines: LN('G3-882'),
    teach: 'Sicher im Internet: nur mit Menschen schreiben oder sprechen, die man auch im echten Leben kennt, und nur, wenn die Eltern es erlauben; persönliche Daten für sich behalten (ganzer Name, Adresse, Schule, Telefonnummer, Passwörter, Fotos, wo man gerade ist); freundlich bleiben; einem Erwachsenen, dem man vertraut, alles erzählen, was einem komisch vorkommt. Gefährlich sind Fremde, die nach Daten oder Fotos fragen, sich treffen wollen, Geschenke versprechen oder Geheimnisse verlangen. Cybermobbing hat Folgen: verletzte Gefühle, verlorene Freunde, Ärger in der Schule und Bilder, die für immer im Netz bleiben.',
    learn: { title: 'Sicher im Internet', lines: [
      'Behalte für dich: deinen ganzen Namen, deine Adresse, Schule und Telefonnummer, Passwörter, Fotos und wo du gerade bist.',
      'Sei auch im Internet freundlich: Was du schreibst, bleibt. Kommt dir etwas komisch vor, erzähl es einem Erwachsenen.'], pic: 'classroom/tablet' },
    sort: { cols: ['darf ich sagen', 'behalte ich für mich'], lead: 'Darfst du das jemandem im Internet sagen, den du nicht kennst? Kreise ein.', cards: [
      ['deine Lieblingsfarbe', 0], ['den Namen deines Lieblingsbuchs', 0], ['dass du gern Fußball spielst', 0], ['dein Lieblingstier', 0],
      ['deine Adresse', 1], ['dein Passwort', 1], ['den Namen deiner Schule', 1], ['ein Foto von dir', 1], ['deine Telefonnummer', 1], ['wo du gerade bist', 1]] },
    choose: { items: [
      { s: 'Ein Spieler, den du nicht kennst, schreibt: „Schick mir ein Foto von dir.“', q: 'Was sollst du tun?', right: 'Kein Foto schicken und es einem Erwachsenen erzählen.', wrong: ['Ein Foto ohne dein Gesicht schicken.', 'Es nur schicken, wenn er zuerst ein Foto von sich schickt.'] },
      { s: 'In einem Klassenchat schicken Kinder ein gemeines Foto von einem Mitschüler herum.', q: 'Welche Folge hat das?', right: 'Der Mitschüler ist verletzt, und die Kinder bekommen Ärger.', wrong: ['Im Internet passiert nichts.', 'Alle im Chat bekommen eine Belohnung, weil es lustig war.'] },
      { s: 'Dein Freund schreibt etwas Gemeines und löscht es dann wieder.', q: 'Warum kann es trotzdem schaden?', right: 'Jemand hat es vielleicht schon gespeichert oder weitergeschickt.', wrong: ['Was gelöscht ist, hat es nie gegeben.', 'Es kann niemandem schaden, sobald es weg ist.'] },
      { s: 'Jemand im Internet fragt: „Auf welche Schule gehst du?“', q: 'Was sollst du tun?', right: 'Nicht antworten und es einem Erwachsenen erzählen.', wrong: ['Den Namen der Schule schreiben.', 'Einen Tipp geben, welche Schule es ist.'] },
      { s: 'Was ist sicher im Internet?', q: 'Kreuze die beste Antwort an.', right: 'ein Videoanruf mit deiner Tante, während Papa dabei ist', wrong: ['mit einem Fremden schreiben, der Geheimnisse von dir will', 'dich allein mit einem Freund aus einem Spiel im Einkaufszentrum treffen'] }] },
    write: { frames: [
      { prompt: 'Schreibe drei Regeln, wie du im Internet sicher bleibst.', accept: 'drei richtige Regeln (z. B. keine Adresse verraten, keine Fotos an Fremde schicken, Passwort geheim halten, einem Erwachsenen Bescheid sagen)' },
      { prompt: 'Schreibe, was du tun würdest, wenn jemand einen Mitschüler im Internet mobbt.', accept: 'nicht mitmachen und nicht antworten, es einem Erwachsenen zeigen, freundlich zum Mitschüler sein' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G3-883 Nährstoffe und Fette. Changed: «saturated / unsaturated» → «tierisches / pflanzliches Fett» (as a Klasse 3
   * learns it; the DGE recommends plant oils such as Rapsöl and Olivenöl); the fish card dropped (its fat is good but
   * it is not a plant); the match lines all end the same way («… brauchen wir, um …»), so no grammar tells. */
  'G3-883': {
    lines: LN('G3-883'),
    teach: 'Nährstoffe und was sie tun: Kohlenhydrate (Brot, Nudeln, Kartoffeln) geben Energie; Eiweiß (Milch, Eier, Bohnen, Fleisch) baut Muskeln auf und repariert den Körper; Fett speichert Energie und hilft dem Körper, manche Vitamine aufzunehmen; Vitamine und Mineralstoffe halten den Körper in Gang (Vitamin C hilft beim Heilen, Kalzium baut Knochen); Wasser transportiert Nährstoffe und kühlt den Körper. Tierische Fette (Butter, Speck, Käse, Sahne) sind meist fest; davon isst man besser weniger. Pflanzliche Fette (Rapsöl, Olivenöl, Nüsse, Avocado) sind meist flüssig oder weich; sie sind die bessere Wahl (DGE).',
    learn: { title: 'Nährstoffe und Fette', lines: [
      'Kohlenhydrate geben Energie. Eiweiß baut Muskeln auf. Fett speichert Energie. Vitamine und Mineralstoffe halten den Körper in Gang. Wasser transportiert Nährstoffe und kühlt dich.',
      'Tierisches Fett wie Butter ist meist fest. Pflanzliches Fett wie Olivenöl ist meist flüssig. Pflanzliches Fett ist die bessere Wahl.'], pic: 'fruits/avocado' },
    match: { lead: 'Wozu braucht der Körper diesen Nährstoff? Kreise ein.', items: [
      ['Kohlenhydrate brauchen wir, um …', 'dem Körper Energie zu geben', null, ['Energie für später zu speichern']],
      ['Eiweiß brauchen wir, um …', 'Muskeln aufzubauen und zu reparieren'],
      ['Fett brauchen wir, um …', 'Energie für später zu speichern', null, ['dem Körper Energie zu geben']],
      ['Wasser brauchen wir, um …', 'Nährstoffe zu transportieren und den Körper zu kühlen'],
      ['Kalzium (ein Mineralstoff) brauchen wir, um …', 'starke Knochen und Zähne zu bilden'],
      ['Vitamin C brauchen wir, um …', 'Wunden besser heilen zu lassen']] },
    sort: { cols: ['tierisches Fett', 'pflanzliches Fett'], lead: 'Kreise ein: „tierisches Fett“ oder „pflanzliches Fett“?', cards: [
      ['Butter', 0, 'At the Supermarket/butter'], ['Speck', 0, 'breakfast/bacon'], ['Käse', 0, 'At the Supermarket/cheese'], ['Sahneeis', 0, 'desserts and sweets/ice_cream'],
      ['eine Avocado', 1, 'fruits/avocado'], ['Olivenöl', 1, 'At the Supermarket/oil']] },
    write: { frames: [
      { prompt: 'Schreibe einen gesünderen Tausch: Nimm … (pflanzlich) statt … (tierisch).', accept: 'ein Tausch von tierischem zu pflanzlichem Fett (z. B. Rapsöl statt Butter zum Braten)' },
      { prompt: 'Woran erkennst du tierisches und pflanzliches Fett? Nenne zu jedem ein Beispiel.', accept: 'tierisches Fett kommt von Tieren und ist meist fest (Butter); pflanzliches Fett kommt aus Pflanzen und ist meist flüssig (Olivenöl)' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'sort:2'], 3: ['match:2', 'sort:2', 'write'] },
  },

  /* G3-877 Was tut einer Freundschaft gut? Changed: names as in a German class. */
  'G3-877': {
    lines: LN('G3-877'),
    teach: 'Gute Freundschaften: Respekt, Ehrlichkeit, Vertrauen, Freundlichkeit, sich abwechseln, sich gegenseitig helfen und auch andere Freunde haben dürfen. Nicht gut für eine Freundschaft sind: herumkommandieren, schlechtmachen, lügen, absichtlich ausschließen, Eifersucht, wenn man mit anderen spielt, Druck, etwas Falsches zu tun, oder Geheimnisse, die einem Sorgen machen. Fühlt sich eine Freundschaft nicht gut an, spricht man mit einem Erwachsenen, dem man vertraut.',
    learn: { title: 'Was tut einer Freundschaft gut?', lines: [
      'Gute Freunde respektieren dich, sagen die Wahrheit, wechseln sich ab, helfen dir und lassen dich auch andere Freunde haben.',
      'Nicht gut ist, wenn ein Freund kommandiert, schlechtmacht, lügt, eifersüchtig ist oder zu Falschem drängt. Sprich mit einem Erwachsenen, dem du vertraust.'] },
    sort: { cols: ['tut ihr gut', 'tut ihr nicht gut'], lead: 'Tut das der Freundschaft gut? Kreise ein.', cards: [
      ['Mia verliert und gratuliert Emma.', 0],
      ['Ben und Can wechseln sich beim Aussuchen ab.', 0],
      ['Lina ist immer ehrlich zu Kim.', 0],
      ['Jonas lässt Leo auch mit anderen spielen.', 0],
      ['Zoe hilft Paul beim Lernen.', 0],
      ['Eva ist sauer, wenn Nina mit anderen spielt.', 1],
      ['Max bestimmt immer, was gespielt wird.', 1],
      ['Lara lacht Lilly vor allen aus.', 1],
      ['Ida verrät allen Olivias Geheimnis.', 1],
      ['Theo will, dass du für ihn Bonbons klaust.', 1]] },
    choose: { items: [
      { s: 'Deine Freundin wird jedes Mal wütend, wenn du mit jemand anderem spielst.', q: 'Was stimmt?', right: 'Gute Freunde lassen dich auch mit anderen spielen.', wrong: ['Das zeigt nur, dass sie dich besonders gern mag.', 'Gute Freunde müssen ein bisschen eifersüchtig sein.'] },
      { s: 'Dein Freund macht dich immer wieder schlecht, und du fühlst dich mies.', q: 'Was sollst du tun?', right: 'Ihm sagen, dass es dich verletzt.', wrong: ['Ihn auch schlechtmachen.', 'Mitlachen und so tun, als wäre nichts.'] },
      { s: 'Woran erkennst du eine gute Freundschaft?', q: 'Kreuze die beste Antwort an.', right: 'Du kannst so sein, wie du bist, und freundlich anderer Meinung sein.', wrong: ['Einer bestimmt immer die Regeln.', 'Ihr habt Geheimnisse, die dir Sorgen machen, und erzählt sie nie.'] },
      { s: 'Eine Freundin will, dass du deine Eltern für sie anlügst.', q: 'Was sollst du tun?', right: 'Nein sagen. Gute Freunde verlangen keine Lügen.', wrong: ['Lügen, weil Freunde sich helfen.', 'Nur dieses eine Mal lügen.'] }] },
    write: { frames: [
      { prompt: 'Nenne zwei Dinge, die einer Freundschaft guttun, und ein Warnzeichen, dass sie ihr nicht guttut.', accept: 'zwei richtige Merkmale einer guten Freundschaft und ein richtiges Warnzeichen' },
      { prompt: 'Was würdest du tun, wenn sich eine Freundschaft nicht gut anfühlt?', accept: 'mit einem Erwachsenen sprechen, dem man vertraut (und dem Freund sagen, wie es sich anfühlt)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G3-875 Medikamente richtig und falsch benutzen. Changed: no school nurse in Germany (the card: Papa and the asthma
   * spray); the poison line: 112 or the Giftnotruf. */
  'G3-875': {
    sensitive: true,
    lines: LN('G3-875'),
    teach: 'Richtig benutzt: Ein Erwachsener, dem man vertraut, gibt das Medikament dem Kind, für das es gedacht ist, in der Menge, die auf dem Beipackzettel oder vom Arzt angegeben ist, zur richtigen Zeit. Falsch benutzt: das Medikament von jemand anderem nehmen, mehr oder öfter nehmen als angegeben, Medikamente ohne zu fragen mischen oder gefundene Tabletten nehmen. Schäden: Alkohol (sofort: Schwindel, schlechte Entscheidungen; später: Leber und Gehirn werden geschädigt), Zigaretten und E-Zigaretten (sofort: Husten, schneller Herzschlag; später: Lungen- und Herzkrankheiten, Krebs, Sucht), Schnüffeln von Dämpfen (sofort: Schwindel, Ohnmacht; später: Schäden am Gehirn, sogar Tod), Putzmittel (Vergiftung, Verätzung).',
    note: 'Die Seite zeigt keine Tabletten, Zigaretten oder Alkohol. Bei Verdacht auf eine Vergiftung: 112 oder den Giftnotruf Ihres Bundeslandes anrufen. Erzählt ein Kind von Alkohol- oder Drogenproblemen zu Hause, folgen Sie dem Schutzkonzept Ihrer Schule.',
    learn: { title: 'Richtig oder falsch benutzt?', lines: [
      'Richtig: Ein Erwachsener, dem du vertraust, gibt dir dein eigenes Medikament in der richtigen Menge. Falsch: das Medikament von jemand anderem nehmen oder mehr, als angegeben ist.',
      'Alkohol, Zigaretten, E-Zigaretten, das Schnüffeln von Dämpfen und Putzmittel schaden dem Körper: jetzt Husten und Schwindel, später Schäden an Lunge, Herz, Leber und Gehirn.'] },
    sort: { cols: ['richtig benutzt', 'falsch benutzt'], lead: 'Kreise ein: „richtig benutzt“ oder „falsch benutzt“?', cards: [
      ['Mama gibt dir Hustensaft, genau so viel, wie auf dem Beipackzettel steht.', 0],
      ['Papa gibt dir dein eigenes Asthmaspray, so wie die Ärztin es gesagt hat.', 0],
      ['Mama gibt dir das Antibiotikum so lange, wie die Ärztin es gesagt hat.', 0],
      ['Papa liest den Beipackzettel, bevor er dir die Allergietablette gibt.', 0],
      ['Du nimmst das Medikament deiner Schwester.', 1],
      ['Du nimmst zwei Tabletten mehr, damit es dir schneller besser geht.', 1],
      ['Du nimmst Tabletten, die du in einer Schublade gefunden hast.', 1],
      ['Du gibst deinem Freund eine von deinen Tabletten.', 1],
      ['Du nimmst das Medikament öfter, als es angegeben ist.', 1]] },
    match: { lead: 'Was ist ein Schaden? Kreise ein.', items: [
      ['Viele Jahre lang Zigaretten rauchen', 'Lungenkrankheiten und Krebs', null, ['ein schneller Herzschlag', 'Husten und Schaden an der Lunge']],
      ['Dämpfe von Klebstoff oder Spraydosen einatmen', 'Schäden am Gehirn', null, ['Schwindel und Ohnmacht', 'Husten und Schaden an der Lunge', 'Vergiftung und Verätzung im Körper']],
      ['Chlorreiniger oder ein anderes Putzmittel trinken', 'Vergiftung und Verätzung im Körper', null, ['Schäden am Gehirn']],
      ['Viele Jahre lang Alkohol trinken', 'Schäden an der Leber', null, ['Schwindel und schlechte Entscheidungen', 'Schäden am Gehirn']],
      ['E-Zigaretten rauchen', 'Husten und Schaden an der Lunge', null, ['Lungenkrankheiten und Krebs', 'ein schneller Herzschlag']]],
      wrongFrom: 'extra', extra: ['stärkere Muskeln und ein stärkeres Herz', 'besserer Schlaf und mehr Kraft den ganzen Tag', 'schneller laufen und höher springen'] },
    write: { frames: [
      { prompt: 'Schreibe zwei Regeln, wie man Medikamente sicher benutzt.', accept: 'zwei richtige Regeln (ein Erwachsener gibt es, nur das eigene Medikament, die angegebene Menge)' },
      { prompt: 'Ein Freund sagt, E-Zigaretten sind harmlos. Was sagst du ihm?', accept: 'ein richtiger Schaden (Husten, Schaden an der Lunge, schneller Herzschlag, Sucht)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'match:2'], 3: ['sort:3', 'match:2', 'write'] },
  },

  /* G3-876 Freunde, Gruppendruck und Nein sagen. Changed: «shoot hoops» → Fußball; the dare with the marker → a sip of beer (review 2026-12-17: no sniffing method). */
  'G3-876': {
    sensitive: true,
    lines: LN('G3-876'),
    teach: 'Freunde beeinflussen Entscheidungen auf zwei Arten: gut (ein Freund sagt „Lass uns das nicht machen“ und geht mit dem Kind weg) und schlecht (eine Mutprobe, Auslachen, „Das machen doch alle“, „Sei kein Baby“, „Nur einmal“). So sagt man Nein: deutlich Nein sagen, einen Grund nennen, etwas anderes vorschlagen, weggehen, bei Freunden bleiben, die gute Entscheidungen treffen. Bescheid sagen: den Eltern oder einem Erwachsenen erzählen, was angeboten wurde, von wem und wo. Bescheid sagen ist kein Petzen, es schützt alle.',
    note: 'Die Seite zeigt keine Drogen, Zigaretten oder Alkohol. Spielen Sie die Nein-Sätze laut im Rollenspiel. Erzählt ein Kind von einem echten Angebot, folgen Sie dem Schutzkonzept Ihrer Schule.',
    learn: { title: 'Freunde, Druck und Nein sagen', lines: [
      'Freunde können dich zu Schlechtem drängen („Das machen doch alle“) oder dir helfen, gut zu entscheiden („Lass das. Komm, wir spielen was.“).',
      'Sag Nein, nenne einen Grund, schlag etwas anderes vor und geh weg. Erzähl es dann einem Erwachsenen, dem du vertraust.'] },
    sort: { cols: ['guter Einfluss', 'schlechter Einfluss'], lead: 'Kreise ein: „guter Einfluss“ oder „schlechter Einfluss“?', cards: [
      ['„Auf keinen Fall. Komm, wir spielen lieber Fußball.“', 0],
      ['„Ich will das auch nicht probieren. Lass uns gehen.“', 0],
      ['„Komm, wir erzählen das meiner Mama.“', 0],
      ['„Du musst das nicht machen. Ich bleibe bei dir.“', 0],
      ['„Alle Großen rauchen E-Zigaretten. Probier mal.“', 1],
      ['„Sei kein Baby. Nur ein Schluck.“', 1],
      ['„Probier es, sonst darfst du nicht in unseren Club.“', 1],
      ['„Nur einmal. Das merkt keiner.“', 1],
      ['„Trau dich doch, einen Schluck Bier zu probieren.“', 1]] },
    choose: { items: [
      { s: 'Ein Freund bietet dir eine E-Zigarette an und sagt: „Probier nur einmal.“', q: 'Was sagst du am besten?', right: '„Nein danke. Ich will meiner Lunge nicht schaden.“', wrong: ['„Okay, aber nur einmal.“', '„Vielleicht später, wenn kein Erwachsener zuschaut.“'] },
      { s: 'Du hast Nein gesagt, aber der Freund drängt immer weiter.', q: 'Was sollst du tun?', right: 'Weggehen und es einem Erwachsenen erzählen, dem du vertraust.', wrong: ['Nachgeben, damit er aufhört.', 'Versprechen, nichts zu verraten.'] },
      { s: 'Du erzählst deiner Mama, dass dir ein Freund eine Zigarette angeboten hat.', q: 'Warum ist das richtig?', right: 'Du holst Hilfe, damit nichts passiert.', wrong: ['Du petzt, damit er Ärger bekommt.', 'Es ist eigentlich ganz egal.'] },
      { s: 'Was sollst du dem Erwachsenen erzählen?', q: 'Kreuze die beste Antwort an.', right: 'was angeboten wurde, von wem und wo', wrong: ['nur, dass dir langweilig ist', 'gar nichts, nur dass du einen schönen Tag hattest'] },
      { s: 'Dein Freund sagt: „Das machen doch alle.“', q: 'Was ist das?', right: 'Druck von einem Freund', wrong: ['eine Tatsache', 'ein guter Rat von einem Freund'] }] },
    write: { frames: [
      { prompt: 'Ein Freund will, dass du eine Zigarette probierst. Was sagst du, und wem erzählst du es?', accept: 'ein klares Nein, ein Grund, etwas anderes zu tun und einem Erwachsenen Bescheid sagen (in eigenen Worten)' },
      { prompt: 'Beschreibe einen Freund, der ein guter Einfluss ist. Was sagt oder tut er?', accept: 'ein Freund, der bei guten Entscheidungen hilft, z. B. „Lass das“ sagt und mit einem weggeht' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },
};

/* ================================================================ tx2 (data/curr-en/tx2.js) */
const TX2 = {
  /* G2-837 Vom Rohstoff zum Produkt. Changed: «Texas cotton» → Baumwolle; the cotton gin named as what it does. */
  'G2-837': {
    lines: LN('G2-837'),
    teach: 'Ein Rohstoff ist etwas aus der Natur, das Menschen nutzen (Baumwolle, Holz, Erdöl, Wasser). Menschen verarbeiten ihn Schritt für Schritt zu einem fertigen Produkt: Aus Baumwolle wird ein T-Shirt, aus Holz Papier, aus Erdöl das Wachs von Wachsmalstiften. Verfolgen Sie jedes Produkt vom Anfang bis in den Laden.',
    learn: { title: 'Vom Rohstoff zum Produkt', lines: [
      'Ein Rohstoff ist etwas aus der Natur, das Menschen nutzen, zum Beispiel Baumwolle, Holz, Erdöl oder Wasser.',
      'Menschen verarbeiten Rohstoffe Schritt für Schritt zu fertigen Produkten: Aus Baumwolle wird ein T-Shirt, aus Holz wird Papier.'], pic: 'clothing/t-shirt' },
    match: { lead: 'Welches Produkt wird aus jedem Rohstoff gemacht? Kreise ein.', items: [
      ['Baumwolle', 'ein T-Shirt'], ['Holz von Bäumen', 'Papier'], ['Erdöl', 'das Wachs von Wachsmalstiften'], ['Milch', 'Käse'], ['Weizen', 'Brot'], ['Sand', 'Glas']] },
    order: { what: 'steps', lists: [
      { head: 'Wie wird aus Baumwolle ein T-Shirt?', steps: ['Ein Bauer baut auf dem Feld Baumwolle an.', 'Eine Maschine holt die Samen aus der Baumwolle.', 'In einer Fabrik wird die Baumwolle zu Garn gesponnen und zu Stoff gewebt.', 'Menschen schneiden den Stoff zu und nähen T-Shirts.', 'Ein Laden verkauft die T-Shirts.'] },
      { head: 'Wie wird aus einem Baum Papier?', steps: ['Waldarbeiter fällen Bäume im Wald.', 'Lastwagen bringen die Baumstämme in eine Papierfabrik.', 'Die Fabrik macht aus dem Holz einen nassen Brei.', 'Maschinen pressen und trocknen den Brei zu Papier.', 'Ein Laden verkauft Hefte aus dem Papier.'] },
      { head: 'Wie wird aus Erdöl ein Wachsmalstift?', steps: ['Arbeiter pumpen Erdöl aus der Erde.', 'In einer Raffinerie wird aus einem Teil des Erdöls Wachs.', 'Eine Fabrik schmilzt das Wachs und gibt Farbe dazu.', 'Arbeiter gießen das bunte Wachs in Formen.', 'Ein Laden verkauft Schachteln mit Wachsmalstiften.'] }] },
    write: { frames: [
      { prompt: 'Such dir etwas aus, das du benutzt, zum Beispiel einen Bleistift oder einen Saftkarton. Aus welchem Rohstoff ist es? Schreibe zwei Schritte auf, wie es gemacht wird.', rows: 3, accept: 'ein echtes Produkt, sein Rohstoff (Holz, Obst, Erdöl, Baumwolle, Sand) und zwei Schritte in sinnvoller Reihenfolge' },
      { prompt: 'Such dir etwas aus, das du isst. Aus welchem Rohstoff ist es? Schreibe zwei Schritte auf, wie es zu dir kommt.', rows: 3, accept: 'ein echtes Lebensmittel, die Pflanze oder das Tier, von dem es kommt, und zwei Schritte in sinnvoller Reihenfolge (anbauen, ernten, backen, verpacken, liefern, verkaufen)' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'order'], 3: ['order', 'write'] },
  },

  /* G3-898 Vereine und Hilfsorganisationen. Changed: the American Red Cross → das Deutsche Rote Kreuz; food bank → die
   * Tafel; Habitat for Humanity → der Sportverein; PTA → der Förderverein; the hurricane → a Hochwasser. */
  'G3-898': {
    lines: LN('G3-898'),
    teach: 'Eine gemeinnützige Organisation gibt ihr Geld aus, um Menschen oder einer guten Sache zu helfen, nicht um Gewinn für Besitzer zu machen. In einem Verein tun sich Bürgerinnen und Bürger zusammen, um etwas für ihren Ort zu tun. Das Gemeinwohl ist das, was für alle gut ist. Das Deutsche Rote Kreuz hilft nach Hochwasser und Bränden, richtet Notunterkünfte ein und sammelt Blutspenden; die Tafel verteilt Lebensmittel an Familien, die wenig Geld haben; das Tierheim kümmert sich um Tiere ohne Zuhause; Sportvereine bieten Sport für alle an; der Förderverein sammelt Geld für Dinge, die die Schule braucht; die Freiwillige Feuerwehr löscht Brände im Ort. Fragen Sie, welche davon es in Ihrem Ort gibt.',
    learn: { title: 'Gruppen, die allen helfen', lines: [
      'Eine gemeinnützige Organisation gibt ihr Geld aus, um Menschen zu helfen, nicht um Gewinn zu machen. In einem Verein tun Menschen gemeinsam etwas für ihren Ort.',
      'Das Deutsche Rote Kreuz hilft Menschen nach einem Unglück und sammelt Blutspenden. Die Tafel gibt Familien Lebensmittel, die sie brauchen.'], pic: null },
    match: { lead: 'Wie hilft jede Gruppe? Kreuze an.', items: [
      ['das Deutsche Rote Kreuz', 'hilft Menschen nach einem Unglück und sammelt Blutspenden'],
      ['die Tafel', 'gibt Lebensmittel an Familien, die sie brauchen'],
      ['das Tierheim', 'kümmert sich um Tiere ohne Zuhause und sucht ihnen ein neues'],
      ['der Sportverein', 'bietet Sport für Kinder und Erwachsene an'],
      ['der Förderverein der Schule', 'sammelt Geld für Dinge, die die Schule braucht'],
      ['die Freiwillige Feuerwehr', 'löscht Brände im Ort mit Freiwilligen']] },
    sort: { cols: ['hilft allen, ohne Gewinn', 'Firma, die Gewinn macht'], lead: 'Was für eine Organisation ist das? Kreise ein.', cards: [
      ['das Deutsche Rote Kreuz', 0], ['die Tafel', 0], ['das Tierheim', 0], ['der Sportverein', 0], ['die Freiwillige Feuerwehr', 0], ['der Förderverein der Schule', 0],
      ['ein Spielzeugladen', 1], ['eine Autofabrik', 1], ['ein Restaurant', 1], ['ein Kino', 1], ['eine Tankstelle', 1], ['ein Supermarkt', 1]] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Wie hilft das Rote Kreuz?', 'Es hilft Menschen nach Hochwasser, Bränden und Stürmen.', 'Es baut neue Häuser und verkauft sie an Familien.', 'Es verkauft Essen und Getränke im Supermarkt.'],
      ['Was ist das Gemeinwohl?', 'das, was für alle Menschen im Ort gut ist', 'das, was für einen Menschen gut ist, auch wenn es anderen schadet', 'das Geld, das eine Firma im Jahr verdient'],
      ['Was ist bei einer gemeinnützigen Organisation anders als bei einer Firma?', 'Sie gibt ihr Geld aus, um zu helfen, nicht um Gewinn zu machen.', 'Sie hilft nur Menschen, die selbst viel Geld haben.', 'Sie verkauft Spielzeug, damit ihre Besitzer sehr viel Gewinn machen.'],
      ['Ein Fluss tritt über die Ufer und ein Dorf steht unter Wasser. Welche Gruppe richtet Notunterkünfte für Familien ein?', 'das Deutsche Rote Kreuz', 'der Förderverein der Schule', 'ein Möbelhaus'],
      ['Wie können Kinder der Tafel helfen?', 'haltbare Lebensmittel sammeln', 'Essen bei der Tafel abholen', 'Lebensmittel im Laden verkaufen'],
      ['Warum machen Menschen ehrenamtlich in Vereinen mit?', 'um ihren Ort besser zu machen', 'um dafür viel Geld zu verdienen', 'weil sie dazu verpflichtet sind']] },
    write: { frames: [
      { prompt: 'Such dir einen Verein oder eine Hilfsorganisation in unserem Ort aus. Wie hilft sie allen?', rows: 3, accept: 'ein echter Verein oder eine echte Hilfsorganisation des Ortes und eine richtige Art, wie sie allen hilft' },
      { prompt: 'Wie könnte unsere Klasse einer gemeinnützigen Gruppe helfen? Schreibe einen Plan.', rows: 3, accept: 'eine Gruppe und eine sinnvolle Hilfe der Klasse (Lebensmittel sammeln, Geld sammeln, mithelfen, Karten basteln)' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['choose:3', 'write'] },
  },
};

/* ================================================================ tx3 (data/curr-en/tx3.js) */
const TX3 = {
  /* G3-919 Fest, flüssig, gasförmig. Changed: crayon wax → Kerzenwachs; the cooking oil → Speiseöl. */
  'G3-919': {
    subject: 'science',
    lines: LN('G3-919'),
    teach: 'Zeigen Sie einen Holzklotz, Wasser in zwei verschiedenen Bechern und einen aufgeblasenen Luftballon. Fragen Sie: „Was behält seine Form? Was nimmt die Form des Bechers an? Was füllt den Ballon aus?“ Lassen Sie dann einen Eiswürfel auf einem Teller schmelzen, und die Kinder vermuten, was Erwärmen und Abkühlen bewirken.',
    note: 'Ein fester Stoff behält seine Form; ein flüssiger Stoff nimmt die Form seines Gefäßes an; ein gasförmiger Stoff verteilt sich im ganzen Gefäß. Erwärmen kann einen festen Stoff schmelzen oder eine Flüssigkeit verdampfen lassen; Abkühlen kann eine Flüssigkeit gefrieren lassen oder aus Wasserdampf wieder Tropfen machen.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:3'], 3: ['sort:3', 'choose:2', 'write'] },
    learn: { title: 'Fest, flüssig, gasförmig', lines: ['Ein fester Stoff behält seine Form.', 'Ein flüssiger Stoff nimmt die Form seines Gefäßes an.', 'Ein Gas verteilt sich und füllt sein Gefäß aus.'] },
    sort: { cols: ['fest', 'flüssig', 'gasförmig'], chips: true, lead: 'Lies jede Karte. Kreise ein: „fest“, „flüssig“ oder „gasförmig“.', cards: [
      ['ein Holzklotz', 0, null], ['ein Eiswürfel', 0, null], ['ein Stein', 0, null], ['ein Bleistift', 0, null], ['eine Münze', 0, null],
      ['Milch in einem Glas', 1, null], ['Orangensaft', 1, null], ['Regenwasser in einer Pfütze', 1, null], ['Speiseöl', 1, null], ['Essig', 1, null],
      ['die Luft in einem Luftballon', 2, null], ['der Wasserdampf in der Luft', 2, null], ['das Gas in den Bläschen im Sprudel', 2, null], ['die Luft, die wir atmen', 2, null], ['das Helium in einem Ballon vom Jahrmarkt', 2, null]] },
    choose: { lead: 'Lies jede Aufgabe. Kreuze an, was am wahrscheinlichsten passiert.', ask: 'Was passiert?', items: [
      { s: 'Du lässt einen Eiswürfel auf einem warmen Teller liegen.', right: 'Er schmilzt zu flüssigem Wasser.', wrong: ['Er wird zu einem Stein.', 'Er wird mit der Zeit größer und härter.'], g: 'melt' },
      { s: 'Du stellst einen Becher Wasser über Nacht in das Gefrierfach.', right: 'Es gefriert zu festem Eis.', wrong: ['Es wird zu einem Gas.', 'Es bleibt die ganze Nacht flüssig.'], g: 'freeze' },
      { s: 'Ein Topf mit Wasser kocht lange auf dem Herd.', right: 'Ein Teil des Wassers wird zu Wasserdampf.', wrong: ['Das Wasser wird zu Eis.', 'Es kommt mehr Wasser dazu, bis der Topf voll ist.'], g: 'boil' },
      { s: 'Eine Tafel Schokolade liegt in einem heißen Auto.', right: 'Sie schmilzt und wird weich.', wrong: ['Sie gefriert zu einem harten, kalten Block.', 'Sie wird zu einem Gas.'], g: 'melt' },
      { s: 'Geschmolzenes Kerzenwachs wird in eine Form gegossen und kühlt ab.', right: 'Es wird hart und fest.', wrong: ['Es kocht weg.', 'Es bleibt eine dünne Flüssigkeit.'], g: 'wax' },
      { s: 'Ein Glas mit Eiswasser steht an einem heißen Tag draußen.', q: 'Was bildet sich außen am Glas?', right: 'Wassertropfen aus der Luft', wrong: ['kleine Eisstücke', 'Wasser, das durch das Glas läuft'], g: 'cond' }] },
    write: { frames: [
      { prompt: 'Schreibe über eine Zustandsänderung, die du gesehen hast. Was hat sie bewirkt: Erwärmen oder Abkühlen?', accept: 'ein echtes Beispiel (Eis schmilzt, Wasser gefriert, eine Pfütze trocknet, Butter schmilzt) mit der richtigen Ursache' },
      { prompt: 'Schreibe über etwas, das du schmelzen oder gefrieren gesehen hast. Was ist passiert, und warum?', accept: 'ein echtes Beispiel (ein Eis am Stiel schmilzt, Wasser gefriert in der Eiswürfelform, Butter schmilzt): Erwärmen lässt schmelzen, Abkühlen lässt gefrieren' }] },
  },

  /* G3-920 Energie um uns herum. Changed: «a beam that guides ships» → ein Leuchtturm; cocoa and campfire kept (review 2026-12-17: no card names its energy). The four
   * kinds as a Grundschule names them: Licht, Schall, Wärme, Bewegung. */
  'G3-920': {
    subject: 'science',
    lines: LN('G3-920'),
    teach: 'Machen Sie einen Energie-Spaziergang durch die Schule: eine Lampe, die uns sehen lässt, eine Klingel, die wir hören, eine Heizung, die einen Raum wärmt, ein Ball, der rollt. Nennen Sie jedes Mal die Energieform.',
    note: 'Lichtenergie lässt uns sehen; Schall entsteht, wenn etwas schwingt; Wärmeenergie macht Dinge warm; Bewegungsenergie hat alles, was sich bewegt. Manches gibt mehr als eine Form ab (die Sonne gibt Licht und Wärme).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:2', 'choose:2', 'write'] },
    learn: { title: 'Formen von Energie', lines: ['Lichtenergie lässt uns sehen. Schall entsteht, wenn etwas schwingt.', 'Wärmeenergie macht Dinge warm.', 'Bewegungsenergie hat alles, was sich bewegt.'] },
    sort: { cols: ['Licht', 'Schall', 'Wärme', 'Bewegung'], chips: true, lead: 'Lies jede Karte. Kreise die Energieform ein.', cards: [
      ['eine Taschenlampe in einem dunklen Zelt', 0, null], ['eine Nachttischlampe, die nachts leuchtet', 0, null], ['ein Leuchtturm in der Nacht', 0, null], ['ein Glühwürmchen, das im Dunkeln leuchtet', 0, null],
      ['das laute Bellen eines Hundes', 1, null], ['die klingelnde Schulglocke', 1, null], ['ein Lied aus dem Radio', 1, null], ['der Pfiff des Schiedsrichters beim Spiel', 1, null],
      ['eine warme Tasse Kakao', 2, null], ['eine Heizung in einem kalten Zimmer', 2, null], ['eine heiße Pfanne auf dem Herd', 2, null], ['ein Lagerfeuer, an das du die kalten Hände hältst', 2, null],
      ['ein rollender Fußball', 3, null], ['ein fahrendes Fahrrad', 3, null], ['eine Schaukel, die hin und her fliegt', 3, null], ['ein Kreisel, der sich dreht', 3, null]] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Du reibst deine Hände schnell aneinander. Sie werden warm.', q: 'Welche Energie macht sie warm?', right: 'Wärmeenergie', wrong: ['Lichtenergie', 'Schall'], g: 'rub' },
      { s: 'Eine Gitarrensaite schwingt sehr schnell hin und her.', q: 'Welche Energie hörst du?', right: 'Schall', wrong: ['Lichtenergie', 'Wärmeenergie'], g: 'guitar' },
      { s: 'Die Sonne scheint auf einen Garten.', q: 'Welche zwei Energieformen gibt sie ab?', right: 'Licht und Wärme', wrong: ['Schall und Bewegung', 'Schall und Licht'], g: 'sun' },
      { s: 'Der Wind dreht die Flügel einer Windmühle.', q: 'Welche Energie haben die Flügel, die sich drehen?', right: 'Bewegungsenergie', wrong: ['Schall', 'Lichtenergie'], g: 'wind' },
      { s: 'Ein Toaster macht Brot braun und knusprig.', q: 'Welche Energie gibt er an das Brot ab?', right: 'Wärmeenergie', wrong: ['Schall', 'Bewegungsenergie'], g: 'toast' },
      { s: 'Ein Glühwürmchen blinkt im Dunkeln.', q: 'Durch welche Energie kannst du es sehen?', right: 'Lichtenergie', wrong: ['Schall', 'Wärmeenergie'], g: 'firefly' }] },
    write: { frames: [
      { prompt: 'Schreibe über Energie bei dir zu Hause. Nenne zwei Dinge und die Energieform, die jedes abgibt.', accept: 'zwei Dinge aus der Wohnung mit passender Energieform (Lampe: Licht; Radio: Schall; Backofen: Wärme; Ventilator: Bewegung)' },
      { prompt: 'Schreibe über Energie in eurer Küche. Nenne zwei Dinge und die Energieform, die jedes abgibt.', accept: 'zwei Dinge aus der Küche mit passender Energieform (Herd oder Backofen: Wärme; Deckenlampe: Licht; Piepen der Eieruhr: Schall; Mixer: Bewegung)' }] },
  },

  /* G3-924 Wegziehen, Winterschlaf, Pflanzen ruhen. Changed: the animals of Germany (Storch, Kranich, Schwalbe, Kuckuck;
   * Fledermaus, Igel, Siebenschläfer, Murmeltier); the bear dropped (it holds Winterruhe, not Winterschlaf: the teacher
   * note says so); the pecan → eine Buche. */
  'G3-924': {
    subject: 'science',
    lines: LN('G3-924'),
    teach: 'Sprechen Sie darüber, was im Winter passiert: Manche Vögel fliegen in den Süden, manche Tiere schlafen in ihrem Bau, viele Bäume werfen ihre Blätter ab. Fragen Sie: „Was am Wetter ist der Grund dafür? Die Kälte? Weniger Regen? Weniger Futter?“',
    note: 'Wegziehen: Zugvögel fliegen in wärmere Gegenden, wo sie Futter finden (Störche, Kraniche, Schwalben). Winterschlaf: ein tiefer Schlaf durch die kalten Monate (Igel, Fledermäuse, Siebenschläfer, Murmeltiere). Eichhörnchen, Dachse und Bären halten Winterruhe: Sie schlafen viel, wachen aber zwischendurch auf und fressen; darum stehen sie nicht auf den Karten. Pflanzen ruhen und wachsen nicht, bis es wieder warm wird oder regnet (Laubbäume im Winter, Samen in trockener Erde).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:3'], 3: ['sort:2', 'choose:2', 'write'] },
    learn: { title: 'Wie Tiere und Pflanzen den Winter überstehen', lines: ['Wegziehen: Manche Tiere fliegen oder wandern in wärmere Gegenden.', 'Winterschlaf: Manche Tiere schlafen tief, solange es kalt ist.', 'Ruhezeit: Manche Pflanzen ruhen und wachsen nicht, bis es wieder warm wird.'] },
    sort: { cols: ['wegziehen', 'Winterschlaf', 'Ruhezeit'], chips: true, lead: 'Lies jede Karte. Kreise ein: „wegziehen“, „Winterschlaf“ oder „Ruhezeit“.', cards: [
      ['Störche fliegen im Herbst nach Afrika.', 0, null], ['Kraniche ziehen im Herbst in den Süden.', 0, null], ['Schwalben fliegen im Herbst nach Afrika.', 0, null], ['Der Kuckuck fliegt im Spätsommer nach Afrika.', 0, null],
      ['Fledermäuse schlafen im Winter in Höhlen.', 1, null], ['Ein Igel schläft den Winter im Laubhaufen.', 1, null], ['Ein Siebenschläfer schläft im Winter tief.', 1, null], ['Ein Murmeltier schläft den Winter im Bau.', 1, null],
      ['Ein Ahorn wirft im Herbst seine Blätter ab.', 2, null], ['Tulpenzwiebeln ruhen bis zum Frühling.', 2, null], ['Eine Buche ruht im Winter ohne Blätter.', 2, null], ['Samen ruhen im Winter in der kalten Erde.', 2, null]] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Die Tage werden kälter, und Futter ist schwer zu finden.', q: 'Was machen viele Kraniche?', right: 'in wärmere Gegenden fliegen', wrong: ['einen Bau graben und schlafen', 'ihre Federn abwerfen und ruhen'], g: 'geese' },
      { s: 'Schnee liegt auf dem Boden, und es gibt keine Insekten zu fressen.', q: 'Was macht eine Fledermaus?', right: 'Winterschlaf in einer Höhle halten', wrong: ['neue Blätter wachsen lassen', 'Eier in den Schnee legen'], g: 'bat' },
      { s: 'Es wird kalt, und die Tage werden kürzer.', q: 'Was macht ein Apfelbaum?', right: 'die Blätter abwerfen und ruhen', wrong: ['an einen warmen Ort fliegen', 'schneller wachsen als je zuvor'], g: 'tree' },
      { s: 'Im Winter ist die Erde im Beet kalt und oft gefroren.', q: 'Was machen die Samen in der Erde?', right: 'ruhen, bis es warm wird', wrong: ['sehr schnell wachsen', 'neue Blätter bilden'], g: 'seed' },
      { s: 'Der Frühling kommt, und es wird wärmer.', q: 'Was macht ein Igel?', right: 'aufwachen und sein Winterquartier verlassen', wrong: ['mit dem Winterschlaf anfangen', 'für den Sommer in den Süden fliegen'], g: 'spring' },
      { s: 'Es ist warm, und es gibt viel Futter.', q: 'Wie hilft das jungen Tieren?', right: 'Sie wachsen schnell und werden stark.', wrong: ['Sie hören auf zu wachsen.', 'Sie halten sofort Winterschlaf.'], g: 'grow' }] },
    write: { frames: [
      { prompt: 'Schreibe über ein Tier im Winter. Zieht es weg oder hält es Winterschlaf? Was am Wetter ist der Grund?', accept: 'ein Tier mit dem richtigen Verhalten und einem Grund: Kälte oder wenig Futter; richtig sind auch Winterruhe (Eichhörnchen, Dachs) und Winterstarre (Frosch, Eidechse), wenn das Kind sie richtig beschreibt' },
      { prompt: 'Wähle: eine Fledermaus oder einen Kranich. Was macht das Tier im Winter? Welches Wetter ist der Grund?', accept: 'die Fledermaus hält Winterschlaf (Kälte, keine Insekten); der Kranich zieht in wärmere Gegenden (Kälte, wenig Futter)' }] },
  },

  /* G3-915 Rampen, Tempo und Energie (the factory writes the table in cm; its question lines are the rules of the spec) */
  'G3-915': {
    subject: 'science',
    lines: LN('G3-915'),
    teach: 'Bauen Sie eine Rampe aus Büchern und einem Brett. Lassen Sie ein Spielzeugauto von einem, zwei, drei und vier Büchern Höhe hinunterrollen, und messen Sie jedes Mal, wie weit es rollt. Fragen Sie: „Wann war das Auto am schnellsten? Woran erkennst du, dass es am meisten Energie hatte?“',
    note: 'Was sich bewegt, hat Bewegungsenergie; je schneller es sich bewegt, desto mehr Energie hat es. Von einer höheren Rampe ist das Auto unten schneller, darum rollt es weiter.',
    plan: { 1: ['learn', 'ramp'], 2: ['ramp'], 3: ['ramp', 'write'] },
    learn: { title: 'Tempo und Energie', lines: ['Was sich bewegt, hat Bewegungsenergie.', 'Je schneller es sich bewegt, desto mehr Energie hat es.', 'Von einer höheren Rampe ist es unten schneller.'] },
    ramp: { lead: 'Lies die Tabelle. Kreise die Antworten ein.', sets: [
      { title: 'Ein Spielzeugauto auf der Rampe', thing: 'toy car', intro: 'Eine Klasse hat ein Spielzeugauto eine Rampe hinunterrollen lassen, die mit Büchern höher gemacht wurde. Sie hat gemessen, wie weit es gerollt ist.', lo: [6, 10], step: [4, 9],
        means: { q: 'Was zeigt der Versuch?', right: 'Ein schnelleres Auto hat mehr Energie und rollt weiter.', wrong: ['Ein schnelleres Auto hat weniger Energie und hält früher an.', 'Die Höhe der Rampe ändert nicht, wie weit es rollt.'] } },
      { title: 'Eine Murmel auf der Rampe', thing: 'marble', intro: 'Eine Klasse hat eine Murmel eine Rampe hinunterrollen lassen, die mit Büchern höher gemacht wurde. Sie hat gemessen, wie weit sie gerollt ist.', lo: [8, 12], step: [5, 10],
        means: { q: 'Was zeigt der Versuch?', right: 'Eine schnellere Murmel hat mehr Energie und rollt weiter.', wrong: ['Eine schnellere Murmel hat weniger Energie und hält früher an.', 'Die Höhe der Rampe ändert nicht, wie weit sie rollt.'] } },
      { title: 'Ein Ball auf der Rampe', thing: 'ball', intro: 'Eine Klasse hat einen kleinen Ball eine Rampe hinunterrollen lassen, die mit Büchern höher gemacht wurde. Sie hat gemessen, wie weit er gerollt ist.', lo: [5, 9], step: [4, 8],
        means: { q: 'Was zeigt der Versuch?', right: 'Ein schnellerer Ball hat mehr Energie und rollt weiter.', wrong: ['Ein schnellerer Ball hat weniger Energie und hält früher an.', 'Die Höhe der Rampe ändert nicht, wie weit er rollt.'] } }],
      lv: { 1: { rows: 4, asks: ['farthest', 'least', 'diff'] }, 2: { rows: 4, asks: ['fastest', 'diff', 'predict', 'means'] }, 3: { rows: 3, shuffle: true, asks: ['diff', 'predict', 'means'] } } },
    choose: { lead: 'Lies die Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Zwei Bälle sind gleich. Einer rollt schnell, einer langsam.', q: 'Welcher hat mehr Bewegungsenergie?', right: 'der schnelle Ball', wrong: ['der langsame Ball', 'Beide haben gleich viel.'], g: 'balls' },
      { s: 'Eine Kegelkugel rollt in die Kegel, erst langsam, dann schnell.', q: 'Wann fallen mehr Kegel um?', right: 'wenn sie schnell rollt', wrong: ['wenn sie langsam rollt', 'beide Male gleich viele'], g: 'bowl' },
      { s: 'Ein Fahrrad rollt einen Berg hinunter und wird immer schneller.', q: 'Was passiert mit seiner Bewegungsenergie?', right: 'Sie wird mehr.', wrong: ['Sie geht verloren.', 'Sie bleibt gleich.'], g: 'bike' },
      { s: 'Du willst Tempo und Energie mit einer Rampe fair testen.', q: 'Was sollst du verändern?', right: 'nur die Höhe der Rampe', wrong: ['jedes Mal die Rampe und das Auto', 'jedes Mal das Auto, das du nimmst'], g: 'fair' }] },
    write: { frames: [
      { prompt: 'Schreibe ein Ergebnis. Wie hat die Höhe der Rampe das Tempo, die Energie und die Strecke verändert?', accept: 'je höher die Rampe, desto schneller war es unten, desto mehr Bewegungsenergie hatte es und desto weiter ist es gerollt; mit Zahlen aus der Tabelle', rows: 2 },
      { prompt: 'Nutze die Tabelle. Was würdest du einem Freund über die Höhe der Rampe und die Energie erzählen?', accept: 'ein höherer Start gibt mehr Tempo und mehr Energie, darum rollt es weiter; mit zwei Höhen und ihren Strecken', rows: 2 }] },
  },

  /* G3-921 Stoffe verbinden. Changed: foam → Kork; plastic wrap → Frischhaltefolie; adobe → Lehm mit Stroh (as in the old
   * Fachwerkhäuser). */
  'G3-921': {
    subject: 'science',
    lines: LN('G3-921'),
    teach: 'Geben Sie den Gruppen Bauklötze, Papier, Klebeband, Ton, Sand und Strohhalme. Fragen Sie: „Welche Materialien verbindet ihr, um den höchsten Turm zu bauen, der stehen bleibt? Warum dieses Material für den Boden?“ Formen Sie dann einen Ziegel aus Sand mit und ohne Ton und vergleichen Sie.',
    note: 'Materialien werden wegen ihrer Eigenschaften verbunden: Schwere, breite Klötze geben einen festen Stand; Klebeband verbindet; Ton hält Sandkörner zusammen, sodass ein getrockneter Ziegel fester ist; gefaltetes Papier ist steifer als glattes.',
    plan: { 1: ['learn', 'choose:2', 'choose3:1'], 2: ['choose:1', 'choose3:1', 'match:3'], 3: ['choose:2', 'match:2', 'write'] },
    learn: { title: 'Materialien verbinden', lines: ['Wir wählen Materialien nach ihren Eigenschaften aus.', 'Verbundene Materialien können etwas fester oder besser machen.', 'Ton mit Sand gemischt gibt einen festeren Ziegel.'] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Du baust einen Turm, der nicht umkippen darf.', q: 'Welches Material ist am besten für den Boden?', right: 'schwere Holzklötze', wrong: ['Wattebäusche', 'Papiertaschentücher'], g: 'tower' },
      { s: 'Du baust ein Spielzeugboot, das schwimmen soll.', q: 'Welches Material ist am besten für den Rumpf?', right: 'Kork', wrong: ['ein Stein', 'ein Eisenklotz'], g: 'boat' },
      { s: 'Du baust eine Brücke aus Papier.', q: 'Was macht das Papier stabiler?', right: 'es im Zickzack falten', wrong: ['es ganz nass machen', 'überall Löcher hineinschneiden'], g: 'bridge' },
      { s: 'Du machst einen Regenmantel für eine Spielfigur.', q: 'Welches Material ist am besten?', right: 'Frischhaltefolie', wrong: ['ein Küchentuch aus Papier', 'Seidenpapier'], g: 'rain' },
      { s: 'Du machst einen Topf für eine Pflanze, der Wasser halten muss.', q: 'Welches Material ist am besten?', right: 'gebrannter Ton', wrong: ['Papier', 'Stoff'], g: 'pot' }] },
    choose3: { lead: 'Lies über verbundene Materialien. Kreuze die beste Antwort an.', items: [
      { s: 'Sand allein zerbröselt, wenn er trocknet.', q: 'Was kannst du dazumischen, damit der Ziegel fester wird?', right: 'Ton', wrong: ['mehr trockenen Sand', 'nur Wasser'], g: 'brick' },
      { s: 'Du verbindest zwei Wände eines Turms aus Pappe.', q: 'Welches Material hält sie am besten zusammen?', right: 'starkes Klebeband', wrong: ['Wasser', 'Sand'], g: 'join' },
      { s: 'Früher mischten Menschen Stroh in feuchten Lehm, um die Wände von Fachwerkhäusern zu bauen.', q: 'Warum mischten sie Stroh hinein?', right: 'Es hält den Lehm zusammen.', wrong: ['Es macht den Lehm nasser.', 'Es lässt die Wand schmelzen.'], g: 'adobe' }] },
    match: { lead: 'Kreise ein, wofür jedes Material am besten passt.', items: [
      ['Gummi ist biegsam und rutscht nicht.', 'die Sohlen von Schuhen', null],
      ['Glas ist durchsichtig.', 'eine Fensterscheibe', null],
      ['Stahl ist fest und hart.', 'das Gerüst einer Brücke', null, ['ein Bücherregal', 'ein Eimer']],
      ['Wolle ist weich und warm.', 'eine Wintermütze', null, ['ein Badetuch']],
      ['Plastik ist wasserdicht.', 'ein Eimer', null, ['die Sohlen von Schuhen', 'eine Fensterscheibe']],
      ['Baumwolle ist weich und saugt Wasser auf.', 'ein Badetuch', null, ['eine Wintermütze']],
      ['Holz ist fest und lässt sich gut sägen.', 'ein Bücherregal', null, ['das Gerüst einer Brücke', 'ein Eimer']]] },
    write: { frames: [
      { prompt: 'Plane einen eigenen Turm. Welche Materialien verbindest du, und warum?', accept: 'zwei oder mehr Materialien mit einem Grund aus ihren Eigenschaften (schwere Klötze für einen festen Stand, Klebeband zum Verbinden, leichte Strohhalme für oben)', rows: 3 },
      { prompt: 'Plane einen Turm, der im Wind stehen bleibt. Welche Materialien verbindest du für den Boden, die Wände und die Spitze?', accept: 'ein schwerer, breiter Boden (Klötze, ein Ziegel aus Sand und Ton), verbundene Wände (Klebeband, Pappe), eine leichte Spitze (Strohhalme, Papier), jeweils mit einem Grund', rows: 3 }] },
  },

  /* G3-916 Modelle von Sonne, Erde und Mond */
  'G3-916': {
    subject: 'science',
    lines: LN('G3-916'),
    teach: 'Bauen Sie ein bewegliches Modell: Eine Lampe ist die Sonne, ein großer Ball die Erde, ein kleiner Ball der Mond. Ein Kind trägt die Erde um die Sonne, ein anderes den Mond um die Erde. Fragen Sie: „Was zeigt unser Modell gut? Was kann es nicht zeigen?“',
    note: 'Die Erde umkreist die Sonne in etwa einem Jahr; der Mond umkreist die Erde in etwa einem Monat; die Erde dreht sich in etwa einem Tag einmal um sich selbst. Modelle helfen, Ideen zu sehen und zu prüfen, unterscheiden sich aber von der Wirklichkeit in Größe, Maßstab, Material und Eigenschaften.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:2', 'choose2:2'], 3: ['choose:2', 'choose2:1', 'draw'] },
    learn: { title: 'Umlaufbahnen', lines: ['Die Erde umkreist die Sonne. Eine Runde dauert etwa ein Jahr.', 'Der Mond umkreist die Erde. Eine Runde dauert etwa einen Monat.', 'Ein Modell hilft uns, die Umlaufbahnen zu sehen, aber es ist nicht die Wirklichkeit.'] },
    choose: { lead: 'Lies jede Frage. Kreise die beste Antwort ein.', items: [
      { s: 'Die Erde bewegt sich auf einer Bahn um einen größeren Himmelskörper.', q: 'Was umkreist die Erde?', right: 'die Sonne', wrong: ['den Mond', 'den Mars'], g: 'earth' },
      { s: 'Der Mond bewegt sich auf einer Bahn um einen größeren Himmelskörper.', q: 'Was umkreist der Mond?', right: 'die Erde', wrong: ['den Mars', 'den Jupiter'], g: 'moon' },
      { s: 'Die Erde läuft einmal ganz um die Sonne.', q: 'Wie lange dauert das?', right: 'etwa ein Jahr', wrong: ['etwa einen Tag', 'etwa eine Woche'], g: 'year' },
      { s: 'Der Mond läuft einmal ganz um die Erde.', q: 'Wie lange dauert das?', right: 'etwa einen Monat', wrong: ['etwa einen Tag', 'etwa ein Jahr'], g: 'month' },
      { s: 'Die Erde dreht sich, während sie die Sonne umkreist.', q: 'Wie lange dauert eine Drehung?', right: 'etwa einen Tag', wrong: ['etwa einen Monat', 'etwa ein Jahr'], g: 'spin' },
      { s: 'In einem Modell ist eine Lampe die Sonne, ein großer Ball die Erde und ein kleiner Ball der Mond.', q: 'Worum soll sich der große Ball bewegen?', right: 'um die Lampe', wrong: ['um den kleinen Ball', 'um gar nichts'], g: 'model' }] },
    choose2: { lead: 'Lies über jedes Modell. Kreuze die beste Antwort an.', items: [
      { s: 'Ein Globus ist ein Modell der Erde.', q: 'Was ist an einem Globus anders als an der echten Erde?', right: 'Er ist viel kleiner als die Erde.', wrong: ['Er zeigt die Form der Erde.', 'Er zeigt, wo die Meere sind.'], g: 'globe' },
      { s: 'Eine Zeichnung des Sonnensystems passt auf eine Seite.', q: 'Was zeigt die Zeichnung nicht richtig?', right: 'die Abstände zwischen den Planeten', wrong: ['die Reihenfolge der Planeten', 'welcher Planet der Sonne am nächsten ist'], g: 'draw' },
      { s: 'Eine Klasse nimmt eine Lampe als Sonne und einen Schaumstoffball als Erde.', q: 'Was ist ein Vorteil dieses Modells?', right: 'Man sieht, wie die Erde um die Sonne läuft.', wrong: ['Es ist so heiß wie die echte Sonne.', 'Es ist so groß wie die echte Erde.'], g: 'lamp' },
      { s: 'Ein Modell des Mondes aus Ton zeigt seine Krater.', q: 'Was ist am Tonmodell anders als am echten Mond?', right: 'Es ist nicht aus echtem Mondgestein.', wrong: ['Es zeigt die runde Form des Mondes.', 'Es zeigt, wo die Krater sind.'], g: 'clay' },
      { s: 'Ein Computermodell zeigt, wie der Mond die Erde umkreist.', q: 'Was ist ein Vorteil eines Computermodells?', right: 'Es kann einen Monat in einer Minute zeigen.', wrong: ['Es ist aus echtem Mondgestein.', 'Es ist größer als der echte Mond.'], g: 'computer' },
      { s: 'In einem Modell sind Sonne und Erde gleich große Bälle.', q: 'Was ist an diesem Modell falsch?', right: 'Die echte Sonne ist viel größer als die Erde.', wrong: ['Die echte Sonne ist kleiner als die Erde.', 'Die echte Sonne ist so groß wie die Erde.'], g: 'size' }] },
    draw: { frames: [
      { prompt: 'Male ein Modell von Sonne, Erde und Mond mit Pfeilen für ihre Umlaufbahnen. Schreibe auf, was dein Modell nicht zeigen kann.', accept: 'die Erde auf einer Bahn um die Sonne und der Mond auf einer Bahn um die Erde; was es nicht kann: z. B. die Größen stimmen nicht, es bewegt sich nicht, es ist nicht heiß', h: 170 },
      { prompt: 'Male ein Modell, wie der Mond die Erde umkreist. Schreibe auf, was dein Modell gut zeigt und was es nicht kann.', accept: 'der Mond auf einer Bahn um die Erde; gut: die Bahn oder wer um wen läuft; was es nicht kann: die Größen stimmen nicht, es bewegt sich nicht, falsches Material', h: 170 }] },
  },

  /* G2-860 Sonne, Mond und Fernrohre */
  'G2-860': {
    subject: 'science',
    lines: LN('G2-860'),
    teach: 'Sprechen Sie über die Sonne als unseren nächsten Stern. Leuchten Sie in einem dunklen Raum mit einer Taschenlampe auf einen Ball: So zeigen Sie, wie der Mond das Licht zurückwirft. Vergleichen Sie Bilder vom Mond mit und ohne Fernrohr. Nie in die Sonne schauen, weder mit bloßem Auge noch mit einem Gerät.',
    note: 'Die Sonne ist ein Stern: Sie macht ihr eigenes Licht und ihre eigene Wärme. Der Mond macht kein Licht; er wirft das Licht der Sonne zurück. Ein Fernrohr lässt weit entfernte Dinge größer erscheinen und zeigt schwache Sterne und Einzelheiten, die wir mit bloßem Auge nicht sehen.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'sort:4'], 3: ['choose:2', 'sort:3', 'write'] },
    learn: { title: 'Sonne, Mond und Fernrohre', lines: ['Die Sonne ist ein Stern. Sie gibt der Erde Licht und Wärme.', 'Der Mond macht kein Licht. Er wirft das Licht der Sonne zurück.', 'Ein Fernrohr lässt weit entfernte Dinge größer aussehen.'], pic: 'space/telescope' },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Die Sonne ist ein Stern.', q: 'Was gibt die Sonne der Erde?', right: 'Licht und Wärme', wrong: ['Regen und Schnee', 'Wind und Wolken'], g: 'sun' },
      { s: 'Der Mond sieht nachts hell aus.', q: 'Warum?', right: 'Er wirft das Licht der Sonne zurück.', wrong: ['Er macht nachts sein eigenes Licht.', 'Er ist ein kleiner brennender Stern.'], g: 'moon' },
      { s: 'Die Sonne sieht größer aus als die anderen Sterne.', q: 'Warum?', right: 'Sie ist der Stern, der der Erde am nächsten ist.', wrong: ['Sie ist der einzige Stern am Himmel.', 'Sie ist uns näher als der Mond.'], g: 'close' },
      { s: 'Du schaust dir den Mond mit einem Fernrohr an.', q: 'Was kannst du besser sehen?', right: 'die Krater auf dem Mond', wrong: ['Menschen auf dem Mond', 'wie der Mond Licht macht'], g: 'craters' },
      { s: 'Ein Fernrohr lässt weit entfernte Dinge näher aussehen.', q: 'Was hilft es dir zu sehen?', right: 'schwache Sterne, die du mit bloßem Auge nicht siehst', wrong: ['das Innere eines Steins auf dem Boden', 'Geräusche von Planeten im Weltall'], g: 'faint' },
      { s: 'Du willst dir die Sonne anschauen.', q: 'Was sollst du tun?', right: 'Nie hineinschauen, auch nicht mit einem Fernrohr.', wrong: ['Sie mit einem Fernrohr anschauen.', 'Lange mit einer Sonnenbrille hineinschauen.'], g: 'safe' }] },
    sort: { cols: ['mit bloßem Auge', 'nur mit Fernrohr'], chips: true, lead: 'Lies jede Karte. Kannst du es mit bloßem Auge sehen? Kreise ein: „mit bloßem Auge“ oder „nur mit Fernrohr“.', cards: [
      ['der Vollmond', 0, null], ['ein heller Stern', 0, null], ['Wolken am Himmel', 0, null], ['ein Regenbogen', 0, null],
      ['die Ringe des Saturn', 1, null], ['die kleinen Monde des Jupiter', 1, null], ['winzige Krater auf dem Mond', 1, null], ['sehr schwache, weit entfernte Sterne', 1, null]] },
    write: { frames: [
      { prompt: 'Schreibe, wie der Mond mit bloßem Auge aussieht und wie er durch ein Fernrohr aussieht.', accept: 'mit bloßem Auge: eine helle Form mit grauen Flecken; mit Fernrohr: größer, mit Kratern und Bergen', rows: 2 },
      { prompt: 'Schreibe, was ein Fernrohr Menschen sehen lässt und warum das nützlich ist.', accept: 'weit entfernte oder schwache Dinge (Sterne, Planeten, Krater) sehen größer oder heller aus, so kann man sie erforschen', rows: 2 }] },
  },
};

/* ================================================================ tx5 (data/curr-en/tx5.js) */
const TX5 = {
  /* G3-954 Vier Körpersysteme. The systems as a Klasse 3 names them: Skelett, Muskeln, Blutkreislauf, Atmung. */
  'G3-954': {
    lines: LN('G3-954'),
    teach: 'Zeigen Sie beim Vorlesen jedes Teil am eigenen Körper: den Schädel am Kopf, die Rippen um die Brust, die Wirbelsäule den Rücken hinunter; die Muskeln an Armen und Beinen; das Herz in der Brust, etwas links, die Adern unter der Haut; die Nase, die Luftröhre im Hals und die Lunge hinter den Rippen. Nennen Sie dann die Hauptaufgabe jedes Systems. Auf dem Blatt ordnen die Kinder Teile und Aufgaben zu, wählen Bilder und erklären.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'sort:4'], 3: ['choose:4', 'write'] },
    learn: { title: 'Vier Körpersysteme', pic: null, lines: [
      '**Skelett**: Knochen wie der Schädel, die Rippen und die Wirbelsäule. Es hält den Körper aufrecht und schützt Gehirn, Herz und Lunge.',
      '**Muskeln**: die Muskeln im ganzen Körper. Muskeln ziehen an den Knochen und bewegen so den Körper.',
      '**Blutkreislauf**: das Herz (in der Brust), die Adern und das Blut. Das Herz pumpt das Blut durch den ganzen Körper.',
      '**Atmung**: die Nase, die Luftröhre und die Lunge (in der Brust, hinter den Rippen). Sie holt Luft herein und lässt Luft hinaus.'] },
    pick: { lead: 'Lies jede Frage. Kreise das richtige Bild ein.', size: 70, items: [
      { q: 'Welches Bild zeigt das Skelett?', right: 'body parts/skeleton', wrong: ['body parts/heart', 'body parts/brain'], g: 'skeletal' },
      { q: 'Welches Bild zeigt den wichtigsten Teil des Blutkreislaufs?', right: 'body parts/heart', wrong: ['body parts/skeleton', 'body parts/brain'], g: 'circulatory' },
      { q: 'Welches Bild zeigt die Teile, die an den Knochen ziehen und den Körper bewegen?', right: 'body parts/muscles', wrong: ['body parts/brain', 'body parts/heart'], g: 'muscular' },
      { q: 'Welches Bild zeigt, wo die Luft bei der Atmung hereinkommt?', right: 'tx5art:nose=nose', wrong: ['body parts/ear', 'body parts/eye'], g: 'respiratory' }] },
    sort: { cols: ['Skelett', 'Muskeln', 'Blutkreislauf', 'Atmung'], lead: 'Lies jede Karte. Zu welchem System gehört sie? Kreise ein.', cards: [
      ['der Schädel', 0], ['die Rippen', 0], ['die Wirbelsäule', 0], ['hält den Körper aufrecht', 0],
      ['der Bizeps am Oberarm', 1], ['ziehen an den Knochen, um sie zu bewegen', 1], ['die Beinmuskeln, mit denen du rennst', 1],
      ['das Herz, das Blut pumpt', 2], ['die Adern', 2], ['pumpt das Blut durch den ganzen Körper', 2],
      ['die Lunge', 3], ['die Luftröhre', 3], ['holt Luft herein und lässt sie hinaus', 3]] },
    choose: { lead: 'Lies jede Aufgabe. Kreuze die beste Antwort an.', items: [
      { s: 'Wo ist deine Lunge?', right: 'in der Brust, hinter den Rippen', wrong: ['im Bauch, unter den Hüften', 'im Kopf, gleich hinter den Augen'] },
      { s: 'Was ist die Hauptaufgabe des Skeletts?', right: 'den Körper aufrecht halten und schützen', wrong: ['Blut durch den ganzen Körper pumpen', 'Luft in den Körper holen'] },
      { s: 'Welcher Teil gehört zum Blutkreislauf?', right: 'die Adern', wrong: ['die Luftröhre im Hals', 'der Schädel'] },
      { s: 'Was tun die Muskeln, damit sich dein Arm bewegt?', right: 'sie ziehen an den Knochen', wrong: ['sie pumpen Blut durch die Knochen', 'sie holen Luft herein'] },
      { s: 'Zu welchem System gehört die Luftröhre?', right: 'Atmung', wrong: ['Blutkreislauf', 'Muskeln'] },
      { s: 'Was schützt dein Gehirn?', right: 'der Schädel', wrong: ['die Lunge', 'die Luftröhre'] },
      { s: 'Wo ist dein Herz?', right: 'in der Brust, etwas links', wrong: ['im Hals, unter dem Kinn', 'im Bauch, gleich neben der Hüfte'] }] },
    write: { frames: [
      { rows: 4, prompt: 'Such dir ein Körpersystem aus. Nenne zwei seiner Teile, sag, wo sie sind, und schreibe seine Hauptaufgabe auf.', accept: 'eins der vier Systeme mit zwei richtigen Teilen, ihrem Ort und seiner Aufgabe, z. B. Atmung: Nase und Lunge in der Brust; sie holt Luft herein und lässt Luft hinaus' },
      { rows: 4, prompt: 'Wie arbeiten Skelett und Muskeln zusammen, wenn du einen Ball schießt?', accept: 'die Muskeln ziehen an den Knochen des Beins und bewegen sie; die Knochen halten den Körper und geben den Muskeln etwas, woran sie ziehen' }] },
  },
};

/* ================================================================ tx7b (data/curr-en/tx7b.js) */
const TX7B = {
  /* G3-965 Wüste, Gebirge, Küste, Ebene. Changed: the wetland → die Küste an der Nordsee (the Hallig); El Paso and a Gulf
   * Coast town → ein Dorf in den Alpen and eine Hallig in der Nordsee. Facts: Hallig houses stand on Warften (earth
   * mounds) and the Hallig floods at «Landunter»; Alpine villages are protected by Bannwald and Lawinenverbauungen. */
  'G3-965': {
    lines: LN('G3-965'),
    teach: 'Zeigen Sie Bilder von einer Wüste, von Bergen, von einer Küste und von einer weiten Ebene. Fragen Sie: Was wäre schwer, wenn man hier lebt? Was bauen die Menschen? Lesen Sie den Kasten vor. Niveau 1: Das Kind ordnet jede Lebensweise ihrem Ort zu. Niveau 2: Das Kind sortiert, wie Menschen sich anpassen (anders leben oder bauen) und wie sie die Landschaft verändern. Niveau 3: Das Kind vergleicht ein Dorf in den Alpen mit einer Hallig in der Nordsee und schreibt eine Gemeinsamkeit und einen Unterschied auf.',
    plan: { 1: ['learn', 'match:4'], 2: ['learn2', 'sort:6'], 3: ['learn3', 'choose:4', 'write'] },
    learn: { title: 'Vier Landschaften', lines: ['Wüste: heiß und trocken, mit wenig Regen.', 'Gebirge: hoch, steil und kalt, mit Schnee im Winter.', 'Küste: flaches Land am Meer, das bei Sturmflut überschwemmt werden kann.', 'Ebene: weites, flaches Land mit großen Feldern, weit weg vom Meer.'] },
    match: { lead: 'Lies, wie die Menschen leben. Kreise den Ort ein.', items: [
      { a: 'Dicke Lehmwände halten die Häuser in der heißen Sonne kühl.', b: 'Wüste' },
      { a: 'Kanäle bringen Flusswasser auf die trockenen Felder.', b: 'Wüste' },
      { a: 'Ein Wald oberhalb des Dorfes schützt die Häuser vor Lawinen.', b: 'Gebirge' },
      { a: 'Ein Tunnel wird durch den Fels gebaut, damit eine Straße hindurchführt.', b: 'Gebirge' },
      { a: 'Die Häuser stehen auf hohen Erdhügeln, damit das Wasser sie nicht erreicht.', b: 'Küste' },
      { a: 'Ein Deich hält bei Sturm das Meer vom Land fern.', b: 'Küste' },
      { a: 'Lange, gerade Straßen führen durch das flache Land, weit weg vom Meer.', b: 'Ebene' },
      { a: 'Auf den weiten, flachen Feldern weit weg vom Meer wachsen Weizen und Mais.', b: 'Ebene' }] },
    learn2: { title: 'Anpassen oder verändern?', lines: ['Anpassen: Die Menschen leben oder bauen so, dass es zum Ort passt.', 'Verändern: Die Menschen verändern den Ort selbst.'] },
    sort: { lead: 'Passen sich die Menschen an den Ort an, oder verändern sie ihn? Kreise ein.', cols: ['anpassen', 'verändern'], cards: [
      ['Menschen in der Wüste bauen Häuser mit dicken Lehmwänden.', 0],
      ['Häuser im Gebirge haben feste Dächer, die schweren Schnee tragen.', 0],
      ['Bei Landunter bleiben die Menschen in den Häusern auf der Warft, bis das Wasser abläuft.', 0],
      ['Menschen in der Wüste tragen Hüte und weite, helle Kleidung.', 0],
      ['Menschen im Gebirge ziehen warme Kleidung an und legen Schneeketten an.', 0],
      ['Bauern graben Kanäle, um Flusswasser in die Wüste zu bringen.', 1],
      ['Arbeiter sprengen einen Tunnel durch einen Berg.', 1],
      ['Menschen bauen Deiche, um das Meer zurückzuhalten.', 1],
      ['Bauern pflügen die Ebene, um Weizen zu säen.', 1],
      ['Arbeiter legen ein Moor trocken, um eine Straße zu bauen.', 1]] },
    learn3: { title: 'Ein Dorf in den Alpen und eine Hallig', lines: [
      'Ein Dorf in den Alpen liegt hoch im Gebirge. Im Winter fällt viel Schnee. Ein Wald oberhalb des Dorfes und Zäune am Hang schützen die Häuser vor Lawinen.',
      'Eine Hallig ist eine kleine Insel in der Nordsee ohne hohen Deich. Bei Sturmflut steht sie unter Wasser. Darum stehen die Häuser auf hohen Erdhügeln, den Warften.',
      'An beiden Orten müssen die Menschen mit dem Wetter rechnen, und an beiden Orten kommen im Sommer viele Urlaubsgäste.'] },
    choose: { lead: 'Lies jede Frage. Kreise ein: das Alpendorf, die Hallig oder beide.', items: [
      { s: 'Wo schützen ein Wald und Zäune am Hang die Häuser vor Lawinen?', right: 'das Alpendorf', wrong: ['die Hallig', 'beide'], g: 'canal' },
      { s: 'Wo fällt im Winter viel Schnee?', right: 'das Alpendorf', wrong: ['die Hallig', 'beide'], g: 'alp' },
      { s: 'Wo liegt der Ort hoch im Gebirge?', right: 'das Alpendorf', wrong: ['die Hallig', 'beide'], g: 'alp' },
      { s: 'Wo stehen die Häuser auf hohen Erdhügeln?', right: 'die Hallig', wrong: ['das Alpendorf', 'beide'], g: 'stilts' },
      { s: 'Wo steht bei Sturmflut fast alles Land unter Wasser?', right: 'die Hallig', wrong: ['das Alpendorf', 'beide'], g: 'flood' },
      { s: 'Wo müssen die Menschen mit dem Wetter rechnen?', right: 'beide', wrong: ['das Alpendorf', 'die Hallig'], g: 'air' },
      { s: 'Wo kommen im Sommer viele Urlaubsgäste?', right: 'beide', wrong: ['das Alpendorf', 'die Hallig'], g: 'shade' }] },
    write: { frames: [
      { prompt: 'Schreibe eine Gemeinsamkeit und einen Unterschied zwischen dem Alpendorf und der Hallig.', rows: 3, accept: 'gemeinsam: man muss mit dem Wetter rechnen, viele Urlaubsgäste; verschieden: das Alpendorf liegt hoch im Gebirge mit Schnee und Lawinenschutz, die Hallig liegt flach im Meer mit Häusern auf Warften gegen das Wasser' }] },
  },

  /* G3-969 Mobbing und Cybermobbing: Was tun? Changed: the counselor → die Schulsozialarbeiterin. */
  'G3-969': {
    lines: LN('G3-969'),
    teach: 'Sprechen Sie über den Unterschied zwischen einem einmaligen gemeinen Moment und Mobbing (absichtlich gemein, immer wieder). Lesen Sie den Kasten vor. Niveau 1: Das Kind sortiert Reaktionen in hilfreich und nicht hilfreich. Niveau 2: Das Kind liest vier Situationen, in der Schule und im Internet, und kreuzt die beste Reaktion an. Niveau 3: Das Kind schreibt einen Plan für eine Situation im Internet und eine in der Schule und nennt einen Erwachsenen, dem es vertraut.',
    note: 'Manche Kinder der Klasse werden vielleicht gemobbt oder haben andere gemobbt. Sprechen Sie über Handlungen, nie über Kinder der Klasse, und sagen Sie den Kindern, wo sie allein mit Ihnen reden können.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:5'], 2: ['choose:4'], 3: ['choose2:4', 'frame'] },
    learn: { title: 'Wenn jemand gemobbt wird', lines: [
      '**Wenn es dir in der Schule passiert:** Sag mit fester, ruhiger Stimme „Stopp!“, geh weg und erzähl es einem Erwachsenen, dem du vertraust.',
      '**Wenn es dir im Internet passiert:** Antworte nicht, speichere die Nachricht, blockiere den Absender und erzähl es einem Erwachsenen.',
      '**Wenn es einem anderen Kind passiert:** Mach nicht mit und lach nicht mit, stell dich zu dem Kind und hol Hilfe bei einem Erwachsenen.'] },
    sort: { lead: 'Ist das eine hilfreiche Reaktion auf Mobbing? Kreise ein.', cols: ['hilfreich', 'nicht hilfreich'], cards: [
      ['Mit fester, ruhiger Stimme „Stopp!“ sagen und weggehen.', 0],
      ['Einem Erwachsenen, dem du vertraust, erzählen, was passiert ist.', 0],
      ['Auf eine gemeine Nachricht nicht antworten, sie speichern und einem Erwachsenen zeigen.', 0],
      ['Die Person blockieren, die gemeine Nachrichten schickt.', 0],
      ['Sich zu dem Kind stellen, das gemobbt wird, und es zum Spielen einladen.', 0],
      ['Es deiner Lehrerin sagen.', 0],
      ['Zurückschlagen.', 1],
      ['Den gemeinen Beitrag an deine Freunde weiterschicken.', 1],
      ['Mitlachen, damit der andere dich mag.', 1],
      ['Eine gemeine Nachricht zurückschicken.', 1],
      ['Es geheim halten.', 1],
      ['Die gemeinen Nachrichten löschen, bevor jemand sie sieht.', 1]] },
    choose: { lead: 'Lies jede Situation. Was ist das Beste, was du tun kannst? Kreuze es an.', items: [
      { s: 'Ein Junge im Schulbus beschimpft dich jeden Tag.', right: 'Ruhig „Stopp!“ sagen und es dem Busfahrer sagen.', wrong: ['Ihn noch schlimmer beschimpfen als er dich.', 'Still sein und es keinem Menschen erzählen.'], g: 'bus' },
      { s: 'Jemand schickt dir in einem Spiele-Chat eine gemeine Nachricht.', right: 'Nicht antworten; speichern, blockieren, Erwachsenen zeigen.', wrong: ['Sofort eine noch gemeinere Nachricht zurückschreiben.', 'Sie schnell löschen, damit kein Erwachsener sie sieht.'], g: 'chat' },
      { s: 'Kinder lachen in der Pause über ein neues Mädchen und lassen es nicht mitspielen.', right: 'Zu ihr gehen, sie einladen und es der Lehrerin sagen.', wrong: ['Mitlachen, damit sie nicht auf dir herumhacken.', 'Weggehen und so tun, als hättest du nichts gesehen.'], g: 'recess' },
      { s: 'Ein Mitschüler stellt ein gemeines Foto von deiner Freundin ins Internet.', right: 'Nicht weiterschicken; speichern und einem Erwachsenen zeigen.', wrong: ['Es nur ein paar guten Freunden schicken, die nichts sagen.', 'Ein gemeines Foto von dem Mitschüler ins Internet stellen.'], g: 'photo' },
      { s: 'Ein älteres Kind nimmt dir jeden Tag dein Pausenbrot weg.', right: '„Nein“ sagen, weggehen und es einem Erwachsenen erzählen.', wrong: ['Ihm dein Pausenbrot geben, damit es dich in Ruhe lässt.', 'Dein Pausenbrot verstecken und niemandem davon erzählen.'], g: 'snack' },
      { s: 'In einem Gruppenchat machen sich Kinder über ein Mädchen aus deiner Klasse lustig.', right: 'Nicht mitmachen, Bescheid sagen und nett zu ihr sein.', wrong: ['Ein lachendes Gesicht schicken, damit sie dich mögen.', 'Den Chat verlassen, weil es dich ja nicht betrifft.'], g: 'group' }] },
    choose2: { lead: 'Mobbing heißt: absichtlich gemein, immer wieder. Ist das Mobbing? Kreise ein.', items: [
      { s: 'Jeden Tag verstecken dieselben Kinder absichtlich Mias Ranzen.', right: 'Mobbing', wrong: ['kein Mobbing'], g: 'b1' },
      { s: 'Ein Mitschüler schickt Ana jeden Abend in einem Spiel gemeine Nachrichten.', right: 'Mobbing', wrong: ['kein Mobbing'], g: 'b2' },
      { s: 'Ein älteres Kind nimmt Ben immer wieder sein Pausenbrot weg.', right: 'Mobbing', wrong: ['kein Mobbing'], g: 'b3' },
      { s: 'Leo rempelt Sam im Flur aus Versehen an und sagt Entschuldigung.', right: 'kein Mobbing', wrong: ['Mobbing'], g: 'n1' },
      { s: 'Zwei Freunde streiten einmal über ein Spiel und vertragen sich dann wieder.', right: 'kein Mobbing', wrong: ['Mobbing'], g: 'n2' },
      { s: 'Eine Freundin vergisst einmal, dir einen Platz freizuhalten, und sagt Entschuldigung.', right: 'kein Mobbing', wrong: ['Mobbing'], g: 'n3' }] },
    frame: { frames: [
      { title: 'Mein Plan gegen Mobbing', fields: [
        { label: 'Im Internet: Jemand schickt mir oder einem Freund gemeine Nachrichten. Ich …', rows: 2 },
        { label: 'In der Schule: Jemand mobbt mich oder einen Freund. Ich …', rows: 2 },
        'Ein Erwachsener, dem ich es erzählen kann:'],
        accept: 'im Internet: nicht antworten, die Nachrichten speichern, den Absender blockieren und es einem Erwachsenen erzählen; in der Schule: ruhig „Stopp!“ sagen, weggehen, sich zu einem Freund stellen und es einem Erwachsenen erzählen; ein echter Erwachsener (Eltern, Lehrerin, Schulsozialarbeiterin)' }] },
  },

  /* G3-967 Menschen, Waren und Ideen unterwegs. Changed: Texas → Germany (Hamburger Hafen, der Rhein, das Alte Land; the
   * families who came from Italy and Turkey to work and brought their food and language). */
  'G3-967': {
    lines: LN('G3-967'),
    teach: 'Fragen Sie: Was hat eure Familie oder euer Ort von weit her bekommen: ein Essen, ein Lied, ein Spiel, eine Sprache? Wie ist es hierhergekommen? Lesen Sie den Kasten vor. Niveau 1: Das Kind sortiert, was unterwegs ist: Menschen, Waren oder Ideen. Niveau 2: Das Kind entscheidet, ob die Landschaft oder die Menschen eines Ortes es leichter oder schwerer machen. Niveau 3: Das Kind erklärt, warum manches unterwegs ist, und schreibt, wie eine Ware und eine Idee in unseren Ort gekommen sind.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:7'], 3: ['choose2:3', 'frame'] },
    learn: { title: 'Menschen, Waren und Ideen unterwegs', lines: ['Flüsse, Küsten und flaches Land machen Reisen leicht, Berge machen es schwer.', 'Menschen ziehen um, um Arbeit, ihre Familie oder ein gutes Zuhause zu finden.', 'Wer umzieht, bringt seine Sprache, sein Essen, seine Musik und Feste mit.'] },
    sort: { lead: 'Was ist unterwegs: Menschen, Waren oder Ideen? Kreise ein.', cols: ['Menschen', 'Waren', 'Ideen'], cards: [
      ['Eine Familie zieht aus Polen nach Berlin, weil es dort neue Arbeit gibt.', 0],
      ['Junge Leute ziehen nach Leipzig, um an der Universität zu studieren.', 0],
      ['Im Sommer fahren viele Familien an die Ostsee in den Urlaub.', 0],
      ['Schiffe im Hamburger Hafen bringen Autos in andere Länder.', 1],
      ['Lastwagen bringen Äpfel aus dem Alten Land in die Supermärkte.', 1],
      ['Schiffe bringen auf dem Rhein Kohle und Getreide flussaufwärts.', 1],
      ['Familien aus Italien brachten ihre Rezepte für Pizza und Eis nach Deutschland.', 2],
      ['Familien aus der Türkei brachten ihre Lieder und Feste mit.', 2],
      ['Eine Klasse in München spricht per Videoanruf mit einer Klasse in Japan und lernt ein neues Spiel.', 2]] },
    choose: { lead: 'Wird der Weg für Menschen, Waren oder Ideen leichter oder schwerer? Kreise ein.', items: [
      { s: 'Der Rhein ist breit und tief, darum können große Schiffe dort fahren.', right: 'leichter', wrong: ['schwerer'], g: 'plain' },
      { s: 'Über eine Brücke an der Oder fahren Lastwagen von Polen nach Deutschland.', right: 'leichter', wrong: ['schwerer'], g: 'bridge' },
      { s: 'Hamburg hat einen Hafen nahe am Meer. Schiffe bringen Waren in alle Welt.', right: 'leichter', wrong: ['schwerer'], g: 'port' },
      { s: 'Im Viertel sprechen viele Türkisch. Neue Familien aus der Türkei fühlen sich wohl.', right: 'leichter', wrong: ['schwerer'], g: 'spanish' },
      { s: 'Verwandte in der Stadt helfen Neuen, eine Wohnung zu finden.', right: 'leichter', wrong: ['schwerer'], g: 'family' },
      { s: 'Hohe, steile Berge machen es den Arbeitern schwer, eine Straße zu bauen.', right: 'schwerer', wrong: ['leichter'], g: 'mountain' },
      { s: 'Ein großer See ohne Brücke liegt zwischen zwei Orten.', right: 'schwerer', wrong: ['leichter'], g: 'desert' },
      { s: 'Ein Fluss tritt im Frühling über die Ufer und überschwemmt die einzige Straße.', right: 'schwerer', wrong: ['leichter'], g: 'flood' },
      { s: 'Neue, die die Sprache noch nicht sprechen, finden nur langsam Arbeit.', right: 'schwerer', wrong: ['leichter'], g: 'language' }] },
    choose2: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Warum schickt Hamburg Waren in die ganze Welt?', right: 'Es hat einen großen Hafen an der Elbe, nicht weit vom Meer.', wrong: ['Es liegt weit weg vom Meer, ganz im Süden von Deutschland.', 'Es hat keinen Fluss, aber sehr viele Berge rundherum.'], g: 'houston' },
      { s: 'Warum kamen vor vielen Jahren viele Familien aus Italien und der Türkei nach Deutschland?', right: 'In Deutschland wurden viele Arbeiter für die Fabriken gesucht.', wrong: ['Sie wollten in Deutschland Ski fahren und Urlaub machen.', 'In Deutschland gab es damals mehr Sonne als in Italien.'], g: 'czech' },
      { s: 'Warum fahren so viele Schiffe auf dem Rhein?', right: 'Der Rhein ist breit und tief und fließt durch große Städte.', wrong: ['Der Rhein ist so schmal, dass nur Kanus hindurchpassen.', 'Auf dem Rhein liegt fast das ganze Jahr über dickes Eis.'], g: 'rain' },
      { s: 'Warum fahren Lastwagen aus dem Alten Land in die Städte?', right: 'Sie bringen Obst in die Supermärkte.', wrong: ['Sie bringen Schnee aus den Bergen hinunter.', 'Sie bringen Kohle aus dem Bergwerk.'], g: 'trucks' },
      { s: 'Warum gibt es in Deutschland so viele Pizzerien und Eisdielen?', right: 'Familien aus Italien brachten ihre Rezepte mit.', wrong: ['Schiffe aus Japan brachten sie an die Nordsee.', 'Bauern aus dem Alten Land haben sie erfunden.'], g: 'tamales' }] },
    frame: { frames: [
      { title: 'Wie Dinge in unseren Ort gekommen sind', fields: [
        { label: 'Eine Ware, die in unseren Ort kommt, und wie sie hierherkommt:', rows: 2 },
        { label: 'Eine Idee (ein Essen, ein Lied, ein Fest, eine Sprache oder ein Spiel), die in unseren Ort gekommen ist, und wer sie mitgebracht hat:', rows: 2 }],
        accept: 'eine echte Ware und ihr Weg (mit dem Lastwagen auf der Autobahn, mit dem Zug, mit dem Schiff über einen Hafen) und was den Weg leicht macht (flaches Land, eine Straße, ein Fluss, eine Küste); eine echte Idee und die Menschen, die sie beim Umzug mitgebracht haben (ein Essen, Musik, ein Fest, eine Sprache)' }] },
  },
};

module.exports = { TX1, TX2, TX3, TX5, TX7B, LN };
