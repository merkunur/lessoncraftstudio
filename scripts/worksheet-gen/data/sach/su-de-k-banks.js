/**
 * Batch DE-SU-A (German Vorschule Sachthemen, G5c, 2026-12-16): the German bank entries of the bank-driven English types
 * (the curr-en batches) made German for the Vorschule Sachthemen year, and of their German-only twins. Each entry has the
 * SHAPE of the English entry (data/curr-en/<batch>.js), so the factory builds the German page from it unchanged
 * (types/_shared/su-de-k-german.js puts it in the factory's bank for one German build). Pictures are the English entry's
 * library pictures unless a note says why one was changed (a US school nurse, a US school bus, a US penny …).
 * German as a Kita team writes it: du-form, short sentences; the adult reads every word aloud. `lines` names the German
 * Bildungspläne lines of the lesson (the Länder codes of the unit list frontend/content/units/lists/de-sachunterricht-vorschule.json).
 */
'use strict';
const L = (codes) => `Gemeinsamer Rahmen der Länder (GR), Bildungsgrundsätze NRW (BG), Sächsischer Bildungsplan (SBP): ${codes.split(' ').join(', ')}.`;

/* ================================================================ tx1 (data/curr-en/tx1.js) */
const TX1 = {
  /* K-800 Zecken, Mücken und Läuse. Changed: the school nurse (no nurse in a German Kita) -> the Erzieherin
   * (classroom/teacher); the tick is the German concern (FSME, Borreliose), so the box names it first. */
  'K-800': {
    lines: L('BG.3.4.1 SBP.2.1.3.3'),
    teach: 'Mücken und Zecken können stechen. Ein Stich juckt, und manche Stiche können krank machen. Läuse sind winzige Tiere, die in den Haaren leben. Was hilft: einem Erwachsenen Bescheid sagen, nicht kratzen, einen Stich mit Wasser und Seife waschen. Eine Zecke entfernt immer ein Erwachsener (mit einer Zeckenzange oder Zeckenkarte); Läuse behandeln die Eltern mit einem Mittel aus der Apotheke und einem Läusekamm. Vorbeugen: Kamm, Bürste und Mütze nicht teilen; nach dem Spielen im Wald oder auf der Wiese nach Zecken schauen.',
    note: 'Nach einem Mückenstich: Zuerst wäscht ein Erwachsener den Stich mit Wasser und Seife, damit er sauber ist; erst danach kommt ein kühles Tuch darauf. Deshalb ist auf dem Blatt nur diese Reihenfolge richtig.',
    learn: { title: 'Mücken, Zecken und Läuse', lines: ['Mücken und Zecken können stechen. Ein Stich juckt, manche machen krank. Sag es einem Erwachsenen und kratze nicht.', 'Läuse sind winzige Tiere, die in den Haaren leben. Teile keinen Kamm, keine Bürste und keine Mütze.'], pic: 'insects and bugs/mosquito' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Welches Tier kann dich stechen, und dann juckt die Haut?', 'insects and bugs/mosquito', 'insects and bugs/butterfly', 'insects and bugs/snail'],
      ['Was benutzt du nur für deine eigenen Haare?', 'around the house/comb', 'classroom/crayon', 'toys/ball'],
      ['Was setzt du nur auf deinen eigenen Kopf?', 'clothing/beanie', 'classroom/book', 'toys/blocks'],
      ['Was teilst du NICHT mit einem anderen Kind?', 'clothing/beanie', 'classroom/crayon', 'toys/blocks'],
      ['Wer hilft dir in der Kita, wenn dich eine Mücke gestochen hat?', 'classroom/teacher', 'toys/teddy_bear', 'animals/dog'],
      ['Was kann einen aufgekratzten Stich abdecken?', 'art:plaster', 'classroom/crayon', 'toys/ball'],
    ] },
    sort: { cols: ['eine gute Idee', 'keine gute Idee'], cards: [
      ['Sag einem Erwachsenen, dass dich etwas gestochen hat.', 0], ['Wasch den Stich mit Wasser und Seife.', 0], ['Trag deine eigene Mütze.', 0, 'clothing/beanie'], ['Lass einen Erwachsenen die Zecke entfernen.', 0],
      ['Sag Bescheid, wenn dein Kopf sehr juckt.', 0], ['Benutz deinen eigenen Kamm.', 0, 'around the house/comb'],
      ['Kratz den Stich auf, bis er blutet.', 1], ['Nimm den Kamm von einem anderen Kind.', 1], ['Zieh eine Zecke selbst heraus.', 1], ['Tausch deine Mütze mit einem anderen Kind.', 1, 'clothing/beanie'],
      ['Versteck einen Stich vor deinen Eltern.', 1], ['Schlag nach einer Biene, damit sie wegfliegt.', 1],
    ] },
    order: { lists: [
      { head: 'Eine Mücke hat dich gestochen.', steps: ['Sag es einem Erwachsenen.', 'Der Erwachsene wäscht den Stich mit Wasser und Seife.', 'Der Erwachsene legt ein kühles Tuch darauf.'] },
      { head: 'Dein Kopf juckt sehr.', steps: ['Sag es einem Erwachsenen.', 'Der Erwachsene schaut in deinen Haaren nach.', 'Der Erwachsene wäscht deine Haare mit einem Läusemittel.'] },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* K-801 Wasser trinken und satt werden. Unchanged pictures (soda = Cola, lemonade = Limonade). */
  'K-801': {
    lines: L('GR.3.2.6.6 BG.3.6.4'),
    teach: 'Unser Körper besteht zum größten Teil aus Wasser. Beim Spielen, Schwitzen und Atmen verlieren wir Wasser, deshalb trinken wir jeden Tag, am besten Wasser. Eine Portion ist so viel, wie man auf einmal isst. Ein Kind braucht eine Kinderportion: nicht zu viel und nicht zu wenig. Satt sein spüren: aufhören, wenn der Bauch voll ist.',
    learn: { title: 'Wasser trinken und satt werden', lines: ['Dein Körper besteht zum größten Teil aus Wasser. Trink jeden Tag Wasser, vor allem wenn dir heiß ist oder du viel tobst.', 'Eine Portion ist so viel, wie du auf einmal isst. Nimm eine passende Portion: nicht zu viel und nicht zu wenig.'], pic: 'At the Supermarket/water' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Dein Körper besteht zum größten Teil daraus. Was ist das?', 'At the Supermarket/water', 'At the Supermarket/soda', 'desserts and sweets/milkshake'],
      ['Du hast nach dem Fangenspielen Durst. Was trinkst du am besten?', 'At the Supermarket/water', 'At the Supermarket/soda', 'summer/lemonade'],
      ['Wann braucht dein Körper mehr Wasser?', 'activities/running', 'activities/reading', 'around the house/bed'],
      ['Welche Portion Kekse passt für eine Pause?', 'art:cookie-one', 'art:cookie-pile'],
      ['Welche Portion Kuchen passt beim Geburtstag?', 'art:cake-slice', 'art:cake-whole'],
      ['Welche Portion Süßigkeiten passt als Nascherei?', 'art:candy-one', 'art:candy-pile'],
    ], size: 84 },
    sort: { cols: ['gut für meinen Körper', 'nicht gut für meinen Körper'], cards: [
      ['Trink Wasser zum Mittagessen.', 0, 'At the Supermarket/water'], ['Füll deine Trinkflasche, bevor du spielst.', 0], ['Trink Wasser, wenn dir heiß ist.', 0],
      ['Hör auf zu essen, wenn du satt bist.', 0], ['Nimm eine Kinderportion Nudeln.', 0], ['Iss einen Apfel als Zwischenmahlzeit.', 0, 'fruits/apple'],
      ['Trink den ganzen Tag kein Wasser.', 1], ['Trink Cola statt Wasser.', 1, 'At the Supermarket/soda'], ['Iss, bis dir der Bauch wehtut.', 1],
      ['Iss einen ganzen Kuchen allein.', 1, 'art:cake-whole'], ['Füll deinen Teller so voll, dass das Essen herunterfällt.', 1],
    ] },
    draw: { frames: [{ prompt: 'Male dich, wie du nach dem Spielen Wasser trinkst.', accept: 'jedes Bild, auf dem das Kind Wasser trinkt' }, { prompt: 'Male einen Teller mit einer passenden Portion für dich.', accept: 'jedes Bild einer Kinderportion auf einem Teller (nicht zu viel, nicht zu wenig)' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* K-802 Allergien: Wir passen aufeinander auf. Changed: «Sam is allergic to wheat» stays (Weizen); the helper is the
   * Erzieherin (classroom/teacher). */
  'K-802': {
    lines: L('BG.3.4.1 BG.6.4.2'),
    teach: 'Manche Kinder haben eine Lebensmittelallergie: Ein Essen wie Erdnüsse, Eier oder Milch kann sie sehr krank machen, schon ein kleines bisschen. Deshalb teilen und tauschen wir kein Essen, waschen nach dem Essen die Hände, und ein Erwachsener schaut, was sicher ist. Wir achten Kinder mit Allergie: Wir sitzen und spielen mit ihnen und lachen nie über ihr Essen.',
    learn: { title: 'Allergien', lines: ['Manche Kinder haben eine Allergie. Ein Essen wie Erdnüsse, Eier oder Milch kann sie sehr krank machen.', 'Teile und tausche kein Essen. Wasch dir nach dem Essen die Hände. Sei freundlich und spiel mit einem Kind, das eine Allergie hat.'], pic: 'art:peanuts' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Ben hat eine Allergie gegen Eier. Was darf Ben NICHT essen?', 'At the Supermarket/egg', 'fruits/apple', 'vegetables/carrot'],
      ['Mia hat eine Allergie gegen Erdnüsse. Was darf Mia NICHT essen?', 'art:peanuts', 'fruits/banana', 'vegetables/broccoli'],
      ['Leo hat eine Allergie gegen Milch. Was darf Leo NICHT essen?', 'At the Supermarket/cheese', 'fruits/apple', 'vegetables/carrot'],
      ['Lina hat eine Allergie gegen Fisch. Was darf Lina NICHT essen?', 'At the Supermarket/fish', 'fruits/orange', 'vegetables/potato'],
      ['Paul hat eine Allergie gegen Weizen. Was darf Paul NICHT essen?', 'At the Supermarket/bread', 'fruits/pear', 'vegetables/broccoli'],
      ['Wer kann nachschauen, ob ein Essen für ein Kind mit Allergie sicher ist?', 'classroom/teacher', 'toys/teddy_bear', 'animals/dog'],
    ] },
    sort: { cols: ['eine gute Wahl', 'keine gute Wahl'], cards: [
      ['Frag einen Erwachsenen, bevor du Essen teilst.', 0], ['Wasch dir nach dem Mittagessen die Hände.', 0], ['Setz dich zu einem Kind, das eine Allergie hat.', 0], ['Lass dein Frühstück auf deinem eigenen Teller.', 0],
      ['Sag einem Erwachsenen Bescheid, wenn einem Kind nach dem Essen schlecht ist.', 0], ['Frag ein Kind nach dem Essen, ob es mit dir spielt.', 0],
      ['Gib deinen Keks einem Kind mit Ei-Allergie.', 1], ['Tausch dein Frühstück mit einem anderen Kind.', 1], ['Lach über das Essen, das ein Kind nicht essen darf.', 1],
      ['Sag: „Dein Essen ist komisch.“', 1], ['Teil deine Erdnüsse mit allen.', 1, 'art:peanuts'],
    ] },
    draw: { frames: [{ prompt: 'Male, wie du einem Kind mit Allergie ein guter Freund bist.', accept: 'jedes Bild von etwas Freundlichem oder Sicherem mit einem Kind, das eine Allergie hat' }, { prompt: 'Male dich, wie du nach dem Essen die Hände wäschst.', accept: 'jedes Bild, auf dem das Kind die Hände wäscht' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* K-803 Gurt, Kindersitz und Helm. German law: a child rides in a Kindersitz until 12 years or 150 cm (StVO §21). */
  'K-803': {
    lines: L('GR.3.2.0.3 SBP.2.1.3.3'),
    teach: 'Schutzausrüstung schützt den Körper. Ein Helm schützt den Kopf auf dem Fahrrad, dem Roller oder dem Skateboard; er sitzt gerade auf dem Kopf, und der Riemen ist zu. Im Auto sitzt ein Kind in einem Kindersitz, bis es 12 Jahre alt oder 1,50 m groß ist; der Gurt läuft über Schulter und Becken. Bei jeder Fahrt anschnallen. Im Boot hält eine Schwimmweste das Kind über Wasser.',
    learn: { title: 'Gut geschützt', lines: ['Ein Helm schützt deinen Kopf auf dem Fahrrad, dem Roller oder dem Skateboard.', 'Im Auto sitzt du in deinem Kindersitz und schnallst dich bei jeder Fahrt an.'], pic: 'art:helmet' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      { q: 'Wofür setzt du einen Helm auf?', right: 'vehicles/bicycle', wrong: ['vehicles/car', 'vehicles/boat'], g: 'helmet' },
      { q: 'Was schützt deinen Kopf beim Fahrradfahren?', right: 'art:helmet', wrong: ['accessories/cap', 'clothing/scarf'], g: 'helmet' },
      { q: 'Welchen Teil deines Körpers schützt ein Helm?', right: 'body parts/head', wrong: ['body parts/foot', 'body parts/hand'], g: 'helmet' },
      { q: 'Wo schnallst du dich mit dem Gurt an?', right: 'vehicles/car', wrong: ['vehicles/bicycle', 'vehicles/skateboard'], g: 'belt' },
      { q: 'Was machst du bei jeder Autofahrt zu?', right: 'art:seatbelt', wrong: ['toys/ball', 'classroom/book'], g: 'belt' },
      { q: 'Worauf sitzt du im Auto?', right: 'art:booster', wrong: ['around the house/armchair', 'toys/swing'], g: 'seat' },
      { q: 'Was ziehst du im Boot an?', right: 'summer/life_jacket', wrong: ['accessories/cap', 'clothing/scarf'], g: 'boat' },
    ] },
    sort: { cols: ['sicher', 'nicht sicher'], cards: [
      ['Schnall dich an, auch für eine kurze Fahrt.', 0, 'art:seatbelt'], ['Setz dich im Auto in deinen Kindersitz.', 0, 'art:booster'], ['Setz beim Rollerfahren einen Helm auf.', 0, 'vehicles/scooter'],
      ['Mach den Riemen vom Helm zu.', 0, 'art:helmet'], ['Setz einen Helm auf, wenn du Fahrrad fährst.', 0, 'vehicles/bicycle'], ['Zieh im Boot eine Schwimmweste an.', 0, 'summer/life_jacket'],
      ['Fahr Fahrrad ohne Helm.', 1], ['Mach den Gurt auf, während das Auto fährt.', 1], ['Leg dir den Gurt hinter den Rücken.', 1],
      ['Lass den Riemen vom Helm offen.', 1], ['Setz dich im Auto auf den Schoß von einem anderen Kind.', 1], ['Fahr Skateboard ohne Helm.', 1, 'vehicles/skateboard'],
    ] },
    order: { lists: [
      { head: 'So machst du dich fertig zum Fahrradfahren.', steps: ['Setz deinen Helm auf.', 'Mach den Riemen zu.', 'Steig auf dein Fahrrad.'] },
      { head: 'So machst du dich fertig zum Autofahren.', steps: ['Setz dich in deinen Kindersitz.', 'Schnall dich an.', 'Das Auto fährt los.'] },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* K-804 Wo kann ich sicher spielen? Unchanged pictures; «the swings at school» -> die Schaukel in der Kita. */
  'K-804': {
    lines: L('BG.3.4.1 GR.3.2.0.3'),
    teach: 'An einem sicheren Spielort ist ein Erwachsener in der Nähe, und nichts kann das Kind schlimm verletzen: keine Autos, kein Feuer und kein heißer Herd, kein tiefes Wasser ohne Erwachsene, keine Bahngleise. Spielplatz, Park, ein eingezäunter Garten und der Gruppenraum können sichere Orte sein. Bevor das Kind an einem neuen Ort spielt, fragt es einen Erwachsenen.',
    learn: { title: 'Sicher spielen', lines: ['An einem sicheren Spielort ist ein Erwachsener in der Nähe, und es gibt keine Autos, kein Feuer und kein tiefes Wasser.', 'Spielplatz, Park und Gruppenraum können sichere Orte sein. Frag einen Erwachsenen, bevor du woanders spielst.'], pic: 'activities/playground' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Wo kannst du sicher spielen?', 'activities/playground', 'around the house/stove', 'vehicles/train'],
      ['Wo ist Spielen sicher?', 'toys/sandbox', 'camping/campfire', 'vehicles/car'],
      ['Was ist sicher zum Spielen?', 'toys/slide', 'around the house/stove', 'camping/lake'],
      ['Wo kannst du sicher spielen, wenn ein Erwachsener in der Nähe ist?', 'toys/swing', 'vehicles/train', 'camping/campfire'],
      ['Womit kannst du im Gruppenraum sicher spielen?', 'toys/blocks', 'around the house/stove', 'hospital/medicine'],
    ] },
    sort: { cols: ['ein sicherer Spielort', 'kein sicherer Spielort'], cards: [
      ['auf dem Spielplatz, mit einem Erwachsenen', 0, 'activities/playground'], ['im Sandkasten im Park, wenn ein Erwachsener dabei ist', 0, 'toys/sandbox'], ['auf der Schaukel in der Kita', 0, 'toys/swing'],
      ['auf der Rutsche im Park', 0, 'toys/slide'], ['in der Bauecke im Gruppenraum', 0, 'toys/blocks'], ['im Garten mit Zaun, mit einem Erwachsenen', 0],
      ['am heißen Herd', 1, 'around the house/stove'], ['am Lagerfeuer', 1, 'camping/campfire'], ['neben den Autos auf der Straße', 1, 'vehicles/car'],
      ['auf den Bahngleisen', 1, 'vehicles/train'], ['an einem tiefen See ohne Erwachsene', 1, 'camping/lake'], ['im Schwimmbecken ohne Erwachsene', 1, 'summer/pool'],
    ] },
    draw: { frames: [{ prompt: 'Male einen sicheren Ort, an dem du gern spielst.', accept: 'jedes Bild von einem sicheren Spielort (Spielplatz, Park, Garten, Gruppenraum …)' }, { prompt: 'Male dich beim Spielen an einem sicheren Ort, mit einem Erwachsenen in der Nähe.', accept: 'jedes Bild, auf dem das Kind an einem sicheren Ort spielt und ein Erwachsener in der Nähe ist' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* K-806 Finger weg: Das schadet dem Körper. Changed: the school nurse item and card are left out (no nurse in a German
   * Kita; the parent card stays); the US school bus (occupations/bus_driver_2) as a wrong picture -> the cashier. */
  'K-806': {
    sensitive: true,
    lines: L('BG.3.4.1 GR.3.2.6.2 SBP.2.1.3.3'),
    teach: 'Manches schadet dem Körper: Rauch von Zigaretten und E-Zigaretten schadet Lunge und Herz; Alkohol ist ein Getränk für manche Erwachsene und kann ein Kind sehr krank machen; Medizin ist nur sicher, wenn ein vertrauter Erwachsener sie gibt. Findet das Kind Tabletten, eine E-Zigarette oder ein Getränk, das es nicht kennt: stehen bleiben, nicht anfassen und nicht probieren, weggehen und einem vertrauten Erwachsenen Bescheid sagen.',
    note: 'Medizin gibt der Arzt oder die Ärztin; auch die Eltern oder, nach Absprache mit den Eltern, die Erzieherin. Ruhig und sachlich sprechen; auf dem Blatt ist keine Zigarette, keine Droge und kein Alkohol abgebildet. Erzählt ein Kind von jemandem in der Familie, der raucht oder trinkt: sagen, dass Erwachsene selbst entscheiden und dass es hier darum geht, den Körper eines Kindes zu schützen. Beschreibt ein Kind eine Gefahr für sich, nach dem Schutzkonzept der Kita handeln.',
    learn: { title: 'Das schadet dem Körper', lines: ['Rauch von Zigaretten und E-Zigaretten schadet deiner Lunge und deinem Herzen. Alkohol kann ein Kind sehr krank machen.', 'Nimm Medizin nur von einem vertrauten Erwachsenen. Wenn du Tabletten oder eine E-Zigarette findest, fass sie nicht an. Geh weg und sag es einem Erwachsenen.'], pic: 'art:lungs' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Wer darf dir Medizin geben, wenn du krank bist?', 'occupations/doctor', 'occupations/cashier', 'occupations/chef'],
      ['Was trinkst du am besten jeden Tag?', 'At the Supermarket/water', 'art:soda-can', 'desserts and sweets/milkshake'],
      ['Welchem Teil deines Körpers schadet Rauch?', 'art:lungs', 'body parts/foot', 'body parts/hair'],
    ] },
    sort: { cols: ['sicher', 'nicht sicher'], cards: [
      ['Trink Wasser aus deinem eigenen Becher.', 0], ['Nimm Medizin, die dir deine Eltern geben.', 0], ['Geh weg vom Zigarettenrauch.', 0],
      ['Sag einem Erwachsenen, wenn du Tabletten findest.', 0], ['Geh weg von einer E-Zigarette, die du findest.', 0],
      ['Probier ein Getränk, das du nicht kennst.', 1], ['Iss Tabletten, die wie Bonbons aussehen.', 1], ['Heb eine E-Zigarette vom Boden auf.', 1],
      ['Bleib im Zigarettenrauch stehen.', 1], ['Nimm die Medizin von einem anderen Kind.', 1], ['Trink vom Bier eines Erwachsenen.', 1],
    ] },
    order: { lists: [
      { head: 'Du findest Tabletten auf dem Boden.', steps: ['Bleib stehen. Fass sie nicht an.', 'Geh weg.', 'Sag es einem Erwachsenen.'] },
      { head: 'Du findest eine E-Zigarette im Park.', steps: ['Bleib stehen. Fass sie nicht an.', 'Geh weg.', 'Sag es einem Erwachsenen.'] },
    ] },
    plan: { 1: ['learn', 'pick:2', 'sort:2'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* K-807 Einen neuen Freund finden. Unchanged pictures. */
  'K-807': {
    lines: L('BG.4.2.1 SBP.2.2.3.1'),
    teach: 'So findet ein Kind einen neuen Freund: hingehen, lächeln und Hallo sagen, den eigenen Namen sagen und nach dem Namen fragen, dann fragen, ob das Kind mitspielt. Freundliches (teilen, fragen, lächeln) hilft; Unfreundliches (wegnehmen, sich wegdrehen, jemanden auslachen) nicht. Die Schritte nach dem Blatt zu zweit nachspielen.',
    learn: { title: 'Einen neuen Freund finden', lines: ['Lächle und sag Hallo. Sag deinen Namen und frag: „Wie heißt du?“', 'Dann frag: „Spielst du mit mir?“'], pic: 'emotions/happy' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Welches Gesicht sagt: „Hallo! Ich bin freundlich“?', 'emotions/happy', 'emotions/angry', 'emotions/sad'],
      ['Ein neues Mädchen sitzt beim Mittagessen allein. Welches Gesicht zeigt, wie es sich vielleicht fühlt?', 'emotions/sad', 'emotions/excited', 'emotions/angry'],
      ['Dein neuer Freund sagt: „Ja, wir spielen zusammen!“ Welches Gesicht zeigt, wie du dich fühlst?', 'emotions/happy', 'emotions/angry', 'emotions/sad'],
    ] },
    sort: { cols: ['freundlich', 'nicht freundlich'], cards: [
      ['Lächle und sag Hallo.', 0], ['Frag: „Wie heißt du?“', 0], ['Teil die Stifte.', 0], ['Frag: „Spielst du mit?“', 0], ['Sag dem neuen Kind deinen Namen.', 0], ['Zeig dem neuen Kind, wo die Bauklötze sind.', 0],
      ['Dreh dich weg.', 1], ['Sag: „Geh weg.“', 1], ['Nimm dem Kind das Spielzeug weg.', 1], ['Lach über das Bild von dem Kind.', 1], ['Geh weg, wenn das Kind Hallo sagt.', 1],
    ] },
    order: { lists: [
      { head: 'Wie findest du einen neuen Freund?', steps: ['Geh hin und lächle.', 'Sag Hallo und sag deinen Namen.', 'Frag: „Spielst du mit?“'] },
      { head: 'Wie findest du einen neuen Freund?', steps: ['Sag Hallo und sag deinen Namen.', 'Frag, was das Kind gern spielt.', 'Spielt zusammen.'] },
    ] },
    draw: { frames: [{ prompt: 'Male, wie du einem neuen Kind Hallo sagst.', accept: 'jedes Bild davon, wie das Kind ein neues Kind trifft' }, { prompt: 'Male dich und deinen neuen Freund oder deine neue Freundin beim Spielen.', accept: 'jedes Bild vom Spielen mit einem neuen Freund' }] },
    plan: { 1: ['learn', 'pick:1', 'sort:3'], 2: ['learn', 'order', 'sort:3'], 3: ['order', 'sort:3', 'draw'] },
  },

  /* K-808 Stopp sagen, helfen, Bescheid sagen. */
  'K-808': {
    sensitive: true,
    lines: L('BG.4.3.1 BG.6.4.2 SBP.2.2.3.1'),
    teach: 'Mobbing ist, wenn jemand immer wieder und mit Absicht gemein zu einem anderen Kind ist: hauen, schubsen, gemeine Wörter oder ausschließen. Wer zusieht, kann helfen: nicht mitmachen, zu dem Kind halten und einem vertrauten Erwachsenen Bescheid sagen. Ärgert jemand das Kind immer wieder: laut „Stopp!“ sagen, weggehen und es den Eltern, einer Erzieherin, einem Erzieher oder einem anderen vertrauten Erwachsenen erzählen. Bescheid sagen ist richtig und kein Petzen.',
    note: 'Nur die Namen auf den Karten benutzen; nie ein Kind bitten, ein Kind aus der Gruppe zu nennen. Erzählt ein Kind von Mobbing: ihm danken und nach dem Schutzkonzept der Kita handeln.',
    learn: { title: 'Immer wieder gemein sein ist nie in Ordnung', lines: ['Mobbing heißt: Jemand ist immer wieder mit Absicht gemein zu einem Kind, mit Hauen, gemeinen Wörtern oder Ausschließen.', 'Wenn du es siehst: Mach nicht mit, halte zu dem Kind und sag es einem Erwachsenen. Wenn es dir passiert: Sag „Stopp!“, geh weg und erzähl es einem vertrauten Erwachsenen.'] },
    sort: { cols: ['hilft', 'tut weh'], cards: [
      ['Erzähl einer Erzieherin von dem Mobbing.', 0], ['Sag: „Komm, spiel mit uns!“', 0], ['Bleib bei dem Kind, dem wehgetan wurde.', 0], ['Sag laut und deutlich „Stopp!“.', 0], ['Setz dich zu einem Kind, das allein ist.', 0], ['Sag: „Dein Bild gefällt mir.“', 0],
      ['Jeden Tag nimmt Max Lina ihr Frühstück weg.', 1], ['Lach, wenn Kinder Zoe beschimpfen.', 1], ['Leo schubst Emil draußen immer wieder.', 1], ['Sag jeden Tag zu Ella: „Du darfst nicht mitspielen.“', 1], ['Mach bei den gemeinen Wörtern mit.', 1], ['Klatsch, wenn ein Kind geschubst wird.', 1],
    ] },
    order: { lists: [
      { head: 'Was machst du, wenn dich jemand immer wieder ärgert?', steps: ['Sag laut und deutlich: „Stopp!“', 'Geh weg.', 'Sag es einem vertrauten Erwachsenen.'] },
      { head: 'Ein Kind sagt immer wieder gemeine Wörter zu dir.', steps: ['Sag: „Stopp! Das mag ich nicht.“', 'Geh weg.', 'Sag es einem vertrauten Erwachsenen.'] },
    ] },
    draw: { frames: [{ prompt: 'Male einen vertrauten Erwachsenen, dem du es sagen kannst.', accept: 'jedes Bild von einem vertrauten Erwachsenen' }, { prompt: 'Male, wie du einem Kind hilfst, das ausgeschlossen wird.', accept: 'jedes Bild von etwas Freundlichem für ein ausgeschlossenes Kind' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'order', 'sort:3'], 3: ['order', 'sort:3', 'draw'] },
  },

  /* K-983 Meine Adresse kenne ich: the German-only twin of K-805 (a US address: house number, street, town, STATE; 911).
   * A German address is said: Straße, Hausnummer, Ort (the Postleitzahl is not asked of a Vorschulkind); the emergency
   * number is 112; «lost at the fair» -> auf dem Jahrmarkt. */
  'K-983': {
    lines: L('GR.3.2.0.1 SBP.2.1.3.3'),
    teach: 'Die Adresse sagt, wo das Kind zu Hause ist: die Straße, die Hausnummer und der Ort. So lange üben, bis das Kind sie auswendig sagen kann. Hat es sich verlaufen, sagt es seine Adresse einem Menschen, der dort arbeitet und helfen kann (einer Polizistin, einer Verkäuferin an der Kasse), oder einem Erwachsenen, den es kennt, und im Notfall am Telefon unter 112; nie einem Fremden, der es anspricht, und nie in einem Spiel im Internet. Die Karte mit nach Hause geben, damit die Eltern beim Ausfüllen helfen.',
    note: 'Hat ein Kind keine feste Adresse, stattdessen den Namen und die Telefonnummer der Eltern üben; das Kind nie vor der Gruppe darauf ansprechen.',
    learn: { title: 'Meine Adresse', lines: ['Deine Adresse sagt, wo du wohnst: die Straße, die Hausnummer und der Ort.', 'Lern sie auswendig. Wenn du dich verlaufen hast, sag sie einem Menschen, der dort arbeitet und helfen kann, wie einer Polizistin oder einer Verkäuferin an der Kasse, oder einem Erwachsenen, den du kennst.'], pic: 'miscellaneous/house' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', items: [
      ['Deine Adresse sagt, wo du wohnst. Welches Bild zeigt ein Zuhause?', 'miscellaneous/house', 'animals/dog', 'toys/ball'],
      ['Du hast dich auf dem Jahrmarkt verlaufen. Wem kannst du deine Adresse sagen?', 'occupations/police_officer', 'toys/teddy_bear', 'animals/dog'],
      ['Du hast dich im Supermarkt verlaufen. Wem kannst du deine Adresse sagen?', 'occupations/cashier', 'toys/teddy_bear', 'animals/dog'],
      ['Wem kannst du im Notfall deine Adresse sagen?', 'occupations/firefighter', 'toys/teddy_bear', 'animals/dog'],
    ] },
    sort: { cols: ['darf ich sagen', 'sage ich nicht'], cards: [
      ['Sag deine Adresse einem Polizisten, wenn du dich verlaufen hast.', 0, 'occupations/police_officer'], ['Sag deine Adresse deiner Erzieherin.', 0, 'classroom/teacher'],
      ['Sag deine Adresse im Notfall am Telefon unter 112.', 0], ['Sag deine Adresse zum Üben deinen Eltern.', 0],
      ['Sag deine Adresse einem Fremden im Park.', 1], ['Schreib deine Adresse in ein Spiel im Internet.', 1], ['Sag deine Adresse einem Fremden in einem Auto.', 1],
      ['Sag deine Adresse einem Fremden, der dich anspricht.', 1],
    ] },
    order: { lists: [{ head: 'Sag deine Adresse in der richtigen Reihenfolge.', what: 'Teile', steps: ['die Straße', 'die Hausnummer', 'der Ort'] }] },
    card: { title: 'Meine Sicherheitskarte (mit den Eltern ausfüllen)', accept: 'die eigene Adresse des Kindes, zu Hause mit den Eltern ausgefüllt', fields: ['Mein Name:', 'Meine Straße und Hausnummer:', 'Meine Postleitzahl und mein Ort:'] },
    plan: { 1: ['learn', 'pick:2', 'card'], 2: ['learn', 'sort:4', 'card'], 3: ['sort:2', 'order', 'card'] },
  },
};

/* ================================================================ tx2 (data/curr-en/tx2.js) */
const TX2 = {
  /* K-813 Wer passt auf die Regeln auf? Changed: the US school bus (occupations/bus_driver_2) and the US park ranger
   * are left out; the crossing-guard picture is a child with a Kelle, as a German Schülerlotse; a lifeguard question
   * is not added (no picture). */
  'K-813': {
    lines: L('GR.3.2.0.3 SBP.2.2.3.4'),
    teach: 'Manche Erwachsene achten darauf, dass Regeln eingehalten werden, damit alle sicher sind und fair behandelt werden. Die Erzieherin erinnert an die Regeln der Gruppe; Schülerlotsen halten an der Straße die Kelle hoch, damit Autos anhalten; eine Polizistin hält ein Auto an, das zu schnell fährt; die Bibliothekarin bittet um leise Stimmen; die Schiedsrichterin pfeift, wenn jemand beim Fußball eine Regel bricht. Zu Hause achten die Eltern oder andere Erwachsene auf die Regeln.',
    note: 'Schülerlotsen sind ältere Schulkinder, die vor der Schule mit der Kelle Autos anhalten, damit jüngere Kinder sicher über die Straße kommen. Auch Erwachsene tun das: Verkehrshelfer und die Polizei.',
    learn: { title: 'Sie passen auf die Regeln auf', lines: ['Manche Menschen passen auf, dass wir die Regeln einhalten. So sind alle sicher, und es geht fair zu.', 'Die Erzieherin sagt: „Bitte geh langsam.“ Eine Polizistin hält ein Auto an, das zu schnell fährt.'], pic: 'occupations/police_officer' },
    pick: { lead: 'Hör dir jede Frage an. Kreise die Person ein, die hilft.', size: 64, items: [
      ['Wer hält die Kelle hoch, damit die Autos anhalten und Kinder über die Straße gehen können?', 'occupations/crossing_guard', 'occupations/baker', 'occupations/florist'],
      ['Wer erinnert dich daran, im Gruppenraum langsam zu gehen und nicht zu rennen?', 'occupations/teacher', 'occupations/pilot', 'occupations/chef'],
      ['Wer hält ein Auto an, das zu schnell fährt?', 'occupations/police_officer', 'occupations/baker', 'occupations/musician'],
      ['Wer bittet dich in der Bücherei, leise zu sprechen?', 'occupations/librarian', 'occupations/farmer', 'occupations/pilot'],
    ] },
    order: { lists: [
      { head: 'Was passiert, wenn ein Kind im Flur rennt?', steps: ['Ein Kind rennt im Flur.', 'Die Erzieherin sagt: „Bitte geh langsam.“', 'Das Kind geht langsam.'] },
      { head: 'Was passiert, wenn ein Auto an der Kita zu schnell fährt?', steps: ['Ein Auto fährt an der Kita zu schnell.', 'Eine Polizistin hält das Auto an.', 'Sie sagt dem Fahrer, dass er langsamer fahren muss.'] },
    ] },
    draw: { frames: [
      { prompt: 'Male eine Person, die in der Kita auf eine Regel aufpasst.', accept: 'jede Person, die in der Kita auf eine Regel aufpasst (Erzieherin, Erzieher, Kitaleitung, Köchin, Hausmeister …)' },
      { prompt: 'Male einen Erwachsenen, der zu Hause oder in unserem Ort auf eine Regel aufpasst.', accept: 'jeder Erwachsene, der auf eine Regel aufpasst (Eltern, Polizistin, Schülerlotse, Bademeister …)' },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'order'], 3: ['learn', 'order', 'draw'] },
  },

  /* K-814 Was brauchen wir, was wünschen wir uns? Unchanged pictures (the 4th-of-July balloon is a plain red balloon). */
  'K-814': {
    lines: L('GR.3.2.0.2 SBP.2.2.3.3'),
    teach: 'Was wir zum Leben brauchen: Essen, Wasser, Kleidung und ein Zuhause. Was wir uns wünschen: Dinge, die schön sind, aber nicht nötig, zum Beispiel Spielsachen. Familien bekommen, was sie brauchen und sich wünschen, auf viele Arten: Sie kaufen es im Geschäft, ernten Gemüse im Garten, nähen Kleidung, bauen Häuser oder sparen Geld für einen Wunsch. Jede Art ist in Ordnung.',
    note: 'Manche Familien bekommen Essen oder Kleidung von der Tafel, aus der Kleiderkammer oder von Verwandten: Jeder Weg ist ein guter Weg. Nie ein Kind fragen, was seine Familie sich nicht leisten kann.',
    learn: { title: 'Brauchen und wünschen', lines: ['Zum Leben brauchen wir Essen, Wasser, Kleidung und ein Zuhause. Spielsachen wünschen wir uns.', 'Familien kaufen, ernten, nähen oder bauen, was sie brauchen. Für einen Wunsch kann man auch Geld sparen.'], pic: 'miscellaneous/house' },
    pick: { lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', size: 64, items: [
      { q: 'Was kann eine Familie im Garten ERNTEN, damit sie etwas zu essen hat?', right: 'vegetables/carrot', wrong: ['clothing/coat', 'miscellaneous/house'] },
      { q: 'Was BAUEN Bauarbeiter, damit eine Familie ein Zuhause hat?', right: 'miscellaneous/house', wrong: ['vegetables/tomato', 'clothing/shirt'] },
      { q: 'Was kann ein Erwachsener NÄHEN, damit ein Kind etwas anzuziehen hat?', right: 'clothing/dress', wrong: ['miscellaneous/house', 'fruits/apple'] },
      { q: 'Was KAUFT eine Familie beim Bäcker, damit sie etwas zu essen hat?', right: 'At the Supermarket/bread', wrong: ['toys/teddy_bear', 'toys/ball'] },
      { q: 'Was wünschst du dir, aber du brauchst es nicht zum Leben?', right: 'toys/teddy_bear', wrong: ['At the Supermarket/water', 'clothing/coat'], g: 'nw' },
      { q: 'Was brauchst du zum Leben?', right: 'At the Supermarket/water', wrong: ['toys/video_game', 'toys/kite'], g: 'nw' },
      { q: 'Eine Familie braucht Wasser. Wo bekommt sie es zu Hause?', right: 'around the house/faucet', wrong: ['toys/kite', 'classroom/crayon'] },
    ] },
    sort: { cols: ['brauche ich', 'wünsche ich mir'], chips: true, lead: 'Brauchst du das, oder wünschst du es dir? Kreise ein.', cards: [
      ['Essen', 0, 'At the Supermarket/bread'], ['Wasser zum Trinken', 0, 'At the Supermarket/water'], ['eine warme Jacke', 0, 'clothing/coat'], ['ein Zuhause', 0, 'miscellaneous/house'], ['Schuhe', 0, 'clothing/shoe'],
      ['ein Spielzeugroboter', 1, 'toys/robot'], ['eine Spielkonsole', 1, 'toys/video_game'], ['ein Drachen', 1, 'toys/kite'], ['ein Luftballon', 1, '4th of July/balloon'], ['Bonbons', 1, 'At the Supermarket/candy'], ['eine Puppe', 1, 'toys/doll'],
    ] },
    draw: { frames: [
      { prompt: 'Male etwas, das du zum Leben brauchst, und wie deine Familie es bekommt.', accept: 'etwas, das man braucht (Essen, Wasser, Kleidung, Zuhause), und ein Weg, es zu bekommen (kaufen, ernten, nähen, bauen)' },
      { prompt: 'Male etwas, das du dir wünschst, und wie du es bekommen könntest.', accept: 'ein Wunsch und ein Weg dorthin (Geld sparen, ein Geschenk, selbst machen, teilen oder ausleihen)' },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* K-981 Unsere Kita von oben: the German-only twin of K-812 (a US school campus: cafeteria, gym, school nurse).
   * The rooms of a Kita: Büro, Bücherei, Essraum, Turnraum, Schlafraum (in place of the nurse's room), Malraum,
   * Musikraum, Garten. Same three maps (cells as K-812). */
  'K-981': {
    lines: L('BG.7.3.4 GR.3.2.0.1'),
    teach: 'Zuerst gemeinsam durch die Kita gehen, dann den Plan anschauen: Er zeigt die Kita von oben, so wie ein Vogel sie sieht. Beim Vorlesen auf jeden Raum zeigen. Die Wörter neben (Seite an Seite), gegenüber (auf der anderen Seite vom Flur) und zwischen (in der Mitte von zwei Räumen) benutzen; auf Stufe 3 auch links und rechts, so wie der Plan vor dem Kind liegt. Das Kind kreist das Bild des Raums ein.',
    grid: { lead: 'Schau dir den Plan an. Hör zu. Kreise den richtigen Raum ein.', cell: 85, places: {
      office: { label: 'Büro', pic: 'occupations/office_worker' }, library: { label: 'Bücherei', pic: 'classroom/book' }, cafeteria: { label: 'Essraum', pic: 'classroom/lunchbox' },
      gym: { label: 'Turnraum', pic: 'activities/basketball' }, nurse: { label: 'Schlafraum', pic: 'around the house/bed' }, art: { label: 'Malraum', pic: 'activities/painting' },
      music: { label: 'Musikraum', pic: 'music/piano' }, playground: { label: 'Garten', pic: 'activities/playground', outdoor: true },
    }, maps: [
      { title: 'Unsere Kita', cols: 4, rows: 3, hallRow: 1, places: [['office', 0, 0], ['library', 0, 1], ['nurse', 0, 2], ['art', 0, 3], ['cafeteria', 2, 0], ['gym', 2, 1], ['music', 2, 2], ['playground', 2, 3]] },
      { title: 'Unsere Kita', cols: 4, rows: 3, hallRow: 1, places: [['library', 0, 0], ['office', 0, 1], ['music', 0, 2], ['playground', 0, 3], ['nurse', 2, 0], ['cafeteria', 2, 1], ['art', 2, 2], ['gym', 2, 3]] },
      { title: 'Unsere Kita', cols: 4, rows: 3, hallRow: 1, places: [['gym', 0, 0], ['cafeteria', 0, 1], ['office', 0, 2], ['nurse', 0, 3], ['playground', 2, 0], ['art', 2, 1], ['library', 2, 2], ['music', 2, 3]] },
    ], asks: { 1: ['next', 'across'], 2: ['across', 'next', 'between'], 3: ['left', 'right'] } },
    draw: { frames: [
      { prompt: 'Male den Weg vom Essraum in den Garten.', accept: 'jedes Bild von einem Weg vom Essraum auf dem Plan durch den Flur in den Garten' },
      { prompt: 'Male deinen Lieblingsraum in der Kita und was daneben ist.', accept: 'ein Raum der Kita und ein Raum daneben' },
    ] },
    plan: { 1: ['grid'], 2: ['grid2'], 3: ['grid', 'draw'] },
  },
};
TX2['K-981'].grid2 = TX2['K-981'].grid;

/* ================================================================ tx3 (data/curr-en/tx3.js) */
const TX3 = {
  /* K-825 Forscherregeln: sicher forschen. Unchanged pictures. */
  'K-825': {
    subject: 'science',
    lines: L('GR.3.2.3.1 BG.3.4.1'),
    teach: 'Vor dem nächsten Versuch jede Karte vorlesen. Das Kind kreist das lachende Gesicht ein, wenn etwas sicher ist, und das traurige Gesicht, wenn es nicht sicher ist. Die sicheren Regeln danach gemeinsam vormachen.',
    note: 'Vormachen: die Schutzbrille aufsetzen, die Hände waschen, langsam gehen, die Hände vom Mund weglassen, der Erzieherin Bescheid sagen, wenn etwas ausläuft.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:5'], 3: ['sort:4', 'pick:2'] },
    learn: { title: 'Sicher forschen', lines: ['Setz eine Schutzbrille auf.', 'Probier nie, was du untersuchst.', 'Wasch dir danach die Hände.'], pic: 'accessories/goggles' },
    sort: {
      cols: ['sicher', 'nicht sicher'],
      lead: 'Hör dir jede Karte an. Kreise das lachende Gesicht ein, wenn es sicher ist. Kreise das traurige Gesicht ein, wenn es nicht sicher ist.',
      cards: [
        ['Setz eine Schutzbrille auf, damit deine Augen geschützt sind.', 0, 'accessories/goggles'],
        ['Wasch dir die Hände, wenn du fertig bist.', 0, 'art:wash-hands'],
        ['Geh in der Forscherecke langsam.', 0, null],
        ['Sag der Erzieherin Bescheid, wenn etwas ausläuft.', 0, null],
        ['Zieh Handschuhe an, wenn du in der Erde gräbst.', 0, 'hospital/gloves'],
        ['Probier, was du untersuchst.', 1, null],
        ['Renn in der Forscherecke herum.', 1, null],
        ['Fass die heiße Kochplatte an.', 1, 'art:hot-plate'],
        ['Steck einen Stein in den Mund.', 1, 'camping/rock'],
        ['Pflück draußen einen Pilz und iss ihn.', 1, 'vegetables/mushroom'],
      ],
    },
    pick: {
      lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.',
      size: 66,
      items: [
        { q: 'Was schützt deine Augen?', right: 'accessories/goggles', wrong: ['accessories/party_hat', 'accessories/mitten'], g: 'eyes' },
        { q: 'Was hält deine Hände in der Erde sauber?', right: 'hospital/gloves', wrong: ['accessories/watch', 'accessories/ring'], g: 'hands' },
        { q: 'Wo wäschst du dir die Hände?', right: 'around the house/sink', wrong: ['around the house/stove', 'around the house/lamp'], g: 'wash' },
        { q: 'Womit kannst du einen Käfer sicher anschauen?', right: 'art:hand-lens', wrong: ['toys/ball', 'kitchen tools/fork'], g: 'look' },
      ],
    },
  },

  /* K-826 Was ein Modell zeigt. */
  'K-826': {
    subject: 'science',
    lines: L('BG.8.2.2 BG.7.3.4'),
    teach: 'Ein Spielzeugauto zeigen und über ein echtes Auto sprechen. Fragen: „Was kann uns das Modell zeigen? Was kann es nicht?“ Jede Frage und ihre Antworten vorlesen; das Kind kreist eine Antwort ein.',
    note: 'Ein Modell ist praktisch, weil es klein, sicher und leicht zu halten ist. Ein Modell hat Grenzen: Es hat nicht die echte Größe und ist nicht aus dem echten Material, deshalb kann es nicht alles, was das Echte kann.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4'], 3: ['choose:3', 'draw'] },
    learn: { title: 'Ein Modell', lines: ['Ein Modell zeigt, wie etwas Echtes aussieht.', 'Ein Modell ist kleiner (oder größer) als das Echte.', 'Ein Modell kann nicht alles, was das Echte kann.'], pic: 'toys/airplane' },
    choose: {
      lead: 'Hör dir jede Frage an. Kreise die beste Antwort ein.',
      items: [
        { s: 'Ein Spielzeugflugzeug ist ein Modell von einem echten Flugzeug.', q: 'Was kann das Spielzeugflugzeug NICHT?', right: 'Menschen tragen', wrong: ['die Flügel zeigen', 'in deine Hand passen'], g: 'plane' },
        { s: 'Ein Globus ist ein Modell der Erde.', q: 'Was ist gut an dem Globus?', right: 'Du kannst ihn halten.', wrong: ['Er ist so groß wie die Erde.', 'Er hat echtes Wasser.'], g: 'globe' },
        { s: 'Ein Spielzeugauto ist ein Modell von einem echten Auto.', q: 'Warum ist das Spielzeugauto kleiner?', right: 'damit es in ein Zimmer passt', wrong: ['damit Menschen darin fahren können', 'damit es auf der Straße fahren kann'], g: 'car' },
        { s: 'Ein Spielzeugdino ist ein Modell von einem echten Dinosaurier.', q: 'Was zeigt das Modell?', right: 'seine Form', wrong: ['seine echte Größe', 'wie laut er war'], g: 'dino' },
        { s: 'Eine Papiersonne ist ein Modell der Sonne.', q: 'Was kann die Papiersonne NICHT?', right: 'uns wärmen', wrong: ['eine runde Form zeigen', 'gelb sein'], g: 'sun' },
        { s: 'Ein Plastikapfel ist ein Modell von einem echten Apfel.', q: 'Was kannst du damit NICHT machen?', right: 'ihn essen', wrong: ['seine Farbe sehen', 'seine Form sehen'], g: 'apple' },
        { s: 'Eine Karte ist ein Modell von einem Ort.', q: 'Was ist gut an einer Karte?', right: 'Sie zeigt den ganzen Ort auf einem Blatt.', wrong: ['Sie ist so groß wie der Ort.', 'Sie hat echte Bäume.'], g: 'map' },
        { s: 'Ein großes Modell von einer Ameise ist größer als eine echte Ameise.', q: 'Was ist gut daran?', right: 'Du siehst die Beine gut.', wrong: ['Es kann weglaufen.', 'Es ist eine echte Ameise.'], g: 'ant' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Male ein Modell von etwas Echtem. Erzähle, was dein Modell NICHT kann.', accept: 'jedes Modell (ein Spielzeug, ein Bild, eine Knete-Form) und eine Sache, die es nicht kann, das Echte aber schon', h: 170 },
        { prompt: 'Male ein Spielzeug, das ein Modell ist. Erzähle, was es über das Echte zeigt.', accept: 'jedes Spielzeug-Modell und eine richtige Sache, die es zeigt (seine Form, seine Farbe, seine Teile)', h: 170 },
      ],
    },
  },

  /* K-827 Gut zuhören beim Forschen. */
  'K-827': {
    subject: 'science',
    lines: L('BG.8.2.3 BG.4.3.2'),
    teach: 'Ein Forschergespräch üben: Ein Kind erzählt, was es gesehen hat, die anderen hören zu und antworten mit einem Satzanfang. Jede Karte vorlesen; das Kind kreist das lachende Gesicht ein, wenn gut zugehört wird, und das traurige Gesicht, wenn nicht.',
    note: 'Ein Beweis ist das, was jemand gesehen, gehört, gefühlt oder gemessen hat. Die Kinder fragen: „Was hat dein Freund bemerkt?“',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'talk'] },
    learn: { title: 'Gut zuhören beim Forschen', lines: ['Schau das Kind an, das spricht.', 'Warte, bis du dran bist.', 'Frag: „Woher weißt du das?“'] },
    sort: {
      cols: ['gut zugehört', 'nicht gut zugehört'],
      lead: 'Hör dir jede Karte an. Kreise das lachende Gesicht ein, wenn gut zugehört wird. Kreise das traurige Gesicht ein, wenn nicht gut zugehört wird.',
      cards: [
        ['Schau das Kind an, das spricht.', 0, null],
        ['Warte, bis du dran bist.', 0, null],
        ['Sag: „Ich finde das auch, weil …“', 0, null],
        ['Frag: „Woher weißt du das?“', 0, null],
        ['Sag: „Ich denke etwas anderes.“', 0, null],
        ['Red dazwischen, während ein Freund spricht.', 1, null],
        ['Lach über die Idee von einem Freund.', 1, null],
        ['Spiel mit deinem Stift, während ein Freund spricht.', 1, null],
        ['Geh weg, wenn ein Freund etwas erzählt.', 1, null],
      ],
    },
    choose: {
      lead: 'Hör jedem Kind zu. Kreise ein, was das Kind bemerkt hat.',
      items: [
        { s: 'Sam sagt: „Die Pflanze ist gewachsen. Letzte Woche war sie 2 Würfel hoch. Jetzt ist sie 4 Würfel hoch.“', q: 'Was hat Sam bemerkt?', right: 'Die Pflanze ist jetzt größer.', wrong: ['Die Pflanze steht in einem roten Topf.', 'Sam gießt gern Pflanzen.'], g: 'plant' },
        { s: 'Ana sagt: „Das Eis ist geschmolzen. Es lag in der Sonne, und jetzt ist es Wasser.“', q: 'Was hat Ana bemerkt?', right: 'Das Eis ist zu Wasser geworden.', wrong: ['Der Eiswürfel ist größer geworden.', 'Ana hat ihre Jacke angezogen.'], g: 'ice' },
        { s: 'Leo sagt: „Der Ball ist weit gerollt. Er ist die große Rampe hinuntergerollt.“', q: 'Was hat Leo bemerkt?', right: 'Der Ball ist weit gerollt.', wrong: ['Der Ball ist neu und blau.', 'Die Rampe ist aus Holz.'], g: 'ball' },
        { s: 'Mia sagt: „Der Stein ist untergegangen. Ich habe ihn ins Wasser gelegt, und er ist nach unten gesunken.“', q: 'Was hat Mia bemerkt?', right: 'Der Stein ist nach unten gesunken.', wrong: ['Der Stein ist oben geschwommen.', 'Der Stein ist grau und schön.'], g: 'rock' },
        { s: 'Ben sagt: „Es ist windig. Das Windrad dreht sich schnell.“', q: 'Was hat Ben bemerkt?', right: 'Das Windrad dreht sich.', wrong: ['Heute scheint die Sonne.', 'Ben hat eine neue rote Mütze.'], g: 'wind' },
      ],
    },
    talk: {
      cards: [
        { title: 'Erzähl einem Freund, was du heute draußen gesehen hast.', starters: ['Mir ist aufgefallen …', 'Du hast gesagt …', 'Ich finde das auch, weil …', 'Woher weißt du das?'], accept: 'jedes freundliche Gespräch mit einem Satzanfang, in dem das Kind etwas nennt, das ihm aufgefallen ist' },
        { title: 'Erzähl einem Freund von einer Pflanze oder einem Käfer, die du gesehen hast.', starters: ['Mir ist aufgefallen …', 'Du hast gesagt …', 'Ich denke etwas anderes, weil …', 'Woher weißt du das?'], accept: 'jedes freundliche Gespräch mit einem Satzanfang, in dem das Kind etwas nennt, das ihm aufgefallen ist' },
      ],
    },
  },

  /* K-829 Steine genau anschauen. The questions are made by the factory from the rock's properties (the frame rules
   * in su-de-k-german.js say them in German). */
  'K-829': {
    subject: 'science',
    lines: L('BG.9.5.1 SBP.2.5.3.1'),
    teach: 'Einen Steine-Spaziergang machen oder auf jeden Tisch eine Schale mit Steinen stellen. Fragen: „Ist er groß oder klein? Rund, flach oder spitz? Welche Farbe hat er? Ist er glatt oder rau?“ Dann jede Frage auf dem Blatt vorlesen; das Kind kreist einen Stein ein.',
    note: 'Raue Steine haben Huckel, die man fühlen kann; auf dem Blatt sind die Huckel als Punkte gemalt. Glatte Steine haben einen glänzenden Strich.',
    plan: { 1: ['learn', 'rocks'], 2: ['learn', 'rocks'], 3: ['rocks'] },
    learn: { title: 'Steine anschauen', lines: ['Ist er groß oder klein?', 'Ist er rund, flach oder spitz?', 'Welche Farbe hat er? Ist er glatt oder rau?'], pic: 'camping/rock' },
    rocks: {
      lead: 'Hör dir jede Frage an. Kreise den Stein ein.',
      lv: {
        1: { n: 5, k: 2, asks: ['size', 'color', 'texture'] },
        2: { n: 5, k: 3, asks: ['shape', 'texture', 'color', 'size'] },
        3: { n: 6, k: 3, asks: ['color+texture', 'size+shape', 'shape+color'] },
      },
    },
  },
};

/* ================================================================ tx5 (data/curr-en/tx5.js) */
const TX5 = {
  /* K-850 Wir nutzen Steine, Erde und Wasser. Unchanged pictures; the drawings keep their names, the text after «=»
   * (the picture's name on the page) is German. */
  'K-850': {
    lines: L('GR.3.2.7.2 SBP.2.5.3.2'),
    teach: 'Einen Stein, einen Becher Erde und einen Becher Wasser in den Kreis mitbringen. Die Kinder schauen alles an und fassen es an; dann fragen: „Wofür brauchen Menschen das?“ Den Kasten vorlesen, dann jede Karte und die drei Antworten; das Kind kreist Steine, Erde oder Wasser ein. Stufe 2 und 3 enden mit einem eigenen Beispiel des Kindes, gemalt und erzählt.',
    plan: { 1: ['learn', 'choose:4'], 2: ['learn', 'choose:4', 'draw'], 3: ['choose:5', 'draw2'] },
    learn: { title: 'Wir nutzen Steine, Erde und Wasser', pic: 'camping/rock', lines: ['Steine: Wir bauen damit Mauern, Wege und Feuerstellen.', 'Erde: Darin wachsen Gemüse und Blumen.', 'Wasser: Wir trinken es und waschen uns damit.'] },
    choose: {
      lead: 'Hör dir jede Karte an. Was brauchen wir: Steine, Erde oder Wasser? Kreise ein.',
      items: [
        { s: 'Wir säen Möhrensamen hinein.', pic: 'vegetables/carrot', right: 'Erde', wrong: ['Steine', 'Wasser'], g: 'carrot' },
        { s: 'Damit füllen wir den Blumentopf für eine Sonnenblume.', pic: 'flowers/sunflower', right: 'Erde', wrong: ['Steine', 'Wasser'], g: 'pot' },
        { s: 'Eine Bäuerin baut darin Mais an.', pic: 'vegetables/corn', right: 'Erde', wrong: ['Steine', 'Wasser'], g: 'corn' },
        { s: 'Wir trinken es, wenn wir Durst haben.', pic: 'kitchen tools/glass', right: 'Wasser', wrong: ['Steine', 'Erde'], g: 'drink' },
        { s: 'Wir gießen es mit der Gießkanne auf die Pflanzen.', pic: 'around the house/watering_can', right: 'Wasser', wrong: ['Steine', 'Erde'], g: 'plants' },
        { s: 'Wir lassen es in die Badewanne laufen, um uns zu waschen.', pic: 'around the house/bathtub', right: 'Wasser', wrong: ['Steine', 'Erde'], g: 'bath' },
        { s: 'Wir legen sie im Kreis um das Lagerfeuer.', pic: 'tx5art:fire-ring=ein Steinkreis um ein Lagerfeuer', right: 'Steine', wrong: ['Erde', 'Wasser'], g: 'fire' },
        { s: 'Daraus bauen Bauleute feste Mauern.', pic: 'tx5art:stone-wall=eine Steinmauer', right: 'Steine', wrong: ['Erde', 'Wasser'], g: 'wall' },
        { s: 'Darauf gehen wir über den Bach, ohne nasse Füße zu bekommen.', pic: 'tx5art:stepping-stones=Trittsteine in einem Bach', right: 'Steine', wrong: ['Erde', 'Wasser'], g: 'creek' },
        { s: 'Wir legen einen schweren davon auf unsere Blätter, damit der Wind sie nicht wegweht.', pic: 'tx5art:paperweight=ein Stein auf Blättern', right: 'Steine', wrong: ['Erde', 'Wasser'], g: 'papers' },
      ],
    },
    draw: { frames: [
      { h: 150, prompt: 'Male, wofür du Wasser brauchst. Erzähl davon.', accept: 'jede richtige Nutzung von Wasser: trinken, waschen, kochen, Pflanzen gießen, schwimmen, der Wassernapf für ein Tier' },
      { h: 150, prompt: 'Male, wofür Menschen Erde brauchen. Erzähl davon.', accept: 'jede richtige Nutzung von Erde: Gemüse anbauen, Blumen oder Bäume pflanzen, einen Blumentopf füllen, ein Garten' },
    ] },
    draw2: { frames: [
      { h: 170, prompt: 'Male, wofür Menschen Steine brauchen und wofür sie Erde brauchen. Erzähl es einem anderen Kind.', accept: 'eine richtige Nutzung von Steinen (Mauer, Weg, Feuerstelle, Straße, Briefbeschwerer) und eine von Erde (Gemüse oder Blumen anbauen, ein Garten)' },
      { h: 170, prompt: 'Male, wofür wir Steine und Wasser brauchen. Erzähl davon.', accept: 'eine richtige Nutzung von Steinen (Mauer, Weg, Feuerstelle, Straße, Briefbeschwerer) und eine von Wasser (trinken, waschen, kochen, Pflanzen gießen)' },
    ] },
  },

  /* K-852 Jeder lernt auf seine Weise. «learning English» -> lernt gerade Deutsch. */
  'K-852': {
    lines: L('SBP.2.2.3.2 GR.3.2.2.2'),
    teach: 'Zuerst darüber sprechen: „Jeder lernt auf seine Weise. Manche Kinder brauchen mehr Zeit, manche fahren im Rollstuhl oder tragen ein Hörgerät, manche lernen gerade Deutsch. Jemanden mit Würde behandeln heißt: ihn so behandeln, dass er sich wichtig und angenommen fühlt.“ Jede Karte vorlesen; das Kind kreist das lachende Gesicht ein, wenn es freundlich ist, und das traurige Gesicht, wenn nicht. Dann jede Aufgabe und die drei Antworten vorlesen.',
    note: 'Über das sprechen, was Kinder TUN, nie über ein echtes Kind aus der Gruppe. Nennt ein Kind ein anderes Kind, zurück zu den Karten lenken.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'draw'] },
    learn: { title: 'Jeder lernt auf seine Weise', pic: 'hospital/wheelchair', lines: ['Manche Kinder brauchen mehr Zeit.', 'Manche Kinder fahren im Rollstuhl oder tragen ein Hörgerät.', 'Manche Kinder lernen gerade Deutsch.', 'Wir haben Geduld. Alle dürfen mitmachen. Wir lachen nie über ein Kind.'] },
    sort: {
      cols: ['freundlich', 'nicht freundlich'],
      lead: 'Hör dir jede Karte an. Kreise das lachende Gesicht ein, wenn es freundlich ist. Kreise das traurige Gesicht ein, wenn es nicht freundlich ist.',
      cards: [
        ['Warte leise, bis Leo zu Ende gesprochen hat.', 0],
        ['Hilf Mia, die richtige Seite im Buch zu finden.', 0],
        ['Frag Sam, der im Rollstuhl fährt, ob er mit dir Ball spielt.', 0],
        ['Zeig auf die Bilder, damit Ana dich versteht. Sie lernt gerade Deutsch.', 0],
        ['Schau Omar an und sprich deutlich. Er trägt ein Hörgerät.', 0],
        ['Gib Kim mehr Zeit für ihr Puzzle.', 0],
        ['Lach, wenn Ana ein Wort anders sagt.', 1],
        ['Sag Leos Wörter für ihn, bevor er fertig ist.', 1],
        ['Lass Sam nicht mitspielen, weil er im Rollstuhl fährt.', 1],
        ['Mach nach, wie Mia spricht, damit die anderen lachen.', 1],
        ['Nimm Kim das Puzzle weg, weil sie so lange braucht.', 1],
        ['Geh weg, wenn Omar dich bittet, es noch einmal zu sagen.', 1],
      ],
    },
    choose: {
      lead: 'Hör dir jede Aufgabe an. Die Antworten werden vorgelesen. Kreise ein, was freundlich ist.',
      items: [
        { s: 'Omar trägt ein Hörgerät. Er hat dich nicht gehört. Was machst du?', right: 'es noch einmal sagen', wrong: ['weggehen', 'ihn anschreien'] },
        { s: 'Ana lernt Deutsch. Sie kennt das Wort „Kleber“ nicht. Was machst du?', right: 'auf den Kleber zeigen', wrong: ['sie auslachen', 'ihr sagen, sie soll still sein'] },
        { s: 'Sam fährt im Rollstuhl. Die Gruppe geht in den Garten. Was machst du?', right: 'zusammen rausgehen', wrong: ['vor ihm wegrennen', 'ihn drinnen lassen'] },
        { s: 'Leo braucht mehr Zeit, um etwas zu sagen. Was machst du?', right: 'warten und zuhören', wrong: ['es für ihn sagen', 'mich wegdrehen'] },
        { s: 'Mia spricht langsam. Sie ist dran mit Erzählen. Was machst du?', right: 'leise zuhören', wrong: ['sie auslachen', 'für sie erzählen'] },
        { s: 'Ben lernt anders und bekommt Hilfe von einer Erzieherin. Wie behandelst du ihn?', right: 'wie jeden Freund', wrong: ['ihn ärgern', 'mich von ihm fernhalten'] },
      ],
    },
    draw: { frames: [
      { h: 170, prompt: 'Male, wie du einem Kind hilfst, das mehr Zeit braucht.', accept: 'jede freundliche, geduldige Art: warten, beim Suchen helfen, teilen, zusammen spielen' },
      { h: 170, prompt: 'Male dich beim Spielen mit einem Kind, das auf seine Weise lernt.', accept: 'jedes Bild vom Mitmachen-Lassen: zusammen spielen, teilen, helfen, warten' },
    ] },
  },

  /* K-853 Essen, das mich wachsen lässt. The groups are those of the German nutrition circle (DGE-Ernährungskreis):
   * Obst und Gemüse; Milch und Milchprodukte; Fisch, Fleisch und Eier. Changed: the roast turkey (a Thanksgiving
   * picture) is left out. */
  'K-853': {
    lines: L('GR.3.2.6.6 SBP.2.1.3.3'),
    teach: 'Den Kasten vorlesen und auf echtes Essen oder Bilder zeigen: Obst und Gemüse; Milch und Milchprodukte (Milch, Käse, Joghurt); Fisch, Fleisch und Eier (sie geben dem Körper Eiweiß für die Muskeln). Dann jede Frage vorlesen; das Kind kreist das Bild ein. Stufe 3 endet mit einem Teller, den das Kind malt.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:3', 'pick2:2'], 3: ['pick:2', 'pick2:2', 'draw'] },
    learn: { title: 'Essen, das mich wachsen lässt', pic: 'breakfast/boiled_egg', lines: ['Obst und Gemüse: Äpfel, Bananen, Möhren, Brokkoli.', 'Milch und Milchprodukte: Milch, Käse, Joghurt.', 'Fisch, Fleisch und Eier: Sie machen deine Muskeln stark.'] },
    pick: {
      lead: 'Hör dir jede Frage an. Kreise das richtige Bild ein.', size: 66,
      items: [
        { q: 'Was gehört zu Milch und Milchprodukten?', right: 'tx5art:milk-carton=Milch', wrong: ['fruits/apple', 'At the Supermarket/egg=Eier'], g: 'dairy' },
        { q: 'Was ist aus Milch gemacht?', right: 'At the Supermarket/cheese', wrong: ['vegetables/carrot', 'At the Supermarket/fish'], g: 'dairy' },
        { q: 'Was gehört zu Fisch, Fleisch und Eiern?', right: 'At the Supermarket/egg=Eier', wrong: ['fruits/apple', 'vegetables/carrot'], g: 'protein' },
        { q: 'Was gehört zu Fisch, Fleisch und Eiern?', right: 'At the Supermarket/fish', wrong: ['vegetables/broccoli', 'fruits/banana'], g: 'protein' },
        { q: 'Kreise das Gemüse ein.', right: 'vegetables/carrot', wrong: ['tx5art:milk-carton=Milch', 'At the Supermarket/fish'], g: 'veg' },
        { q: 'Kreise das Gemüse ein.', right: 'vegetables/broccoli', wrong: ['At the Supermarket/egg=Eier', 'fruits/banana'], g: 'veg' },
        { q: 'Kreise das Obst ein.', right: 'fruits/banana', wrong: ['vegetables/carrot', 'At the Supermarket/cheese'], g: 'fruit' },
        { q: 'Kreise das Obst ein.', right: 'fruits/strawberry', wrong: ['vegetables/broccoli', 'At the Supermarket/fish'], g: 'fruit' },
      ],
    },
    pick2: {
      lead: 'Hör dir jede Frage an. Kreise das Essen ein, das dich wachsen lässt.', size: 66,
      items: [
        { q: 'Welche Zwischenmahlzeit hilft deinem Körper beim Wachsen?', right: 'fruits/apple', wrong: ['At the Supermarket/candy', 'At the Supermarket/potato_chips=Chips'], g: 'snack' },
        { q: 'Was hilft deinen Muskeln beim Wachsen?', right: 'breakfast/boiled_egg=ein Ei', wrong: ['At the Supermarket/cookie', 'At the Supermarket/donut'], g: 'muscle' },
        { q: 'Was macht deine Knochen stark?', right: 'At the Supermarket/cheese', wrong: ['At the Supermarket/candy', 'At the Supermarket/cookie'], g: 'bones' },
        { q: 'Was zum Mittagessen hilft deinem Körper beim Wachsen?', right: 'At the Supermarket/fish', wrong: ['At the Supermarket/donut', 'At the Supermarket/potato_chips=Chips'], g: 'lunch' },
        { q: 'Was hilft deinen Knochen, stark zu werden?', right: 'tx5art:milk-carton=Milch', wrong: ['At the Supermarket/soda', 'At the Supermarket/candy'], g: 'drink' },
        { q: 'Welche Beilage hilft deinem Körper beim Wachsen?', right: 'vegetables/broccoli', wrong: ['At the Supermarket/potato_chips=Chips', 'At the Supermarket/cookie'], g: 'side' },
      ],
    },
    draw: { frames: [
      { h: 150, prompt: 'Male deinen Teller zum Großwerden: Obst oder Gemüse, etwas aus Milch und Fisch, Fleisch oder Ei.', accept: 'ein Teller mit Obst oder Gemüse, etwas aus Milch (Milch, Käse, Joghurt) und Fisch, Fleisch oder Ei' },
      { h: 150, prompt: 'Male ein Mittagessen zum Wachsen: Obst oder Gemüse, etwas aus Milch und Fisch, Fleisch oder Ei.', accept: 'ein Mittagessen mit Obst oder Gemüse, etwas aus Milch (Milch, Käse, Joghurt) und Fisch, Fleisch oder Ei' },
    ] },
  },

  /* K-854 Ein Bildschirm macht mir Angst? Stopp und Hilfe holen. */
  'K-854': {
    lines: L('GR.3.2.4.5 BG.10.2.1 BG.3.4.1 GR.3.2.4.2'),
    teach: 'Zuerst darüber sprechen: „Tablet und Handy können Spaß machen. Aber wenn dir etwas auf dem Bildschirm Angst macht, wenn jemand gemein zu dir ist oder du dich komisch fühlst, dann hörst du auf, antwortest nicht und zeigst es einem vertrauten Erwachsenen. Das ist nie ein Geheimnis.“ Jede Karte vorlesen; das Kind kreist das lachende Gesicht ein, wenn es in Ordnung ist, und das traurige Gesicht, wenn es Zeit ist, Hilfe zu holen.',
    note: 'Erzählt ein Kind von etwas, das im Internet passiert ist: dem Kind danken, ruhig bleiben und nach dem Schutzkonzept der Kita handeln.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'order'], 3: ['sort:3', 'choose:2', 'draw'] },
    learn: { title: 'Ein Bildschirm macht dir Angst?', pic: 'classroom/tablet', lines: ['Hör auf. Antworte nicht.', 'Hol einen vertrauten Erwachsenen: deine Erzieherin oder deine Eltern.', 'Zeig dem Erwachsenen den Bildschirm.', 'Das ist nie ein Geheimnis. Es zu erzählen ist richtig.'] },
    sort: {
      cols: ['in Ordnung', 'Hilfe holen'],
      lead: 'Lachendes Gesicht: in Ordnung. Trauriges Gesicht: aufhören und Hilfe holen.',
      cards: [
        ['Du spielst ein Zählspiel, das deine Erzieherin ausgesucht hat.', 0],
        ['Oma ruft per Video an, und Mama sitzt neben dir.', 0],
        ['Du schaust mit Papa einen lustigen Hundefilm.', 0],
        ['Ein Lesespiel sagt: „Super gemacht!“', 0],
        ['Du malst ein Bild in einer Mal-App.', 0],
        ['Ein Spieler, den du nicht kennst, schreibt dir gemeine Wörter.', 1],
        ['Auf dem Tablet geht plötzlich ein gruseliges Video auf.', 1],
        ['Jemand in einem Spiel fragt nach deinem Namen und wo du wohnst.', 1],
        ['Eine Nachricht sagt: „Erzähl niemandem davon.“', 1],
        ['Kinder in einem Spiel beschimpfen dich.', 1],
      ],
    },
    order: { lists: [
      { head: 'Was machst du, wenn dir ein Bildschirm Angst macht?', steps: ['Hör auf. Antworte nicht.', 'Hol einen vertrauten Erwachsenen.', 'Zeig dem Erwachsenen den Bildschirm.'] },
      { head: 'Was machst du, wenn jemand im Internet gemein zu dir ist?', steps: ['Hör auf zu spielen. Schreib nicht zurück.', 'Geh zu deiner Erzieherin oder zu deinen Eltern.', 'Zeig den Bildschirm und erzähl, was passiert ist.'] },
    ] },
    choose: {
      lead: 'Hör dir jede Aufgabe an. Die Antworten werden vorgelesen. Kreise die richtige ein.',
      items: [
        { s: 'Eine Nachricht sagt: „Das ist unser Geheimnis.“ Was machst du?', right: 'es einem Erwachsenen sagen', wrong: ['das Geheimnis behalten', 'zurückschreiben'] },
        { s: 'Ein gruseliges Video geht auf. Was machst du zuerst?', right: 'aufhören und wegschauen', wrong: ['es zu Ende schauen', 'lauter machen'] },
        { s: 'Jemand, den du nicht kennst, fragt, wo du wohnst. Was machst du?', right: 'einen Erwachsenen holen', wrong: ['es ihm sagen', 'ein Foto schicken'] },
        { s: 'Kinder in einem Spiel beschimpfen dich. Wer kann dir helfen?', right: 'deine Erzieherin', wrong: ['die Kinder aus dem Spiel', 'niemand'] },
        { s: 'In einem Spiel-Chat fühlst du dich komisch. Wem sagst du es?', right: 'einem vertrauten Erwachsenen', wrong: ['gar niemandem', 'den Kindern im Chat'] },
      ],
    },
    draw: { frames: [
      { h: 170, prompt: 'Male dich, wie du einem vertrauten Erwachsenen den Bildschirm zeigst.', accept: 'das Kind mit Tablet, Handy oder Computer und ein vertrauter Erwachsener (Erzieherin, Eltern)' },
      { h: 170, prompt: 'Male den vertrauten Erwachsenen, zu dem du gehen würdest.', accept: 'ein vertrauter Erwachsener: Erzieherin oder Erzieher, Eltern, Oma oder Opa' },
    ] },
  },
};

/* ================================================================ tx7a (data/curr-en/tx7a.js) */
/* K-896 Forscherwerkzeuge. The tools keep their drawings; the text after «=» (the name on the page) is German. */
const LENS = 'x7art:lens=Lupe', BAL = 'x7art:balance=Balkenwaage', RULER = 'classroom/ruler=Lineal', CUP = 'x7art:mcup=Messbecher';
const BUG = 'insects and bugs/ladybug', ANT = 'insects and bugs/ant', ROCKS = ['beach/rock', 'camping/rock'], WORM = 'insects and bugs/worm', JUG = 'kitchen tools/jug', LEAF = 'spring/leaf',
  APPLE = 'fruits/apple', FEATHER = 'easter/feather', FLOWER = 'flowers/sunflower', SAND = 'summer/sand', PAIL = 'beach/bucket';
const TOOL_JOBS = [
  { q: 'Mit welchem Werkzeug schauen wir einen winzigen Käfer genauer an?', cue: [BUG], right: LENS, wrong: [RULER] },
  { q: 'Welches Werkzeug zeigt uns, welcher Stein schwerer ist?', cue: ROCKS, right: BAL, wrong: [CUP] },
  { q: 'Welches Werkzeug zeigt uns, wie lang ein Regenwurm ist?', cue: [WORM], right: RULER, wrong: [LENS] },
  { q: 'Welches Werkzeug zeigt uns, wie viel Wasser wir eingießen?', cue: [JUG], right: CUP, wrong: [LENS] },
  { q: 'Mit welchem Werkzeug sehen wir die feinen Linien auf einem Blatt?', cue: [LEAF], right: LENS, wrong: [CUP] },
  { q: 'Welches Werkzeug zeigt uns, ob der Apfel oder die Feder schwerer ist?', cue: [APPLE, FEATHER], right: BAL, wrong: [RULER] },
  { q: 'Welches Werkzeug zeigt uns, wie groß unsere Sonnenblume ist?', cue: [FLOWER], right: RULER, wrong: [BAL] },
  { q: 'Welches Werkzeug zeigt uns, wie viel Sand in den Eimer passt?', cue: [SAND, PAIL], right: CUP, wrong: [LENS] },
];
const TX7A = {
  'K-896': {
    lines: L('BG.9.5.1 GR.3.2.3.6 SBP.2.6.3.2'),
    teach: 'Eine echte Lupe, eine Balkenwaage, ein Lineal und einen Messbecher auf den Forschertisch legen. Zeigen, was jedes Werkzeug macht: Die Lupe lässt Dinge größer aussehen, die Waage zeigt, was schwerer ist (diese Seite geht nach unten), das Lineal zeigt, wie lang etwas ist, der Messbecher zeigt, wie viel wir eingießen. Jede Frage vorlesen; das Kind kreist das Werkzeug ein. Stufe 2: Das Kind benutzt eine echte Lupe und eine echte Waage und malt dann, was es herausgefunden hat. Stufe 3: zu jedem Werkzeug eine Frage, mit drei oder vier Werkzeugen zur Auswahl.',
    note: 'Jede Frage vorlesen (sie stehen unter „Zum Vorlesen“); das Kind antwortet mit den Bildern. Jedes Kind darf vor dem Blatt jedes Werkzeug halten und ausprobieren; darüber sprechen, was es entdeckt: „Das sieht größer aus! Diese Seite ist nach unten gegangen!“',
    sensitive: false,
    plan: { 1: ['x7tools', 'x7tq1:4'], 2: ['x7lens', 'x7bal', 'x7tq2:2'], 3: ['x7tq3:4', 'draw'] },
    x7tools: { lead: 'Forscherinnen und Forscher benutzen Werkzeuge. Hör dir den Namen von jedem Werkzeug an.', tools: [LENS, BAL, RULER, CUP] },
    x7tq1: { lead: 'Hör dir jede Frage an. Kreise das Werkzeug ein.', size: 84, cue: 84, items: TOOL_JOBS },
    x7tq2: { lead: 'Hör dir jede Frage an. Kreise das Werkzeug ein.', size: 84, cue: 84, items: TOOL_JOBS },
    x7tq3: { lead: 'Hör dir jede Frage an. Kreise das Werkzeug ein, mit dem wir es herausfinden.', size: 76, cue: 76, items: [
      { q: 'Welcher Stein ist schwerer? Welches Werkzeug zeigt es uns?', cue: ROCKS, right: BAL, wrong: [RULER, LENS, CUP] },
      { q: 'Was ist schwerer, der Apfel oder die Feder? Welches Werkzeug zeigt es uns?', cue: [APPLE, FEATHER], right: BAL, wrong: [RULER, LENS, CUP] },
      { q: 'Wie sieht ein Ameisenbein von Nahem aus? Mit welchem Werkzeug sehen wir es?', cue: [ANT], right: LENS, wrong: [BAL, CUP, RULER] },
      { q: 'Wie sehen die Linien auf einem Blatt von Nahem aus? Mit welchem Werkzeug sehen wir es?', cue: [LEAF], right: LENS, wrong: [BAL, CUP, RULER] },
      { q: 'Wie lang ist der Regenwurm? Welches Werkzeug zeigt es uns?', cue: [WORM], right: RULER, wrong: [LENS, BAL, CUP] },
      { q: 'Wie groß ist unsere Sonnenblume? Welches Werkzeug zeigt es uns?', cue: [FLOWER], right: RULER, wrong: [LENS, BAL, CUP] },
      { q: 'Wie viel Wasser gießen wir in den Krug? Welches Werkzeug zeigt es uns?', cue: [JUG], right: CUP, wrong: [RULER, LENS] },
      { q: 'Wie viel Sand füllen wir in den Eimer? Welches Werkzeug zeigt es uns?', cue: [SAND, PAIL], right: CUP, wrong: [RULER, LENS] },
    ] },
    x7lens: { lead: 'Schau dir ein Blatt oder einen Käfer mit der Lupe an. Male groß, was du siehst!', accept: 'jedes große Bild von einem Blatt oder einem Käfer, durch die Lupe angeschaut' },
    x7bal: { lead: 'Leg zwei Dinge auf die Waage. Male sie. Kreise das Ding ein, das nach unten gegangen ist.', accept: 'die zwei Dinge, die das Kind auf die Waage gelegt hat, gemalt, und das schwerere (die Seite, die nach unten ging) eingekreist' },
    draw: { frames: [{ prompt: 'Such dir ein Werkzeug aus. Probier es an etwas in unserem Raum aus. Male, was du herausgefunden hast.', caption: 'Ein Erwachsener schreibt auf, was du herausgefunden hast:', accept: 'jedes Bild von einem Werkzeug an einem echten Ding, und was das Kind herausgefunden hat (größer, schwerer, länger, wie viel), erzählt', h: 110 }] },
  },
};

/* ================================================================ tx7b (data/curr-en/tx7b.js) */
/* the magnet's things (a magnet pulls iron and steel); the drawings keep their names, the text after «=» is German */
const MAGNET_DE = [
  ['ein Nagel', 0, 'tools/nail'], ['eine Büroklammer', 0, 'tx7b:paper-clip=eine Büroklammer'], ['eine Sicherheitsnadel', 0, 'tx7b:safety-pin=eine Sicherheitsnadel'],
  ['eine Haarklemme', 0, 'tx7b:bobby-pin=eine Haarklemme'], ['eine Schraube', 0, 'tx7b:screw=eine Schraube'],
  ['ein Wachsmalstift', 1, 'classroom/crayon'], ['ein Radiergummi', 1, 'classroom/eraser'], ['ein Ball', 1, 'toys/ball'], ['ein Teddy', 1, 'toys/teddy_bear'],
  ['eine Feder', 1, 'easter/feather'], ['ein Blatt', 1, 'miscellaneous/leaf'], ['Bauklötze', 1, 'toys/blocks'], ['ein Apfel', 1, 'fruits/apple'],
  ['ein Buch', 1, 'classroom/book'], ['ein Kissen', 1, 'around the house/pillow'],
];
const BRIGHT_DE = 'tx7b:light-bright=das helle Zimmer', DIM_DE = 'tx7b:light-dim=das dämmrige Zimmer', DARK_DE = 'tx7b:light-dark=der dunkle Schrank';
/* K-982's level-1 pictures, each named as the key says it (der Berg, der See …: the review of 2026-12-16 found «→ lake» on the
 * adults' page when a picture had no German name) */
const MOUNTAIN = 'camping/mountain=der Berg', HILL = 'tx7b:hill=der Hügel', LAKE = 'camping/lake=der See', ISLAND = 'beach/island=die Insel',
  RIVER = 'camping/river=der Fluss', OCEAN = 'tx7b:ocean=das Meer', PLAIN = 'tx7b:plain=die Ebene';
const TX7B = {
  /* K-897 Was zieht der Magnet an? */
  'K-897': {
    lines: L('BG.8.3.3 GR.3.2.3.2 SBP.2.5.3.3'),
    teach: 'Einen Magneten und eine Schale mit echten Dingen mitbringen: ein Stahlnagel, Büroklammern aus Stahl, eine Sicherheitsnadel, eine Haarklemme, eine Schraube, ein Wachsmalstift, ein Radiergummi, ein Ball, ein Holzklotz und eine Feder. Den Kasten vorlesen und die Kinder den Magneten ausprobieren lassen. Stufe 1: Das Kind vermutet, ob der Magnet jedes Ding anzieht, und kreist ja oder nein ein; dann die Vermutungen gemeinsam prüfen. Stufe 2: Das Kind kreist zuerst seine Vermutung ein, dann wird jedes Ding mit dem Magneten geprüft, und das Kind kreist ein, was passiert ist. Stufe 3: zwei Stabmagnete zeigen; die Kinder spüren, wie gleiche Enden sich abstoßen und verschiedene Enden sich anziehen; dann jede Zeile vorlesen.',
    note: 'Nägel, Büroklammern und Nadeln aus Stahl benutzen. 1-, 2- und 5-Cent-Münzen zieht ein Magnet an (unter dem Kupfer ist Stahl), 10-, 20- und 50-Cent- sowie Euro-Münzen nicht. Schlüssel aus Messing und viele Löffel aus Edelstahl zieht er auch nicht an: ausprobieren! Bei Stabmagneten für Kinder ist der Nordpol meist rot und der Südpol meist grün.',
    plan: { 1: ['learn', 'sort:6'], 2: ['x7bgt:8'], 3: ['learn2', 'x7bpoles:4', 'draw'] },
    learn: { title: 'Was zieht ein Magnet an?', pic: 'tx7b:magnet=ein Magnet', lines: ['Ein Magnet zieht Dinge aus Eisen oder Stahl an, zum Beispiel einen Nagel oder eine Büroklammer.', 'Ein Magnet zieht kein Holz, kein Plastik, kein Papier, keinen Stoff und kein Gummi an.', 'Erst vermuten. Dann mit einem echten Magneten ausprobieren!'] },
    sort: { lead: 'Zieht der Magnet es an? Kreise „ja“ oder „nein“ ein.', cols: ['ja', 'nein'], chips: true, cards: MAGNET_DE },
    x7bgt: { lead: 'Zieht der Magnet es an? Kreise zuerst deine Vermutung ein. Probier es dann mit einem Magneten aus und kreise ein, was passiert ist.', cards: 'sort' },
    learn2: { title: 'Zwei Magnete', lines: ['Ein Stabmagnet hat zwei Enden: N und S.', 'Zwei gleiche Enden stoßen sich ab: N und N oder S und S.', 'Zwei verschiedene Enden ziehen sich an: N und S.'] },
    x7bpoles: { lead: 'Schau dir die zwei Enden an, die zueinander zeigen. Stoßen sich die Magnete ab, oder ziehen sie sich an? Kreise ein.' },
    draw: { frames: [
      { h: 170, prompt: 'Ein paar Büroklammern sind in den Sand gefallen. Male, wie ein Magnet sie herausholen kann. Erzähl davon.', accept: 'ein Magnet über dem Sand oder im Sand, an dem die Büroklammern hängen (der Magnet zieht die Stahlklammern an; der Sand bleibt liegen)' },
      { h: 170, prompt: 'Ein Nagel ist ins hohe Gras gefallen. Male, wie ein Magnet ihn aufheben kann. Erzähl davon.', accept: 'ein Magnet nah am Gras, an dem der Nagel hängt (der Magnet zieht den Stahlnagel an; das Gras nicht)' },
    ] },
  },

  /* K-898 Licht hilft uns sehen. */
  'K-898': {
    lines: L('BG.8.3.3 SBP.2.5.3.1'),
    teach: 'Einen Teddy erst an ein sonniges Fenster setzen, dann in eine dämmrige Ecke, dann in einen Schrank mit geschlossener Tür: „Was siehst du? Was ist mit seinen Farben passiert?“ Den Kasten und jede Frage vorlesen. Stufe 1: Das Kind kreist das Bild ein, das Sie nennen. Stufe 2: Das Kind schaut den Teddy in jedem Raum an und kreist ein, wie er aussieht; dann kreist es ein, ob jedes Ding Licht gibt. Stufe 3: mehr Dinge, die Licht geben oder nicht, dann ein Bild davon, was eine Taschenlampe in einem dunklen Zelt sehen lässt.',
    note: 'Die drei Räume zeigen denselben Teddy: in hellem Licht, in wenig Licht und ganz ohne Licht. Das letzte Bild soll schwarz aussehen: Ohne Licht können wir den Teddy nicht sehen.',
    plan: { 1: ['learn', 'pick:3'], 2: ['x7bpicrow:3', 'sort:4'], 3: ['sort:5', 'draw'] },
    learn: { title: 'Licht hilft uns sehen', pic: BRIGHT_DE, lines: ['Wir sehen Dinge nur, wenn es Licht gibt.', 'In hellem Licht leuchten die Farben.', 'In wenig Licht sehen die Dinge grau aus und sind schwer zu erkennen.', 'Im Dunkeln sehen wir gar nichts.'] },
    pick: {
      say: true, size: 92, lead: 'Hör gut zu. Kreise das richtige Bild ein.',
      items: [
        { q: 'Auf welchem Bild siehst du den Teddy am besten?', right: BRIGHT_DE, wrong: [DIM_DE, DARK_DE], g: 'best' },
        { q: 'Auf welchem Bild siehst du den Teddy gar nicht?', right: DARK_DE, wrong: [BRIGHT_DE, DIM_DE], g: 'none' },
        { q: 'Auf welchem Bild sieht der Teddy grau aus und ist schwer zu erkennen?', right: DIM_DE, wrong: [BRIGHT_DE, DARK_DE], g: 'gray' },
        { q: 'Welcher Raum hat das meiste Licht?', right: BRIGHT_DE, wrong: [DIM_DE, DARK_DE], g: 'most' },
        { q: 'Welcher Raum hat gar kein Licht?', right: DARK_DE, wrong: [BRIGHT_DE, DIM_DE], g: 'nolight' },
        { q: 'Welcher Raum hat nur ein bisschen Licht?', right: DIM_DE, wrong: [BRIGHT_DE, DARK_DE], g: 'little' },
      ],
    },
    x7bpicrow: { lead: 'Schau dir den Teddy in jedem Raum an. Hör dir die drei Antworten an. Kreise ein, wie der Teddy aussieht.', size: 120, across: true, opts: ['bunte Farben', 'grau und blass', 'Ich sehe ihn nicht.'],
      items: [{ pic: BRIGHT_DE, right: 'bunte Farben' }, { pic: DIM_DE, right: 'grau und blass' }, { pic: DARK_DE, right: 'Ich sehe ihn nicht.' }] },
    sort: {
      lead: 'Gibt es Licht? Kreise „gibt Licht“ oder „kein Licht“ ein.', cols: ['gibt Licht', 'kein Licht'], chips: true,
      cards: [['die Sonne', 0, 'weather/sun'], ['eine Lampe', 0, 'around the house/lamp'], ['eine Taschenlampe', 0, 'camping/flashlight'], ['eine Kerze', 0, 'christmas/candle'], ['eine Laterne', 0, 'camping/lantern'],
        ['ein Ball', 1, 'toys/ball'], ['ein Buch', 1, 'classroom/book'], ['ein Apfel', 1, 'fruits/apple'], ['Bauklötze', 1, 'toys/blocks'], ['ein Kissen', 1, 'around the house/pillow'], ['ein Schuh', 1, 'clothing/shoe']],
    },
    draw: { frames: [
      { h: 150, prompt: 'Es ist Nacht in einem dunklen Zelt. Male, was du siehst, wenn du die Taschenlampe anmachst. Erzähl, warum du es sehen kannst.', accept: 'das Licht der Taschenlampe und was es zeigt (ein Schlafsack, ein Teddy, ein Freund); das Kind sagt, dass wir es sehen, weil die Taschenlampe Licht gibt' },
      { h: 150, prompt: 'In einem dunklen Zimmer geht das Licht aus. Male, was dir hilft, wieder zu sehen. Erzähl, warum.', accept: 'etwas, das Licht gibt (eine Taschenlampe, eine Lampe, eine Laterne, die Sonne durchs Fenster); das Kind sagt, dass wir nur sehen, wenn es Licht gibt' },
    ] },
  },

  /* K-900 Ein Problem lösen in sechs Schritten. Kita instead of school: the Igelgruppe, the garden, the washbasin before
   * lunch (no water fountain); level 3 (a grade 2 lesson in English): the adult writes what the children say. */
  'K-900': {
    lines: L('BG.4.3.1 BG.6.4.3 SBP.2.2.3.1'),
    teach: 'Die sechs Schritte an einem echten Problem der Gruppe üben: 1. Das Problem benennen. 2. Mehr herausfinden. 3. Ideen sammeln. 4. Überlegen: Was ist gut und was ist schlecht an jeder Idee? 5. Eine Idee aussuchen und ausprobieren. 6. Prüfen: Hat es geklappt? Stufe 1: die Geschichte und die Frage vorlesen; das Kind kreist das Problem ein und nummeriert dann die sechs Schritte. Stufe 2: die Geschichte und ihre drei Ideen vorlesen; bei jeder Karte kreist das Kind die Idee ein, um die es geht, und malt dann, wie die Gruppe eine Idee ausprobiert und prüft. Stufe 3: die Geschichte vorlesen; die Kinder sagen die sechs Schritte, und ein Erwachsener schreibt ihre Worte auf.',
    plan: { 1: ['text:1', 'order'], 2: ['x7bopt:4', 'draw'], 3: ['text:0', 'frame'] },
    text: {
      texts: [
        { title: 'Ein Ball für alle', lines: ['Zwanzig Kinder aus der Igelgruppe wollen im Garten spielen.', 'Aber die Gruppe hat nur einen Ball.', 'Alle wollen ihn haben, und manche Kinder sind traurig.'],
          qs: [{ s: 'Was ist das Problem?', right: 'nur ein Ball', wrong: ['ein Regentag im Garten', 'ein verlorener Schuh'], ev: 'nur einen Ball' }] },
        { title: 'Das schmutzige Aquarium', lines: ['Das Wasser im Aquarium der Gruppe ist grün und trüb.', 'Die Fische verstecken sich, und die Kinder können sie nicht sehen.'],
          qs: [{ s: 'Was ist das Problem?', right: 'ein schmutziges Aquarium', wrong: ['große Fische', 'kein Futter für die Fische'], ev: 'grün und trüb' }] },
        { title: 'Die lange Schlange', lines: ['Vor dem Mittagessen wollen alle Hände waschen.', 'Zwanzig Kinder warten in einer langen Schlange am Waschbecken.', 'Manche Kinder kommen zu spät zum Essen.'],
          qs: [{ s: 'Was ist das Problem?', right: 'eine lange Schlange', wrong: ['kaltes Wasser', 'ein kurzes Essen'], ev: 'einer langen Schlange' }] },
      ],
    },
    order: { lists: [{ head: 'Was kommt zuerst?', what: 'Schritte',
      steps: ['Das Problem benennen.', 'Mehr herausfinden.', 'Ideen sammeln.', 'Überlegen: Was ist gut und was ist schlecht an jeder Idee?', 'Eine Idee aussuchen und ausprobieren.', 'Prüfen: Hat es geklappt?'],
      pics: ['tx7b:step-problem=ein Fragezeichen', 'tx7b:step-find=eine Lupe', 'tx7b:step-ideas=eine Glühbirne', 'tx7b:step-weigh=eine Waage', 'tx7b:step-try=eine ausgesuchte Idee', 'tx7b:step-check=eine Liste mit Haken'] }] },
    x7bopt: {
      lead: 'Die Geschichte und die drei Ideen werden vorgelesen. Hör dir jede Karte an. Um welche Idee geht es? Kreise ein.',
      stories: [
        { title: 'Ein Ball für alle', lines: ['Die Igelgruppe hat zwanzig Kinder und nur einen Ball.', 'Die Gruppe sammelt drei Ideen.'], opts: ['abwechseln', 'ein Spiel für alle', 'Bälle von zu Hause'],
          rows: [
            { s: 'Gut: Jedes Kind hat den Ball eine Weile.', right: 0 }, { s: 'Schlecht: Die meisten Kinder warten lange.', right: 0 },
            { s: 'Gut: Zwanzig Kinder spielen zusammen ein Spiel.', right: 1 }, { s: 'Schlecht: Manche Kinder mögen das Spiel nicht.', right: 1 },
            { s: 'Gut: Es gibt viele Bälle zum Spielen.', right: 2 }, { s: 'Schlecht: Ein Ball von zu Hause kann verloren gehen.', right: 2 },
          ] },
        { title: 'Das schmutzige Aquarium', lines: ['Das Wasser im Aquarium der Gruppe ist grün und trüb.', 'Die Gruppe sammelt drei Ideen.'], opts: ['jede Woche putzen', 'weniger füttern', 'Expertin fragen'],
          rows: [
            { s: 'Gut: Das schmutzige Wasser kommt raus.', right: 0 }, { s: 'Schlecht: Es dauert jede Woche lange.', right: 0 },
            { s: 'Gut: Weniger altes Futter sinkt nach unten.', right: 1 }, { s: 'Schlecht: Die Fische haben vielleicht Hunger.', right: 1 },
            { s: 'Gut: Eine Expertin weiß viel über Fische.', right: 2 }, { s: 'Schlecht: Wir müssen tagelang warten, bis sie kommt.', right: 2 },
          ] },
        { title: 'Die lange Schlange', lines: ['Vor dem Mittagessen warten zwanzig Kinder in einer langen Schlange am Waschbecken.', 'Die Gruppe sammelt drei Ideen.'], opts: ['tischweise gehen', 'beim Warten singen', 'ein zweites Waschbecken'],
          rows: [
            { s: 'Gut: Jeder Tisch weiß, wann er dran ist.', right: 0 }, { s: 'Schlecht: Der letzte Tisch wartet trotzdem.', right: 0 },
            { s: 'Gut: Das Warten macht mehr Spaß.', right: 1 }, { s: 'Schlecht: Die Schlange wird nicht kürzer.', right: 1 },
            { s: 'Gut: Zwei Kinder können gleichzeitig Hände waschen.', right: 2 }, { s: 'Schlecht: Ein neues Waschbecken kostet viel Geld.', right: 2 },
          ] },
      ],
    },
    draw: { frames: [
      { h: 100, prompt: 'Welche Idee würdest du aussuchen? Male, wie die Gruppe sie ausprobiert. Male dann, wie ihr prüft, ob es geklappt hat.', accept: 'eine der drei Ideen beim Ausprobieren, mit einer passenden Prüfung (alle durften spielen; das Wasser blieb klar; niemand kam zu spät zum Essen)' },
    ] },
    frame: { frames: [
      { title: 'Ein Problem in sechs Schritten lösen (ein Erwachsener schreibt)', fields: ['1. Das Problem:', '2. Was wir herausgefunden haben:', { label: '3 und 4. Drei Ideen, jede mit etwas Gutem und etwas Schlechtem:', rows: 3 }, '5. Wir haben ausgesucht:', '6. Wir merken, dass es geklappt hat, wenn:'],
        accept: 'das Problem der Geschichte; eine Sache, die die Gruppe herausfinden kann (wie viele Kinder, wie oft, was das Aquarium braucht); drei Ideen, jede mit etwas Gutem und etwas Schlechtem; eine ausgesuchte Idee; eine Prüfung, ob es geklappt hat' },
    ] },
  },

  /* K-901 Keime verbreiten sich, Keime stoppen. Vaccines are given by the Kinderärztin or Kinderarzt. */
  'K-901': {
    lines: L('BG.3.5.5 GR.3.2.6.5'),
    teach: 'Ein wenig Glitzer auf die eigene Hand streuen und einem Kind die Hand geben: Der Glitzer verbreitet sich wie Keime. Dann mit Wasser und Seife abwaschen. Den Kasten und jede Karte vorlesen. Stufe 1: Das Kind kreist bei jeder Karte „stoppt Keime“ oder „verbreitet Keime“ ein (auf jedem Blatt ist eine Karte das Impfen). Stufe 2: vorlesen, wie sich die Keime verbreiten; das Kind kreist die Gewohnheit ein, die sie stoppt, und malt dann eine. Stufe 3: über das Impfen sprechen (eine Impfung hilft dem Körper, manche Keime zu bekämpfen, bevor wir krank werden; die Kinderärztin oder der Kinderarzt impft), dann jeden Satz vorlesen; das Kind kreist „stimmt“ oder „stimmt nicht“ ein.',
    note: 'Manche Kinder dürfen aus gesundheitlichen Gründen nicht alle Impfungen bekommen. Nie ein Kind fragen, welche Impfungen es hat; darüber sprechen, warum Impfungen allen helfen.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:6'], 2: ['match:3', 'draw'], 3: ['learn3', 'choose:6'] },
    learn: { title: 'Keime verbreiten sich, Keime stoppen', lines: ['Keime sind zu klein, um sie zu sehen. Manche Keime machen uns krank.', 'Keime kommen auf die Hände, fliegen beim Niesen und Husten und sitzen an Bechern, aus denen mehrere trinken.', 'Hände waschen, in die Armbeuge husten und die eigenen Sachen benutzen stoppt sie. Impfungen helfen auch.'] },
    sort: {
      lead: 'Stoppt es Keime, oder verbreitet es Keime? Kreise ein.', cols: ['stoppt Keime', 'verbreitet Keime'], chips: true,
      pin: 'Ich werde bei der Kinderärztin geimpft.',
      cards: [
        ['Vor dem Frühstück Hände waschen, mit Wasser und Seife', 0, 'around the house/faucet'], ['Nach der Toilette die Hände nicht waschen', 1, 'around the house/faucet'],
        ['Aus meinem eigenen Becher trinken', 0, 'kitchen tools/cup'], ['Mit einem Freund aus einem Becher trinken', 1, 'kitchen tools/cup'],
        ['Meine eigene Zahnbürste benutzen', 0, 'around the house/toothbrush'], ['Die Zahnbürste von meinem Bruder benutzen', 1, 'around the house/toothbrush'],
        ['Die Nase putzen und das Taschentuch wegwerfen', 0, 'hospital/tissue'], ['Ein benutztes Taschentuch auf dem Tisch liegen lassen', 1, 'hospital/tissue'],
        ['Erst Hände waschen, dann einen Apfel essen', 0, 'fruits/apple'], ['Mit schmutzigen Händen einen Apfel essen', 1, 'fruits/apple'],
        ['Ich werde bei der Kinderärztin geimpft.', 0, 'tx7b:vaccine-arm=ein Arm mit Pflaster nach dem Impfen'],
      ],
    },
    match: {
      lead: 'Hör zu, wie sich die Keime verbreiten. Kreise die Gewohnheit ein, die sie stoppt.',
      items: [
        { a: 'Keime von der Toilette bleiben an deinen Händen.', b: 'Hände waschen', also: [] },
        { a: 'Keime kommen von einem Mund zum anderen, wenn zwei aus einem Becher trinken.', b: 'den eigenen Becher benutzen', also: [] },
        { a: 'Beim Husten fliegen Keime auf die Menschen in deiner Nähe.', b: 'in die Armbeuge husten', also: ['zu Hause bleiben, wenn man krank ist'] },
        { a: 'Ein benutztes Taschentuch auf dem Tisch ist voller Keime.', b: 'Taschentücher wegwerfen', also: ['Hände waschen'] },
        { a: 'Keime an einer Zahnbürste kommen von einem Mund zum anderen.', b: 'die eigene Zahnbürste benutzen', also: [] },
      ],
      extra: ['zu Hause bleiben, wenn man krank ist'],
    },
    draw: { frames: [
      { h: 130, prompt: 'Male dich, wie du etwas machst, das Keime stoppt. Erzähl einem anderen Kind, wie es hilft.', accept: 'eine Gewohnheit, die Keime stoppt (Hände mit Seife waschen, in die Armbeuge oder ein Taschentuch husten oder niesen, Taschentücher wegwerfen, den eigenen Becher oder die eigene Zahnbürste benutzen, zu Hause bleiben, wenn man krank ist)' },
    ] },
    learn3: { title: 'Impfen hilft', lines: ['Eine Impfung hilft deinem Körper zu lernen, manche Keime zu bekämpfen, bevor du krank wirst.', 'Die Kinderärztin oder der Kinderarzt impft.', 'Wenn viele Menschen geimpft sind, verbreiten sich diese Keime weniger. So bleiben auch Freunde und Familie gesund.'] },
    choose: {
      lead: 'Stimmt das? Hör zu und kreise „stimmt“ oder „stimmt nicht“ ein.',
      items: [
        { s: 'Eine Impfung hilft deinem Körper, manche Keime zu bekämpfen.', right: 'stimmt', wrong: ['stimmt nicht'] },
        { s: 'Die Kinderärztin oder der Kinderarzt impft.', right: 'stimmt', wrong: ['stimmt nicht'] },
        { s: 'Impfungen helfen, dass auch Freunde und Familie gesund bleiben.', right: 'stimmt', wrong: ['stimmt nicht'] },
        { s: 'Manche Impfungen bekommen Babys, manche größere Kinder.', right: 'stimmt', wrong: ['stimmt nicht'] },
        { s: 'Eine Impfung ist eine Süßigkeit.', right: 'stimmt nicht', wrong: ['stimmt'] },
        { s: 'Nach einer Impfung musst du dir nie mehr die Hände waschen.', right: 'stimmt nicht', wrong: ['stimmt'] },
        { s: 'Eine Impfung bekommst du von einem Freund im Garten.', right: 'stimmt nicht', wrong: ['stimmt'] },
        { s: 'Impfungen gibt es nur für Erwachsene.', right: 'stimmt nicht', wrong: ['stimmt'] },
      ],
    },
  },

  /* K-902 Scharf und spitz: Das kann wehtun. A Kita uses a knife with an adult (cutting fruit, the workshop). */
  'K-902': {
    lines: L('BG.3.4.1 SBP.2.1.3.3'),
    teach: 'Aus sicherem Abstand, in den eigenen Händen, ein Messer, eine Kinderschere und einen Schraubenzieher zeigen. Darüber sprechen, warum Kinder Messer, Sägen und andere scharfe oder spitze Werkzeuge nur benutzen, wenn ein Erwachsener dabei ist und es erlaubt (zum Beispiel beim Obstschneiden oder in der Werkstatt), und wie wir die Schere benutzen: nur, wenn die Erzieherin es erlaubt, und geschlossen getragen, mit der Spitze nach unten. Den Kasten und jede Karte vorlesen. Stufe 1: Das Kind kreist bei jedem Bild „kann wehtun“ oder „sicher“ ein. Stufe 2: Das Kind kreist ein, wie jedes Ding wehtun kann. Stufe 3: Das Kind kreist das lachende Gesicht ein, wenn es sicher ist, und das traurige, wenn nicht; dann malt es ein gefährliches Ding und erzählt, wie es wehtun kann.',
    plan: { 1: ['learn', 'sort:6'], 2: ['choose:6'], 3: ['sort2:6', 'draw'] },
    learn: { title: 'Manches kann wehtun', lines: ['Messer und Sägen sind scharf: Sie können schneiden.', 'Ein Schraubenzieher und ein Nagel sind spitz: Sie können stechen.', 'Findest du ein Messer oder eine Säge, fass es nicht an: Sag es einem Erwachsenen.', 'Benutz die Schere nur, wenn die Erzieherin es erlaubt. Trag sie geschlossen, mit der Spitze nach unten.'] },
    sort: {
      lead: 'Kann es dir wehtun? Kreise „kann wehtun“ oder „sicher“ ein.', cols: ['kann wehtun', 'sicher'], chips: true,
      cards: [['ein Messer', 0, 'kitchen tools/knife'], ['eine Schere', 0, 'classroom/scissors'], ['ein Schraubenzieher', 0, 'tools/screwdriver'], ['eine Säge', 0, 'tools/handsaw'], ['Scherben', 0, 'tx7b:broken-glass=Scherben'], ['ein Nagel', 0, 'tools/nail'],
        ['ein Teddy', 1, 'toys/teddy_bear'], ['ein Buch', 1, 'classroom/book'], ['ein Ball', 1, 'toys/ball'], ['ein Kissen', 1, 'around the house/pillow'], ['ein Wachsmalstift', 1, 'classroom/crayon'], ['eine Feder', 1, 'easter/feather']],
    },
    choose: {
      lead: 'Hör zu. Wie kann es dir wehtun? Kreise ein.',
      items: [
        { s: 'ein Messer', pic: 'kitchen tools/knife', right: 'schneiden', wrong: ['verbrennen', 'schlagen'], g: 'knife' },
        { s: 'eine Schere', pic: 'classroom/scissors', right: 'schneiden', wrong: ['verbrennen', 'schlagen'], g: 'scissors' },
        { s: 'eine Säge', pic: 'tools/handsaw', right: 'schneiden', wrong: ['verbrennen', 'schlagen'], g: 'saw' },
        { s: 'Scherben', pic: 'tx7b:broken-glass=Scherben', right: 'schneiden', wrong: ['verbrennen', 'schlagen'], g: 'glass' },
        { s: 'ein Schraubenzieher', pic: 'tools/screwdriver', right: 'stechen', wrong: ['verbrennen', 'schlagen'], g: 'screwdriver' },
        { s: 'ein Nagel', pic: 'tools/nail', right: 'stechen', wrong: ['verbrennen', 'schlagen'], g: 'nail' },
        { s: 'ein Hammer', pic: 'tools/hammer', right: 'schlagen', wrong: ['verbrennen', 'schneiden'], g: 'hammer' },
        { s: 'ein heißes Bügeleisen', pic: 'around the house/iron', right: 'verbrennen', wrong: ['schneiden', 'stechen'], g: 'iron' },
        { s: 'eine Kerzenflamme', pic: 'christmas/candle', right: 'verbrennen', wrong: ['schneiden', 'schlagen'], g: 'candle' },
      ],
    },
    sort2: {
      lead: 'Ist es sicher? Kreise das lachende oder das traurige Gesicht ein.', cols: ['sicher', 'nicht sicher'],
      cards: [
        ['Trag die Schere geschlossen, mit der Spitze nach unten.', 0, 'classroom/scissors'], ['Renn mit einer offenen Schere.', 1, 'classroom/scissors'],
        ['Benutz ein Messer nur, wenn ein Erwachsener dabei ist.', 0, 'kitchen tools/knife'], ['Spiel mit einem scharfen Messer.', 1, 'kitchen tools/knife'],
        ['Sag einem Erwachsenen, dass da Scherben liegen.', 0, 'tx7b:broken-glass=Scherben'], ['Heb Scherben mit den Händen auf.', 1, 'tx7b:broken-glass=Scherben'],
        ['Lass den Schraubenzieher für einen Erwachsenen im Werkzeugkasten.', 0, 'tools/screwdriver'], ['Spiel mit einem Schraubenzieher wie mit einem Spielzeug.', 1, 'tools/screwdriver'],
        ['Bleib weg von einem heißen Bügeleisen.', 0, 'around the house/iron'], ['Fass das Bügeleisen an, um zu fühlen, ob es heiß ist.', 1, 'around the house/iron'],
      ],
    },
    draw: { frames: [
      { h: 145, prompt: 'Male etwas, das du nur zusammen mit einem Erwachsenen benutzen darfst. Erzähl, wie es wehtun kann.', accept: 'ein gefährliches Ding, das ein Kind nur zusammen mit einem Erwachsenen benutzt (Messer, Säge, Schraubenzieher, Hammer, heißes Bügeleisen; Scherben hebt nur ein Erwachsener auf) und eine richtige Art, wie es wehtun kann (schneiden, stechen, schlagen, verbrennen)' },
    ] },
  },

  /* K-982 Wie ist es hier? Land, Wasser und Wetter: the German-only twin of K-899, whose level 3 compares two towns in
   * Texas (a desert town with cactus, a beach town with palm trees). Here: two places in Germany, by the sea (the
   * lighthouse, as on the North Sea) and in the mountains (a snowy peak, as in the Alps). */
  'K-982': {
    lines: L('BG.8.1.1 GR.3.2.3.1 SBP.2.5.3.1'),
    teach: 'Fotos von einem Berg, einem Hügel, einem Fluss, einem See, einer Insel und dem Meer zeigen und darüber sprechen, wie jedes aussieht. Den Kasten vorlesen. Stufe 1: jede Frage von der Seite für die Erwachsenen vorlesen; das Kind kreist das Bild ein, das Sie nennen. Stufe 2: jede Karte vorlesen; das Kind kreist Land oder Wasser ein, dann Wetter oder etwas, das wir nutzen. Stufe 3: über zwei Orte in Deutschland sprechen (ein Ort am Meer, wie an der Nordsee oder Ostsee, und ein Ort in den Bergen, wie in den Alpen), dann jede Frage vorlesen; das Kind kreist den Ort ein und malt etwas über den Ort, an dem es wohnt.',
    note: 'Bäume, Steine, Erde und Wasser sind Dinge aus der Natur, die Menschen nutzen. Eine Insel ist Land mit Wasser rundherum, deshalb steht sie nicht auf den Land-oder-Wasser-Karten.',
    plan: { 1: ['learn', 'pick:4'], 2: ['sort:4', 'sort2:4'], 3: ['x7btwo', 'choose:3', 'draw'] },
    learn: { title: 'Land und Wasser', lines: ['Ein Berg ist sehr hohes Land. Ein Hügel ist niedriges, rundes Land.', 'Ein Fluss ist Wasser, das fließt. Ein See hat Land rundherum.', 'Eine Insel ist Land mit Wasser rundherum.', 'Das Meer ist sehr viel Salzwasser.'] },
    pick: {
      say: true, size: 76, lead: 'Hör gut zu. Kreise das Bild ein.',
      items: [
        { q: 'Kreise den Berg ein.', right: MOUNTAIN, wrong: [HILL, LAKE, ISLAND], g: 'mountain' },
        { q: 'Kreise den Hügel ein.', right: HILL, wrong: [RIVER, OCEAN, LAKE], g: 'hill' },
        { q: 'Kreise den Fluss ein.', right: RIVER, wrong: [MOUNTAIN, HILL, ISLAND], g: 'river' },
        { q: 'Kreise den See ein.', right: LAKE, wrong: [MOUNTAIN, HILL, PLAIN], g: 'lake' },
        { q: 'Kreise die Insel ein.', right: ISLAND, wrong: [MOUNTAIN, RIVER, PLAIN], g: 'island' },
        { q: 'Kreise das Meer ein.', right: OCEAN, wrong: [MOUNTAIN, HILL, PLAIN], g: 'ocean' },
      ],
    },
    sort: { lead: 'Ist es Land oder Wasser? Kreise „Land“ oder „Wasser“ ein.', cols: ['Land', 'Wasser'], chips: true,
      cards: [['ein Berg', 0, 'camping/mountain'], ['ein Hügel', 0, 'tx7b:hill=ein Hügel'], ['eine Ebene', 0, 'tx7b:plain=eine Ebene'], ['ein See', 1, 'camping/lake'], ['ein Fluss', 1, 'camping/river'], ['das Meer', 1, 'tx7b:ocean=das Meer'], ['ein Teich', 1, 'tx7b:pond=ein Teich']] },
    sort2: { lead: 'Ist es Wetter, oder ist es etwas aus der Natur, das wir nutzen? Kreise ein.', cols: ['Wetter', 'nutzen wir'], chips: true,
      cards: [['sonnig', 0, 'weather/sunny'], ['windig', 0, 'tx7b:windy=ein windiger Tag'], ['ein Gewitter', 0, 'weather/stormy'], ['bewölkt', 0, 'weather/cloudy'],
        ['Bäume', 1, 'tree/oak'], ['Steine', 1, 'camping/rock'], ['Erde', 1, 'tx7b:soil=Erde'], ['Wasser zum Trinken', 1, 'camping/water']] },
    x7btwo: { title: 'Zwei Orte in Deutschland', size: 152, pics: ['beach/lighthouse', 'camping/mountain'], names: ['am Meer', 'in den Bergen'] },
    choose: {
      lead: 'Hör dir jede Frage an. Kreise den Ort ein.',
      items: [
        { s: 'Wo gibt es Wellen und Strand?', right: 'am Meer', wrong: ['in den Bergen'], g: 'waves' },
        { s: 'Wo fährst du mit einer Seilbahn nach oben?', right: 'in den Bergen', wrong: ['am Meer'], g: 'snow' },
        { s: 'Wo steht ein Leuchtturm, der den Schiffen den Weg zeigt?', right: 'am Meer', wrong: ['in den Bergen'], g: 'lighthouse' },
        { s: 'Wo kannst du im Winter Ski fahren?', right: 'in den Bergen', wrong: ['am Meer'], g: 'ski' },
        { s: 'Wo kannst du Muscheln sammeln?', right: 'am Meer', wrong: ['in den Bergen'], g: 'shells' },
        { s: 'Wo siehst du Kühe auf steilen Almwiesen?', right: 'in den Bergen', wrong: ['am Meer'], g: 'hike' },
      ],
    },
    draw: { frames: [
      { h: 100, prompt: 'Male etwas, das es bei dir im Ort gibt: Land, Wasser oder Wetter. Erzähl einem anderen Kind davon.', accept: 'etwas Echtes aus dem eigenen Ort: Land, Wasser oder Wetter (ein Hügel, ein Fluss, ein See, das Meer, Regen, Sonne); das Kind benennt es' },
      { h: 100, prompt: 'Male das Wetter heute bei dir im Ort. Erzähl einem anderen Kind davon.', accept: 'das Wetter des Tages (Sonne, Wolken, Regen, Wind, Schnee), vom Kind benannt' },
    ] },
  },
};

module.exports = { TX1, TX2, TX3, TX5, TX7A, TX7B, L };
