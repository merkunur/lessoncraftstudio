/**
 * Batch DE-SU-C (German Sachunterricht Klasse 2 additions, G5c, 2026-12-17): the German bank entries of the bank-driven
 * English types (the curr-en batches tx1, tx2, tx3, tx7b) made German for the Klasse-2 Sachunterricht year, and of their
 * German-only twins (G2-910 upward). Each entry has the SHAPE of the English entry (data/curr-en/<batch>.js), so the
 * factory builds the German page from it unchanged (types/_shared/su-de-k-german.js puts it in the factory's bank for one
 * German build). Pictures are the English entry's library pictures unless a note says why one was changed or dropped.
 * German as a Grundschule writes it in Klasse 2 (du-form to the child, short sentences). Facts as in Germany: Notruf 112,
 * Ernährungskreis der DGE, Euro, Grad Celsius, Kinderarzt, Borreliose and FSME, Schutzkonzept, Klassenrat.
 * `lines` names the German Lehrplan lines of the Stunde (frontend/content/units/lists/de-sachunterricht-add.json).
 */
'use strict';
/** the Lehrplan references a teacher can look up (review DE-SU-C: no internal ids on the teacher page): each code of the
 * curriculum graph (frontend/content/curricula de-by, de-nw, de-sn) as its Land and its Lernbereich or Bereich */
const LP = {"SU.2.1.s1":["nw","Bereich Körper und Gesundheit – Körper und gesunde Lebensführung"],
  "SU.1-2.2.1.1":["sn","Lernbereich 2: Mein Körper und meine Gesundheit"],
  "SU.1-2.2.5.1":["sn","Lernbereich 2: Mein Körper und meine Gesundheit"],
  "HSU1/2.2.1.4":["by","Lernbereich 2: Körper und Gesundheit"],
  "SU.1-2.2.1.2":["sn","Lernbereich 2: Mein Körper und meine Gesundheit"],
  "HSU1/2.2.1.5":["by","Lernbereich 2: Körper und Gesundheit"],
  "SU.2.1.s2":["nw","Bereich Körper und Gesundheit – Körper und gesunde Lebensführung"],
  "SU.1.3.s1":["nw","Bereich Demokratie und Gesellschaft – Leben in Vielfalt"],
  "HSU1/2.2.2.1":["by","Lernbereich 2: Körper und Gesundheit"],
  "SU.1.1.s1":["nw","Bereich Demokratie und Gesellschaft – Zusammenleben in der Klasse, in der Schule und in der Gesellschaft"],
  "HSU1/2.1.1.1":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "HSU1/2.1.1.2":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "HSU1/2.1.1.i1":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "SU.1-2.2.3.2":["sn","Lernbereich 2: Mein Körper und meine Gesundheit"],
  "SU.2.2.s1":["nw","Bereich Körper und Gesundheit – Körper und Entwicklung"],
  "HSU1/2.1.2.1":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "HSU1/2.4.1.3":["by","Lernbereich 4: Zeit und Wandel"],
  "HSU1/2.1.2.2":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "SU.1.2.s1":["nw","Bereich Demokratie und Gesellschaft – Leben in der Medien- und Konsumgesellschaft"],
  "HSU1/2.1.1.3":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "SU.1.1.s3":["nw","Bereich Demokratie und Gesellschaft – Zusammenleben in der Klasse, in der Schule und in der Gesellschaft"],
  "HSU1/2.1.2.3":["by","Lernbereich 1: Demokratie und Gesellschaft"],
  "SU.6.2.s1":["nw","Bereich Zeit und Wandel – Früher, heute und morgen"],
  "HSU1/2.4.1.1":["by","Lernbereich 4: Zeit und Wandel"],
  "SU.6.1.s2":["nw","Bereich Zeit und Wandel – Orientierung in der Zeit"],
  "HSU1/2.4.2.1":["by","Lernbereich 4: Zeit und Wandel"],
  "HSU1/2.5.1.5":["by","Lernbereich 5: Raum und Mobilität"],
  "SU.4.1.s1":["sn","Lernbereich 1: Zusammen leben und lernen"],
  "SU.4.1.s2":["sn","Lernbereich 1: Zusammen leben und lernen"],
  "HSU1/2.4.2.3":["by","Lernbereich 4: Zeit und Wandel"],
  "HSU1/2.3.1.i3":["by","Lernbereich 3: Natur und Umwelt"],
  "HSU1/2.3.1.4":["by","Lernbereich 3: Natur und Umwelt"],
  "SU.5.1.s1":["nw","Bereich Technik, digitale Technologie und Arbeit – Bauen und Konstruieren"],
  "HSU1/2.6.2.2":["by","Lernbereich 6: Technik und Kultur"],
  "SU.1-2.4.2.2":["sn","Lernbereich 4: Begegnung mit Phänomenen der unbelebten Natur"],
  "HSU1/2.3.2.1":["by","Lernbereich 3: Natur und Umwelt"],
  "SU.3.3.s1":["sn","Lernbereich 3: Begegnungen mit Pflanzen und Tieren"],
  "HSU1/2.3.2.2":["by","Lernbereich 3: Natur und Umwelt"],
  "HSU1/2.5.2.i2":["by","Lernbereich 5: Raum und Mobilität"],
  "SU.4.2.s3":["sn","Lernbereich 2: Mein Körper und meine Gesundheit"],
  "SU.1.2.s3":["nw","Bereich Demokratie und Gesellschaft – Leben in der Medien- und Konsumgesellschaft"]};
const LAND = { by: 'Bayern LehrplanPLUS HSU 1/2', nw: 'NRW Sachunterricht', sn: 'Sachsen Sachunterricht Kl. 1/2' };
const L = (codes) => {
  const g = { by: [], nw: [], sn: [] };
  for (const c of codes.split(' ')) { const x = LP[c]; if (!x) throw new Error('su-de-2c-banks: no Lehrplan reference for ' + c); if (!g[x[0]].includes(x[1])) g[x[0]].push(x[1]); }
  return 'Lehrplanbezug: ' + ['by', 'nw', 'sn'].filter((k) => g[k].length).map((k) => `${LAND[k]}, ${g[k].join('; ')}`).join(' · ') + '.';
};

/* ================================================================ tx1 (data/curr-en/tx1.js) */
const TX1 = {
  /* G2-800 Keime und Impfen. Changed: names German; «get your vaccines on time» -> the Kinderarzt's advice. */
  'G2-800': {
    lines: L('SU.2.1.s1 SU.1-2.2.1.1'),
    teach: 'Krankheitserreger (Keime) verbreiten sich durch die Luft beim Husten und Niesen, durch Berühren (Hände, Türklinken, danach Augen, Nase oder Mund) und durch gemeinsame Becher, Löffel und gemeinsames Essen. Was hilft: Hände mit Seife waschen (20 bis 30 Sekunden), in die Armbeuge husten oder niesen, die Hände vom Gesicht fernhalten, krank zu Hause bleiben. Impfungen bringen dem Körper bei, sich gegen manche Krankheitserreger zu wehren, bevor man krank wird. Wenn viele Menschen geimpft sind, werden auch die geschützt, die sehr krank werden könnten.',
    note: 'Manche Kinder dürfen aus gesundheitlichen Gründen nicht jede Impfung bekommen. Fragen Sie nie, wer geimpft ist.',
    learn: { title: 'Wie Keime sich verbreiten und was hilft', lines: ['Keime verbreiten sich beim Husten und Niesen, über schmutzige Hände und über geteilte Becher und Teller.', 'Wasch die Hände mit Seife, huste in die Armbeuge und bleib krank zu Hause. Impfungen helfen dem Körper, sich gegen manche Keime zu wehren.'], pic: 'hospital/tissue' },
    sort: { free: true, cols: ['verbreitet Keime', 'hält Keime auf'], lead: 'Kreise bei jeder Karte „verbreitet Keime“ oder „hält Keime auf“ ein.', cards: [
      ['Du niest in deine Hände und machst dann die Tür auf.', 0],
      ['Du trinkst mit einem Freund aus derselben Flasche.', 0],
      ['Du reibst dir mit schmutzigen Händen die Augen.', 0],
      ['Du isst nach der Pause, ohne die Hände zu waschen.', 0],
      ['Du leckst nach der Busfahrt deine Finger ab.', 0],
      ['Du hustest einem Freund ins Gesicht.', 0],
      ['Du hustest in deine Armbeuge.', 1],
      ['Du wäschst deine Hände lange mit Seife.', 1],
      ['Du bleibst zu Hause, wenn du Fieber hast.', 1],
      ['Du bekommst die Impfungen, die der Kinderarzt empfiehlt.', 1],
      ['Du wirfst benutzte Taschentücher in den Mülleimer.', 1],
      ['Du trinkst aus deinem eigenen Becher.', 1],
    ] },
    choose: { items: [
      { s: 'Warum werden Kinder geimpft?', q: 'Kreuze die beste Antwort an.', right: 'Die Impfung hilft dem Körper, sich gegen manche Keime zu wehren.', wrong: ['Die Impfung macht Kinder schneller größer und stärker.', 'Die Impfung wäscht alle Keime von den Händen, ganz ohne Seife.'] },
      { s: 'Ben niest. Kleine Tröpfchen fliegen durch die Luft.', q: 'Wie können seine Keime zu Emma kommen?', right: 'Emma atmet die Tröpfchen ein.', wrong: ['Emma hört das laute Niesen.', 'Emma sieht, wie Ben niest.'] },
      { s: 'Mia hat Grippe und fasst die Klinke der Klassentür an.', q: 'Wie können ihre Keime sich verbreiten?', right: 'Andere fassen die Klinke an und dann ihr Gesicht.', wrong: ['Andere winken ihr von weitem zu.', 'Andere schauen zur Tür und machen das Fenster zu.'] },
      { s: 'Du musst niesen und hast kein Taschentuch.', q: 'Was machst du?', right: 'Ich niese in meine Armbeuge.', wrong: ['Ich niese in die Hand und gebe allen die Hand.', 'Ich niese zu meinem Freund hin.'] },
      { s: 'Warum hilft es, wenn viele Menschen geimpft sind?', q: 'Kreuze die beste Antwort an.', right: 'Weniger Keime kommen zu Menschen, die sehr krank werden könnten.', wrong: ['Dann dürfen alle Ärzte und Krankenhäuser für immer schließen.', 'Dann werden die Keime so groß, dass man sie sehen kann.'] },
      { s: 'Deine Freundin ist erkältet und will dir von ihrem Saft abgeben.', q: 'Was machst du?', right: 'Ich sage: „Nein danke, jeder trinkt aus seinem Becher.“', wrong: ['Ich sage: „Danke!“ und trinke einen großen Schluck.', 'Ich sage: „Wir trinken beide mit demselben Strohhalm.“'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe, wie Keime sich verbreiten und wie du sie aufhalten kannst.', accept: 'ein richtiger Weg, wie Keime sich verbreiten (Husten, Niesen, Hände, gemeinsamer Becher), und ein richtiger Weg, sie aufzuhalten (Händewaschen, Armbeuge, zu Hause bleiben)' },
      { prompt: 'Warum ist Impfen wichtig? Schreibe es mit deinen Worten.', accept: 'Impfungen helfen dem Körper, sich gegen manche Keime zu wehren, bevor man krank wird; dann kommen weniger Keime zu Menschen, die sehr krank werden könnten' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G2-802 Zeckenstich. Changed: the German page is about ticks (Borreliose, FSME); a mosquito bite is the normal bite
   * (in Germany mosquitoes rarely make children ill); the US «bull's-eye» is the Wanderröte; no picture (the library has
   * no tick, and a mosquito beside «Zecke» would mislead). Two normal cards name a tick too, so the word is no tell. */
  'G2-802': {
    lines: L('SU.1-2.2.5.1 SU.2.1.s1'),
    teach: 'Die meisten Insektenstiche jucken nur. Ein Zeckenstich kann aber manchmal Tage oder Wochen später krank machen: In ganz Deutschland können Zecken Borreliose übertragen, vor allem in Süddeutschland auch FSME. Warnzeichen: ein roter Ring um den Stich, der jeden Tag größer wird (Wanderröte), Fieber, Kopfschmerzen, Gliederschmerzen oder große Müdigkeit. Nach dem Spielen im Gras, im Wald oder an der Hecke suchen die Kinder ihren Körper ab (Kniekehlen, Achseln, Haaransatz), zeigen jede Zecke einem Erwachsenen und lassen sie schnell entfernen. Bei einem Warnzeichen geht es zum Arzt. Eine kleine rote Stelle, die nach dem Entfernen ein, zwei Tage bleibt, ist normal.',
    learn: { title: 'Nach einem Zeckenstich', lines: ['Die meisten Stiche jucken nur. Ein Zeckenstich kann aber manchmal Tage später krank machen.', 'Warnzeichen: ein roter Ring, der größer wird, Fieber, Kopfweh, Gliederschmerzen oder große Müdigkeit. Sag es einem Erwachsenen und geh zum Arzt.'] },
    sort: { free: true, cols: ['Warnzeichen', 'normaler Stich'], lead: 'Ist es ein Warnzeichen oder ein normaler Stich? Kreise ein.', cards: [
      ['ein roter Ring um einen Zeckenstich, der jeden Tag größer wird', 0],
      ['Fieber eine Woche nach einem Zeckenstich', 0],
      ['starke Kopfschmerzen und Gliederschmerzen nach einem Zeckenstich', 0],
      ['tagelang sehr müde und schlapp nach einem Zeckenstich', 0],
      ['schmerzende Knie, Wochen nach einem Zeckenstich', 0],
      ['ein kleiner Hubbel nach einem Mückenstich, der juckt', 1],
      ['eine kleine rote Stelle, wo die Zecke war, nach zwei Tagen weg', 1],
      ['ein Mückenstich, der einen Tag lang juckt', 1],
      ['ein kleiner rosa Punkt, wo eine Mücke gestochen hat', 1],
      ['ein winziger roter Punkt, gleich nachdem die Zecke entfernt wurde', 1],
    ] },
    choose: { items: [
      { s: 'Paul hatte letzte Woche eine Zecke am Bein. Jetzt hat er Fieber.', q: 'Was soll er machen?', right: 'Einem Erwachsenen von der Zecke erzählen und zum Arzt gehen.', wrong: ['Zu Hause warten, bis das Fieber von allein weggeht.', 'Niemandem von dem Zeckenstich erzählen und weiterspielen.'] },
      { s: 'Um einen alten Zeckenstich ist ein großer roter Ring.', q: 'Was machst du?', right: 'Ich zeige es einem Erwachsenen. Das kann ein Warnzeichen sein.', wrong: ['Ich ziehe einen langen Ärmel darüber und vergesse es.', 'Ich klebe ein Pflaster darauf und schaue einen Monat nicht hin.'] },
      { s: 'Du hast einen Mückenstich. Es ist ein kleiner Hubbel, der juckt.', q: 'Was machst du?', right: 'Ich kühle ihn und kratze nicht.', wrong: ['Ich fahre sofort mit dem Krankenwagen ins Krankenhaus.', 'Ich kratze, so fest ich kann.'] },
      { s: 'Warum sagst du einem Erwachsenen Bescheid, wenn du eine Zecke findest?', q: 'Kreuze die beste Antwort an.', right: 'Er kann die Zecke entfernen und auf Warnzeichen achten.', wrong: ['Zecken fallen von allein ab und machen nie Probleme.', 'Damit ich die Zecke als Haustier behalten kann.'] },
      { s: 'Ana hatte auf der Klassenfahrt einen Zeckenstich. Jetzt hat sie Kopfweh.', q: 'Was soll sie machen?', right: 'Einem Erwachsenen vom Zeckenstich erzählen.', wrong: ['Gleich morgen wieder auf Klassenfahrt fahren und zelten.', 'Nichts sagen und eine Woche im Bett bleiben.'] },
      { s: 'Ihr habt den ganzen Nachmittag auf der Wiese gespielt.', q: 'Was macht ihr am Abend?', right: 'Den Körper nach Zecken absuchen.', wrong: ['Nur die Schuhe putzen.', 'Gleich ins Bett gehen, ohne nachzuschauen.'] },
    ] },
    write: { frames: [
      { prompt: 'Wenn ich eine Zecke an mir finde, dann … Schreibe auch ein Warnzeichen auf.', accept: 'einem Erwachsenen Bescheid sagen (die Zecke entfernen lassen) und ein richtiges Warnzeichen (ein roter Ring, der größer wird, Fieber, Kopfschmerzen, Gliederschmerzen, große Müdigkeit)' },
      { prompt: 'Schreibe zwei Warnzeichen nach einem Zeckenstich auf.', accept: 'zwei richtige Warnzeichen: ein roter Ring, der größer wird, Fieber, Kopfschmerzen, Gliederschmerzen, große Müdigkeit' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G1-831 Vitamine und Mineralstoffe. Changed: the groups of the Ernährungskreis; iron from meat, lentils and oats (not
   * the spinach legend); sweet potatoes -> Kürbis is left out, carrots stay. */
  'G1-831': {
    lines: L('HSU1/2.2.1.4 SU.1-2.2.1.2'),
    teach: 'Obst, Gemüse, Milchprodukte sowie Fisch, Fleisch und Eier geben dem Körper Vitamine und Mineralstoffe, die er zum Wachsen und Gesundbleiben braucht: Vitamin C (Orangen, Erdbeeren, Paprika) hilft, gesund zu bleiben und Wunden zu heilen; Vitamin A (aus Möhren) hilft den Augen; Kalzium (Milch, Käse, Joghurt) macht Knochen und Zähne stark; Eisen (Fleisch, Linsen, Haferflocken) hilft dem Blut; Eiweiß (Fisch, Eier, Bohnen) baut Muskeln auf. Der Ernährungskreis der DGE zeigt die Gruppen.',
    learn: { title: 'Vitamine und Mineralstoffe', lines: ['Obst, Gemüse, Milchprodukte, Fisch, Fleisch und Eier geben deinem Körper Vitamine und Mineralstoffe.', 'Vitamin C hilft dir, gesund zu bleiben. Vitamin A hilft den Augen. Kalzium macht Knochen und Zähne stark. Eiweiß baut Muskeln auf.'], pic: 'fruits/orange' },
    sort: { cols: ['Obst', 'Gemüse', 'Fisch, Fleisch, Eier', 'Milchprodukte'], lead: 'Zu welcher Gruppe gehört es? Kreise bei jedem Lebensmittel eins ein.', cards: [
      ['ein Apfel', 0, 'fruits/apple'], ['eine Banane', 0, 'fruits/banana'], ['eine Orange', 0, 'fruits/orange'], ['eine Birne', 0, 'fruits/pear'], ['eine Erdbeere', 0, 'fruits/strawberry'],
      ['eine Möhre', 1, 'vegetables/carrot'], ['Brokkoli', 1, 'vegetables/broccoli'], ['Spinat', 1, 'vegetables/spinach'], ['Salat', 1, 'vegetables/lettuce'],
      ['Eier', 2, 'At the Supermarket/egg'], ['ein Fisch', 2, 'At the Supermarket/fish'], ['Schinken', 2, 'At the Supermarket/ham'],
      ['Milch', 3, 'At the Supermarket/milk'], ['Käse', 3, 'At the Supermarket/cheese'], ['Joghurt', 3, 'breakfast/yoghurt'],
    ] },
    match: { lead: 'Was bekommt dein Körper davon? Kreise die Antwort ein.', items: [
      ['Milch, Käse und Joghurt geben …', 'Kalzium für starke Knochen', null, ['Eiweiß für starke Muskeln']],
      ['Orangen und Erdbeeren geben …', 'Vitamin C, damit du gesund bleibst', null, ['Eisen für das Blut']],
      ['Möhren geben …', 'Vitamin A für die Augen'],
      ['Fisch, Eier und Bohnen geben …', 'Eiweiß für starke Muskeln', null, ['Eisen für das Blut']],
      ['Fleisch, Linsen und Haferflocken geben …', 'Eisen für das Blut', null, ['Eiweiß für starke Muskeln']],
    ] },
    write: { frames: [
      { prompt: 'Welches Lebensmittel mit Kalzium magst du? Wofür ist Kalzium gut?', accept: 'ein Lebensmittel mit Kalzium (Milch, Käse, Joghurt, Quark) und dass Kalzium Knochen und Zähne stark macht' },
      { prompt: 'Welches Obst gibt dir Vitamin C? Wie hilft dir Vitamin C?', accept: 'ein Obst mit Vitamin C (Orange, Erdbeere, Kiwi, Zitrone) und dass Vitamin C hilft, gesund zu bleiben und Wunden zu heilen' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'match:2'], 3: ['sort:3', 'match:2', 'write'] },
  },

  /* G2-803 Die gesündere Wahl. Changed: the groups of the Ernährungskreis (Getreide und Kartoffeln …); US foods German
   * (donut -> Berliner, cinnamon roll -> Zimtschnecke, bagel -> Brötchen, peaches in syrup -> Pfirsiche aus der Dose …). */
  'G2-803': {
    lines: L('HSU1/2.2.1.4 HSU1/2.2.1.5'),
    teach: 'Nährstoffe sind das, was das Essen dem Körper gibt: Kohlenhydrate (Energie: Brot, Reis, Nudeln, Kartoffeln), Eiweiß (Wachsen und Muskeln: Eier, Fisch, Bohnen, Fleisch), Fett (Energievorrat: Öl, Butter), Vitamine und Mineralstoffe (Obst, Gemüse, Milch) und Wasser. In jeder Gruppe des Ernährungskreises gibt es die gesündere Wahl: Vollkorn, frisches Obst, Gemüse, das nicht frittiert ist, mageres oder gegartes statt frittiertes Fleisch und Fisch, Milch und Naturjoghurt statt gesüßter Milchgetränke.',
    learn: { title: 'Nährstoffe und die gesündere Wahl', lines: ['Nährstoffe gibt dir das Essen. Kohlenhydrate geben Kraft. Eiweiß baut Muskeln auf. Fett ist ein Vorrat an Kraft. Vitamine, Mineralstoffe und Wasser halten dich gesund.', 'In jeder Gruppe gibt es eine gesündere Wahl: Vollkorn, frisches Obst, gekocht statt frittiert, Milch statt Milchshake.'] },
    sort: { free: true, cols: ['Kohlenhydrate', 'Eiweiß'], lead: 'Kreise ein, was dir das Lebensmittel am meisten gibt.', cards: [
      ['Brot', 0, 'At the Supermarket/bread'], ['Reis', 0, 'At the Supermarket/rice'], ['Nudeln', 0, 'At the Supermarket/pasta'], ['eine Kartoffel', 0, 'vegetables/potato'],
      ['Eier', 1, 'At the Supermarket/egg'], ['Fisch', 1, 'At the Supermarket/fish'], ['Schinken', 1, 'At the Supermarket/ham'],
    ] },
    choose: { ask: 'Was ist die gesündere Wahl?', lead: 'Lies die Gruppe. Kreise die gesündere Wahl ein.', items: [
      { s: 'Getreide und Kartoffeln', right: 'Vollkornbrot', wrong: ['ein Berliner mit Zuckerguss'] },
      { s: 'Getreide und Kartoffeln', right: 'Haferflocken ohne Zucker', wrong: ['Frühstücksflocken mit viel Zucker'] },
      { s: 'Getreide und Kartoffeln', right: 'Vollkornreis', wrong: ['eine Zimtschnecke'] },
      { s: 'Getreide und Kartoffeln', right: 'Pellkartoffeln', wrong: ['Pommes frites'] },
      { s: 'Obst', right: 'ein Apfel', wrong: ['Apfelkuchen'] },
      { s: 'Obst', right: 'frische Pfirsiche', wrong: ['Dosenpfirsiche in Zuckersirup'] },
      { s: 'Obst', right: 'eine Banane', wrong: ['Bananenpudding'] },
      { s: 'Gemüse', right: 'rohe Möhren', wrong: ['frittierte Zwiebelringe'] },
      { s: 'Gemüse', right: 'Gurkenscheiben', wrong: ['Gemüsechips aus der Tüte'] },
      { s: 'Fisch, Fleisch und Eier', right: 'gegrillte Hähnchenbrust', wrong: ['frittierte Hähnchen-Nuggets'] },
      { s: 'Fisch, Fleisch und Eier', right: 'ein gekochtes Ei', wrong: ['gebratener Speck'] },
      { s: 'Fisch, Fleisch und Eier', right: 'Fisch aus dem Ofen', wrong: ['Fischstäbchen aus der Fritteuse'] },
      { s: 'Milch und Milchprodukte', right: 'ein Glas Milch', wrong: ['ein Schoko-Milchshake'] },
      { s: 'Milch und Milchprodukte', right: 'Naturjoghurt', wrong: ['ein Eis am Stiel'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe eine gesündere Wahl für dein Mittagessen: … statt …', accept: 'ein gesünderer Tausch in derselben Gruppe (z. B. Pellkartoffeln statt Pommes, Wasser statt Limo, Apfel statt Apfelkuchen)' },
      { prompt: 'Nenne ein Lebensmittel mit viel Eiweiß und eins mit viel Kohlenhydraten.', accept: 'ein Lebensmittel mit Eiweiß (Fleisch, Fisch, Eier, Bohnen, Linsen, Nüsse, Quark) und eins mit Kohlenhydraten (Brot, Reis, Nudeln, Kartoffeln)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:2', 'choose:3', 'write'] },
  },

  /* G1-834 Allergien. Changed: no apple, pear or carrot as a food that is «safe»: birch-pollen children in Germany often
   * react to them (Kreuzallergie), so the picked distractors are cucumber, lettuce, broccoli, potato, banana, grapes; no
   * allergy table (German schools have none). */
  'G1-834': {
    lines: L('SU.2.1.s2 SU.1.3.s1'),
    teach: 'Häufige Lebensmittelallergien bei Kindern sind Allergien gegen Milch, Hühnerei, Erdnüsse, Nüsse, Weizen, Soja, Fisch, Krebstiere und Sesam. Schon eine winzige Menge kann ein Kind mit Allergie sehr krank machen. Wir nehmen Rücksicht: kein Essen teilen oder tauschen, nach dem Essen Hände waschen, das Kind mitspielen lassen, nie mit Essen ärgern oder hereinlegen. Fragen Sie die Eltern, welche Allergien es in der Klasse gibt, und was im Notfall zu tun ist.',
    learn: { title: 'Häufige Lebensmittelallergien', lines: ['Viele Kinder sind allergisch gegen Milch, Eier, Erdnüsse, Nüsse, Weizen, Soja, Fisch, Krebstiere oder Sesam.', 'Nimm Rücksicht auf Kinder mit Allergie: kein Essen teilen oder tauschen, Hände waschen und zusammen spielen.'], pic: 'At the Supermarket/peanut_butter' },
    pick: { lead: 'Kreise das Lebensmittel ein, das oft eine Allergie auslöst.', items: [
      ['Welches Lebensmittel löst oft eine Allergie aus?', 'At the Supermarket/egg', 'vegetables/cucumber', 'vegetables/lettuce'],
      ['Welches Lebensmittel löst oft eine Allergie aus?', 'At the Supermarket/peanut_butter', 'fruits/banana', 'vegetables/broccoli'],
      ['Gegen welches Lebensmittel sind viele Kinder allergisch?', 'At the Supermarket/milk', 'vegetables/potato', 'vegetables/cucumber'],
      ['Gegen welches Lebensmittel sind viele Menschen allergisch?', 'At the Supermarket/fish', 'breakfast/grapes', 'vegetables/lettuce'],
      ['Finde das Lebensmittel, das oft Allergien auslöst.', 'At the Supermarket/bread', 'vegetables/potato', 'vegetables/broccoli'],
      ['Welches von diesen Lebensmitteln löst oft eine Allergie aus?', 'At the Supermarket/cheese', 'fruits/banana', 'vegetables/cucumber'],
    ] },
    sort: { free: true, cols: ['hilft dem Kind', 'schadet dem Kind'], lead: 'Kreise bei jeder Karte „hilft dem Kind“ oder „schadet dem Kind“ ein.', cards: [
      ['Du setzt dich beim Mittagessen zu Omar und tauschst kein Essen mit ihm.', 0],
      ['Du wäschst dir nach dem Erdnussbutterbrot die Hände.', 0],
      ['Du fragst Ana, welche Snacks sie essen darf.', 0],
      ['Zoe sagt, ihr Mund juckt nach dem Essen. Du sagst es sofort einem Erwachsenen.', 0],
      ['Du fragst Noah nach dem Essen, ob er mitspielt.', 0],
      ['Du sagst: „Iss doch einfach. Ein bisschen schadet nicht.“', 1],
      ['Du hältst Lilly, die gegen Milch allergisch ist, ein Stück Käse vor die Nase.', 1],
      ['Ben ist gegen Eier allergisch. Du tauschst dein Eierbrot gegen seine Kekse.', 1],
      ['Du lachst über Kais besonderes Pausenbrot.', 1],
      ['Du versteckst zum Spaß eine Erdnuss in Mias Brotdose.', 1],
    ] },
    choose: { ask: 'Was darf das Kind NICHT essen?', items: [
      ['Lilly ist gegen Milch allergisch.', 'Käse', 'ein Apfel', 'Möhren'],
      ['Ben ist gegen Eier allergisch.', 'Rührei', 'Weintrauben', 'Popcorn'],
      ['Mia ist gegen Erdnüsse allergisch.', 'Erdnussbutter', 'eine Banane', 'Gurkenscheiben'],
      ['Sam ist gegen Weizen allergisch.', 'eine Scheibe Brot', 'eine Orange', 'Käse'],
      ['Ana ist gegen Fisch allergisch.', 'Thunfisch', 'Reis', 'eine Birne'],
      ['Leo ist gegen Krebstiere allergisch.', 'Garnelen', 'ein Pfirsich', 'Mais'],
    ] },
    write: { frames: [
      { prompt: 'Wie kannst du ein Kind mit Lebensmittelallergie mitmachen lassen? Schreibe.', accept: 'etwas, das das Kind einbezieht oder schützt (zusammen sitzen, zusammen spielen, fragen, was es essen darf, kein Essen tauschen)' },
      { prompt: 'Warum teilst du dein Essen nie mit einem Kind, das eine Allergie hat?', accept: 'schon ein kleines bisschen von dem Lebensmittel kann das Kind sehr krank machen' },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['choose:2', 'sort:3', 'write'] },
  },

  /* G2-808 Ich-Botschaften. Changed: the feeling words German; «What if I forget my lines» counts «aufgeregt» too, so
   * «aufgeregt» is never offered beside it. */
  'G2-808': {
    lines: L('HSU1/2.2.2.1 SU.1.1.s1'),
    teach: 'Was ich denke, verändert, wie ich mich fühle: „Keiner will mit mir spielen“ macht einsam, „Ich kann es noch einmal versuchen“ macht zuversichtlich. Gefühle, Wünsche und Bedürfnisse sagt man gut so: mit ruhiger Stimme, freundlichen Worten und einer Ich-Botschaft („Ich fühle mich …, wenn … Ich brauche …“); nicht mit Schreien, Schlagen, Wegreißen oder Schmollen.',
    learn: { title: 'Gedanken, Gefühle und was ich brauche', lines: ['Was du denkst, verändert, wie du dich fühlst. „Ich kann gar nichts“ macht traurig. „Ich versuche es noch einmal“ macht zuversichtlich.', 'Sag mit ruhiger Stimme, was du fühlst und brauchst: „Ich fühle mich …, wenn … Ich brauche …“'] },
    match: { lead: 'Welches Gefühl macht der Gedanke? Kreise eins ein.', items: [
      ['„Keiner will mit mir spielen.“', 'einsam', null, ['traurig', 'besorgt']],
      ['„Geschafft! Ich habe das Puzzle fertig!“', 'stolz', null, ['fröhlich', 'aufgeregt']],
      ['„Der große Hund könnte mich beißen.“', 'ängstlich', null, ['besorgt']],
      ['„Er hat sich absichtlich vorgedrängelt!“', 'wütend', null, ['traurig']],
      ['„Morgen fahren wir an den See!“', 'aufgeregt', null, ['fröhlich']],
      ['„Ich vermisse meine Oma.“', 'traurig', null, ['einsam']],
      ['„Nächstes Mal versuche ich es noch einmal.“', 'zuversichtlich', null, ['fröhlich', 'stolz']],
      ['„Was, wenn ich meinen Text vergesse?“', 'besorgt', null, ['ängstlich', 'aufgeregt']],
    ], extra: ['gelangweilt', 'überrascht'] },
    choose: { items: [
      { s: 'Sam ist wütend, weil sein kleiner Bruder sein Spielzeug kaputt gemacht hat.', q: 'Wie sagt er es gut?', right: '„Ich bin wütend. Ich brauche einen Moment für mich.“', wrong: ['Er schreit: „Du machst alles kaputt!“', 'Er macht das Lieblingsspielzeug seines Bruders kaputt.'] },
      { s: 'Mia hat großen Hunger, aber die Klasse arbeitet noch.', q: 'Wie sagt sie es gut?', right: 'Sie meldet sich und fragt, ob sie etwas essen darf.', wrong: ['Sie nimmt sich ein Brot aus der Tasche einer Freundin.', 'Sie weint laut, bis die Lehrerin den Unterricht unterbricht.'] },
      { s: 'Leo möchte auch einmal mit dem Tablet der Klasse arbeiten.', q: 'Wie sagt er es gut?', right: 'Er fragt: „Darf ich als Nächster?“', wrong: ['Er reißt das Tablet weg.', 'Er schmollt und spricht den ganzen Tag mit niemandem.'] },
      { s: 'Ana fühlt sich in der Pause ausgeschlossen.', q: 'Wie sagt sie es gut?', right: '„Ich fühle mich ausgeschlossen. Darf ich mitspielen?“', wrong: ['Sie schießt den Ball der Gruppe weg und läuft davon.', '„Euer Spiel ist doof, ich will gar nicht mitspielen!“'] },
      { s: 'Jonas hat beim Übernachten bei einem Freund Angst im Dunkeln.', q: 'Wie sagt er es gut?', right: '„Ich habe Angst. Können wir ein Licht anlassen?“', wrong: ['Er versteckt sich unter dem Bett und sagt nichts.', 'Er schreit, bis alle wach sind.'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe eine Ich-Botschaft: Ich fühle mich …, wenn … Ich brauche …', accept: 'eine Ich-Botschaft mit einem Gefühl und mit dem, was das Kind braucht' },
      { prompt: 'Schreibe einen Gedanken auf, der dich zuversichtlich macht.', accept: 'ein Gedanke, der Mut macht („Ich versuche es noch einmal.“ „Nächstes Mal schaffe ich …“)' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:3', 'choose:2'], 3: ['match:3', 'choose:2', 'write'] },
  },

  /* G2-809 Gefühle erkennen. Changed: «excited» after a win is «begeistert» in German. */
  'G2-809': {
    lines: L('HSU1/2.2.2.1 SU.1.1.s1'),
    teach: 'Wie sich jemand fühlt, erkennt man an Hinweisen: am Gesicht (ein Lächeln, die Stirn in Falten, große Augen), am Körper (verschränkte Arme, hängende Schultern, Hüpfen) und an Worten und Stimme (eine zittrige Stimme, Schreien, Seufzen). Dann denken wir uns in den anderen hinein: Warum fühlt er sich so, und was würde helfen?',
    learn: { title: 'Auf Hinweise achten', lines: ['Wie sich jemand fühlt, siehst du am Gesicht und am Körper, und du hörst es an den Worten und an der Stimme.', 'Verschränkte Arme und eine böse Miene können „wütend“ heißen. Große Augen und eine zittrige Stimme können „ängstlich“ heißen.'] },
    match: { lead: 'Lies die Hinweise. Wie fühlt sich das Kind? Kreise eins ein.', items: [
      ['Sie verschränkt die Arme und stampft mit den Füßen.', 'wütend'],
      ['Er schaut nach unten. Tränen laufen ihm über das Gesicht.', 'traurig', null, ['müde']],
      ['Sie macht große Augen und versteckt sich hinter ihrem Papa.', 'ängstlich', null, ['überrascht']],
      ['Er hüpft und ruft: „Ja! Wir haben gewonnen!“', 'begeistert', null, ['fröhlich']],
      ['Sie gähnt und reibt sich die Augen.', 'müde'],
      ['Er macht große Augen, sein Mund steht offen: „Oh! Das wusste ich nicht!“', 'überrascht', null, ['begeistert']],
      ['Er kratzt sich am Kopf und fragt: „Hä? Was muss ich machen?“', 'verwirrt'],
      ['Sie lächelt und lacht mit ihren Freundinnen.', 'fröhlich', null, ['begeistert']],
    ] },
    choose: { items: [
      { s: 'Jakob lässt sein Eis fallen. Seine Lippe zittert, und er schaut nach unten.', q: 'Was könntest du sagen?', right: '„Alles in Ordnung? Willst du von meinem abbeißen?“', wrong: ['„Ha! Das war lustig!“', '„Pass halt das nächste Mal besser auf, Jakob.“'] },
      { s: 'Deine Freundin sitzt allein, hat die Arme verschränkt und schaut nicht hoch.', q: 'Was könntest du tun?', right: 'Mich zu ihr setzen und fragen: „Willst du darüber reden?“', wrong: ['Laut lachen und den anderen zeigen, wie sie dasitzt.', 'Mich auf ihren Platz setzen und sie wegschicken.'] },
      { s: 'Ben sagt: „Mir geht es gut“, aber seine Stimme zittert, und er schaut ängstlich.', q: 'Welcher Hinweis verrät mehr?', right: 'seine zittrige Stimme und sein ängstliches Gesicht', wrong: ['nur die Worte, die er sagt: „Mir geht es gut“', 'die Farbe von seinem Pullover und seinen Schuhen'] },
      { s: 'Ein neues Mädchen steht am Rand des Schulhofs und schaut den Spielen zu.', q: 'Wie fühlt sie sich vielleicht?', right: 'schüchtern oder ausgeschlossen', wrong: ['wütend auf die Spiele', 'zu beschäftigt zum Spielen'] },
    ] },
    write: { frames: [
      { prompt: 'Such dir ein Gefühl aus. Schreibe einen Hinweis im Gesicht und einen am Körper dazu.', accept: 'ein Hinweis im Gesicht und einer am Körper, die zu dem genannten Gefühl passen' },
      { prompt: 'Woran merkst du, dass ein Freund traurig ist? Was könntest du tun?', accept: 'ein richtiger Hinweis auf Traurigkeit (Tränen, nach unten schauen, leise oder zittrige Stimme) und etwas Freundliches, das hilft' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['match:4', 'choose:2'], 3: ['match:3', 'choose:1', 'write'] },
  },

  /* G2-810 Gute Freunde. */
  'G2-810': {
    lines: L('HSU1/2.1.1.1 HSU1/2.1.1.2'),
    teach: 'Ein guter Freund ist freundlich, ehrlich, gerecht, hört zu und ist jemand, dem man vertrauen kann. Damit eine Freundschaft hält: sich abwechseln, Versprechen halten, einander mitspielen lassen und über ein Problem reden, bevor es groß wird. Um eine Freundschaft wieder heil zu machen: sich beruhigen, miteinander reden und zuhören, sich für den eigenen Teil entschuldigen und zusammen eine Lösung finden.',
    learn: { title: 'Gute Freunde', lines: ['Ein guter Freund ist freundlich, ehrlich, gerecht, hört zu und ist jemand, dem du vertrauen kannst.', 'Gute Freunde wechseln sich ab und halten Versprechen. Nach einem Streit: sich beruhigen, reden, zuhören, sich entschuldigen und zusammen eine Lösung finden.'] },
    sort: { free: true, cols: ['ein guter Freund', 'kein guter Freund'], lead: 'Kreise bei jeder Karte „ein guter Freund“ oder „kein guter Freund“ ein.', cards: [
      ['hält seine Versprechen', 0], ['hört zu, wenn du traurig bist', 0], ['sagt die Wahrheit', 0], ['wechselt sich mit dir ab, wer das Spiel aussucht', 0], ['freut sich mit dir, wenn du gewinnst', 0], ['hilft dir, wenn du hinfällst', 0],
      ['macht sich vor anderen über dich lustig', 1], ['spielt nur mit dir, wenn kein anderer da ist', 1], ['erzählt Lügen über dich', 1], ['wird sauer, wenn du mit anderen spielst', 1], ['muss immer gewinnen', 1],
    ] },
    order: { lists: [
      { head: 'Wie wird eine Freundschaft wieder heil?', steps: ['Beruhigt euch und atmet tief durch.', 'Redet miteinander und hört einander zu.', 'Findet zusammen eine Lösung.'] },
      { head: 'Du hast dich mit einem Freund gestritten.', steps: ['Macht eine Pause, bis ihr ruhig seid.', 'Sagt einander, wie ihr euch fühlt.', 'Gebt euch die Hand auf eure Lösung.'] },
    ] },
    choose: { items: [
      { s: 'Du hast Ava versprochen, beim Mittagessen neben ihr zu sitzen. Jetzt fragt dich ein neues Kind, ob du dich zu ihm setzt.', q: 'Wie bleibt die Freundschaft heil?', right: 'Ich frage das neue Kind, ob es sich zu Ava und mir setzt.', wrong: ['Ich setze mich zu dem neuen Kind und vergesse Ava.', 'Ich sage Ava, dass sie allein sitzen muss.'] },
      { s: 'Du hast aus Versehen den Bleistift deines Freundes zerbrochen.', q: 'Was machst du?', right: 'Ich entschuldige mich und gebe ihm einen von meinen.', wrong: ['Ich verstecke den kaputten Bleistift und sage nichts.', 'Ich sage, ein anderes Kind hat ihn zerbrochen.'] },
      { s: 'Deine Freundin ist traurig, weil du über ihr Bild gelacht hast.', q: 'Wie machst du es wieder gut?', right: 'Ich entschuldige mich und sage ihr, was mir an dem Bild gefällt.', wrong: ['Ich lache noch lauter, damit sie merkt, dass es ein Spaß war.', 'Ich gehe weg und spiele mit anderen.'] },
      { s: 'Du und dein Freund, ihr wollt beide jeden Tag das Spiel aussuchen.', q: 'Wie bleibt die Freundschaft heil?', right: 'Wir wechseln uns beim Aussuchen ab.', wrong: ['Ich suche immer selbst aus.', 'Wir spielen nicht mehr zusammen.'] },
    ] },
    write: { frames: [
      { prompt: 'Nenne zwei Eigenschaften eines guten Freundes. Welche hast du?', accept: 'zwei richtige Eigenschaften (freundlich, ehrlich, gerecht, hört zu, man kann ihm vertrauen) und eine davon für sich selbst' },
      { prompt: 'Ein Freund ist sauer auf dich. Was kannst du tun, damit es wieder gut wird?', accept: 'ein passender Schritt (sich beruhigen, reden und zuhören, sich entschuldigen, zusammen eine Lösung finden)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:2', 'order', 'choose:1', 'write'] },
  },

  /* G2-817 Petzen oder Hilfe holen. Changed: no knife in a school bag (US school-weapon content); the Pausenaufsicht;
   * the school's Schutzkonzept. */
  'G2-817': {
    sensitive: true,
    lines: L('HSU1/2.1.1.i1 SU.1.1.s1'),
    teach: 'Hilfe holen heißt: einem Erwachsenen etwas sagen, damit jemand sicher ist oder Hilfe bekommt (jemand ist verletzt, in Gefahr oder wird gemobbt). Petzen heißt: etwas Kleines verraten, damit jemand Ärger bekommt, obwohl kein Erwachsener es in Ordnung bringen muss. Mobbing tut dem Kind weh, das gemobbt wird: es ist traurig, hat Angst, fühlt sich allein, will nicht mehr in die Schule und kann schlecht lernen. Das Kind, das mobbt, verliert Freunde, bekommt Ärger und braucht die Hilfe von Erwachsenen, damit es aufhört.',
    note: 'Nehmen Sie nur die Namen auf den Karten; lassen Sie nie ein Kind ein anderes Kind aus der Klasse nennen. Wenn ein Kind von Mobbing erzählt, danken Sie ihm und gehen Sie so vor, wie es das Schutzkonzept Ihrer Schule vorsieht.',
    learn: { title: 'Hilfe holen oder petzen?', lines: ['Hilfe holen: Du sagst es einem Erwachsenen, damit jemand Hilfe bekommt. Petzen: Du verrätst etwas Kleines, damit jemand Ärger bekommt.', 'Mobbing tut weh: Das Kind ist traurig und allein. Wer mobbt, verliert Freunde.', 'Ist jemand verletzt oder in Gefahr, ist Bescheid sagen nie petzen. Bist du unsicher, sag es einem Erwachsenen.'] },
    sort: { free: true, cols: ['Hilfe holen', 'petzen'], lead: 'Ist es Hilfe holen oder petzen? Kreise ein.', cards: [
      ['Du sagst der Lehrerin, dass ein großes Kind jeden Tag einen Erstklässler schubst.', 0],
      ['Du sagst der Pausenaufsicht, dass ein Kind oben im Klettergerüst festsitzt und weint.', 0],
      ['Du sagst der Lehrerin, dass Leo immer wieder gemeine Namen hinterhergerufen werden.', 0],
      ['Du sagst der Lehrerin, dass ältere Kinder einem Kind jeden Tag das Pausenbrot wegnehmen.', 0],
      ['Du sagst der Pausenaufsicht, dass ein Junge von der Schaukel gefallen ist und sein Arm wehtut.', 0],
      ['Du sagst der Lehrerin, dass Sam zwei Kekse genommen hat statt einem.', 1],
      ['Du sagst der Lehrerin, dass Mia in der Lesezeit leise summt.', 1],
      ['Du sagst der Lehrerin, dass Ben über den Rand gemalt hat.', 1],
      ['Du sagst der Lehrerin, dass Ava sich in der Schlange vorgedrängelt hat.', 1],
      ['Du sagst der Lehrerin, dass der Bleistift von Jonas nicht gespitzt ist.', 1],
    ] },
    choose: { items: [
      { s: 'Seit Wochen rufen Kinder Noah im Schulbus gemeine Namen hinterher.', q: 'Wie fühlt sich Noah vielleicht?', right: 'Er hat Angst und will nicht mehr mit dem Bus fahren.', wrong: ['Er ist stolz und will noch öfter mitfahren.', 'Er ist fröhlich, weil alle im Bus nett sind.'] },
      { s: 'Kara mobbt in der Pause andere Kinder.', q: 'Was kann Kara passieren?', right: 'Sie verliert Freunde und bekommt Ärger.', wrong: ['Sie bekommt eine Medaille, weil sie die Stärkste ist.', 'Alle wollen mit ihr spielen.'] },
      { s: 'Warum sagst du Bescheid, wenn ein Kind gemobbt wird?', q: 'Kreuze die beste Antwort an.', right: 'Ein Erwachsener kann helfen, dass das Kind sicher ist.', wrong: ['Damit das Kind, das mobbt, einen Preis bekommt.', 'Damit ich in der Pause drinnen bleiben darf.'] },
      { s: 'Lin sagt der Lehrerin, dass Max den blauen Stift hat, den sie haben wollte.', q: 'Ist das Hilfe holen oder petzen?', right: 'petzen: Lin kann warten oder fragen, wann sie dran ist', wrong: ['Hilfe holen: jemand ist verletzt oder in Gefahr'] },
    ] },
    write: { frames: [
      { prompt: 'Was ist der Unterschied zwischen Hilfe holen und petzen? Schreibe ein Beispiel für Hilfe holen.', accept: 'Hilfe holen schützt jemanden oder holt Hilfe; petzen will wegen etwas Kleinem Ärger machen; ein richtiges Beispiel für Hilfe holen' },
      { prompt: 'Wie tut Mobbing dem Kind weh, das gemobbt wird? Was kann dem Kind passieren, das mobbt?', accept: 'das gemobbte Kind ist traurig, hat Angst oder fühlt sich allein und will vielleicht nicht in die Schule; das Kind, das mobbt, verliert Freunde und bekommt Ärger' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G2-813 Fremde und unsichere Situationen. Changed: the family Codewort; mall -> Einkaufszentrum; empty lot -> a dark
   * park; a store worker -> eine Verkäuferin an der Kasse. */
  'G2-813': {
    lines: L('SU.1-2.2.3.2 SU.2.2.s1'),
    teach: 'Ein Fremder ist jemand, den man nicht kennt. Die meisten Fremden sind nicht gefährlich, aber Kinder gehen nie mit einem Fremden mit und nehmen kein Geschenk an, ohne vorher ihre Eltern oder eine andere Vertrauensperson zu fragen. Erwachsene, die Hilfe brauchen, fragen andere Erwachsene, nicht Kinder. Wenn ein Fremder sagt „Komm mit“, ein Geschenk oder eine Fahrt anbietet oder sagt, die Mama schickt ihn: Nein sagen, weggehen, einem Erwachsenen erzählen, dem man vertraut. Wer sich verlaufen hat, fragt einen Polizisten oder eine Verkäuferin an der Kasse. Ein Familien-Codewort hilft.',
    learn: { title: 'Fremde und unsichere Situationen', lines: ['Geh nie mit einem Fremden mit. Nimm nichts an, ohne deine Eltern zu fragen. Erwachsene, die Hilfe brauchen, fragen andere Erwachsene.', 'Sagt ein Fremder „Komm mit“: Nein sagen, weggehen, es einem Erwachsenen erzählen. Hast du dich verlaufen, frag eine Polizistin oder jemanden an der Kasse.'] },
    sort: { free: true, cols: ['sicher', 'nicht sicher'], lead: 'Ist es sicher oder nicht sicher? Kreise ein.', cards: [
      ['Du bleibst beim Ausflug bei deiner Klasse.', 0],
      ['Du hast dich verlaufen und fragst eine Verkäuferin an der Kasse um Hilfe.', 0],
      ['Du fragst deine Eltern, bevor du zu einem Freund nach Hause gehst.', 0],
      ['Die Frau, die dich abholt, kennt euer Familien-Codewort.', 0],
      ['Du gehst mit deiner Nachbarin und ihrer Mutter zur Schule.', 0],
      ['Ein Fremder im Auto bittet dich, ihm beim Suchen eines Hundes zu helfen.', 1],
      ['Jemand, den du nicht kennst, bietet dir Süßigkeiten an, wenn du mitkommst.', 1],
      ['Ein Fremder sagt, deine Mama schickt ihn, um dich abzuholen.', 1],
      ['Du gehst im Dunkeln allein durch einen leeren Park nach Hause.', 1],
      ['Ein Fremder sagt, du sollst ein Geheimnis vor deiner Familie haben.', 1],
    ] },
    choose: { ask: 'Was machst du?', items: [
      ['Ein Auto hält an. Der Fahrer sagt: „Steig ein, ich fahre dich nach Hause.“', 'Nein sagen, in die andere Richtung weggehen und es einem Erwachsenen sagen.', 'Einsteigen, weil es regnet.', 'Zum Auto gehen und kurz mit dem Fahrer reden.'],
      ['Du hast dich im Einkaufszentrum verlaufen.', 'Eine Verkäuferin an der Kasse um Hilfe bitten.', 'Hinausgehen und draußen suchen.', 'Mit dem ersten Menschen mitgehen, der dich anlächelt.'],
      ['Ein Fremder auf dem Spielplatz sagt, du darfst einen Welpen sehen, wenn du zu seinem Auto kommst.', 'Nein sagen, weggehen und es deinen Eltern sagen.', 'Schnell den Welpen anschauen.', 'Es geheim halten und den Welpen anschauen.'],
      ['Ein Erwachsener, den du nicht kennst, bittet dich, Taschen zu seinem Transporter zu tragen.', 'Nein sagen. Erwachsene fragen andere Erwachsene.', 'Helfen, weil nett sein gut ist.', 'Mitgehen, wenn der Weg kurz ist.'],
      ['Ein Fremder im Park fragt, wie du heißt und wo du wohnst.', 'Nicht antworten. Zu deinen Eltern gehen.', 'Es ihm sagen, weil er nett wirkt.', 'Ihm deine Straße sagen, aber nicht deinen Namen.'],
    ] },
    write: { frames: [
      { prompt: 'Schreibe die drei Schritte auf, wenn ein Fremder sagt: „Komm mit!“', accept: 'Nein sagen, weggehen, einem Erwachsenen erzählen, dem man vertraut (in eigenen Worten)' },
      { prompt: 'Wen kannst du um Hilfe bitten, wenn du dich in einem Geschäft verlaufen hast?', accept: 'einen Polizisten oder eine Verkäuferin an der Kasse' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* G2-816 Online sicher. Changed: the class chat; consequences as German schools name them. */
  'G2-816': {
    lines: L('HSU1/2.1.2.1 SU.1-2.2.3.2'),
    teach: 'Unsichere Anfragen im Internet: Jemand fragt nach Name, Adresse, Schule, Passwort oder einem Foto, will sich treffen oder sagt, man soll es geheim halten. Was hilft: nicht antworten, nichts anklicken und es einem Erwachsenen zeigen, dem man vertraut. Vor dem Herunterladen, Kaufen, Chatten oder Teilen einen Erwachsenen fragen, denn Erwachsene können prüfen, was sicher ist. Cybermobbing (gemeine Nachrichten, Fotos oder Beiträge im Internet) tut weh; es kann zu Ärger in der Schule, weniger Zeit am Gerät und zu verlorenen Freunden führen.',
    learn: { title: 'Sicher im Internet', lines: ['Unsichere Anfragen: Jemand will deine Adresse, deine Schule, dein Passwort oder ein Foto, will dich treffen oder sagt, du sollst es geheim halten. Antworte nicht. Zeig es einem Erwachsenen.', 'Frag einen Erwachsenen, bevor du etwas herunterlädst, kaufst, chattest oder teilst. Cybermobbing tut weh und gibt Ärger.'], pic: 'classroom/tablet' },
    sort: { free: true, cols: ['sicher', 'unsichere Anfrage'], lead: 'Kreise bei jeder Karte „sicher“ oder „unsichere Anfrage“ ein.', cards: [
      ['Deine Lehrerin meldet dich in der Lese-App der Klasse an.', 0],
      ['Oma ruft per Video an, und Mama ist dabei.', 0],
      ['Mama hilft dir, deinem Cousin einen Geburtstagsgruß zu schicken.', 0],
      ['Papa sucht mit dir ein Mathespiel zum Herunterladen aus.', 0],
      ['Jemand aus einem Online-Spiel fragt: „Auf welche Schule gehst du?“', 1],
      ['Jemand, den du nicht kennst, will ein Foto von dir.', 1],
      ['Eine Nachricht: „Sag deiner Familie nichts von uns.“', 1],
      ['Ein Fenster: „Gib dein Passwort ein und gewinne!“', 1],
      ['Ein Fremder aus einem Online-Spiel will dich im Park treffen.', 1],
    ] },
    choose: { items: [
      { s: 'Jemand aus einem Online-Spiel schreibt: „Lass uns im Park treffen.“', q: 'Was machst du?', right: 'Nicht antworten. Es einem Erwachsenen zeigen.', wrong: ['Zusagen, wenn es am Tag ist.', 'Fragen, wie er aussieht und wo er wohnt.'] },
      { s: 'Warum fragst du einen Erwachsenen, bevor du ein neues Spiel herunterlädst?', q: 'Kreuze die beste Antwort an.', right: 'Ein Erwachsener kann prüfen, ob es sicher ist.', wrong: ['Erwachsene sagen einfach gern Nein.', 'Damit das Spiel auf dem Tablet schneller läuft.'] },
      { s: 'Kinder schreiben im Klassenchat gemeine Nachrichten über Ana.', q: 'Was kann passieren?', right: 'Ana ist traurig, und die Kinder bekommen Ärger.', wrong: ['Nichts passiert, weil es nur im Internet ist.', 'Ana findet es lustig und lacht mit den anderen.'] },
      { s: 'Jemand schickt dir im Internet eine gemeine Nachricht.', q: 'Was machst du?', right: 'Nicht antworten. Sie einem Erwachsenen zeigen.', wrong: ['Eine noch gemeinere Nachricht zurückschicken.', 'Sie löschen und niemandem etwas sagen.'] },
      { s: 'Eine Internetseite will deine Adresse, damit du Sticker geschenkt bekommst.', q: 'Was machst du?', right: 'Zuerst einen Erwachsenen fragen.', wrong: ['Sie schnell eintippen.', 'Die Adresse deines Freundes eintippen.'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe eine unsichere Anfrage im Internet auf und was du dann machst.', accept: 'eine unsichere Anfrage (Adresse, Schule, Passwort, Foto, Treffen, Geheimnis) und: nicht antworten und es einem Erwachsenen zeigen' },
      { prompt: 'Warum fragst du einen Erwachsenen, bevor du im Internet chattest oder etwas teilst?', accept: 'ein richtiger Grund (ein Erwachsener kann prüfen, was sicher ist, und hilft, mich zu schützen)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },
};

/* G2-913, the German twin of G1-832 (How Big Is a Portion? baseball, deck of cards, golf ball, frisbee: US objects): the
 * G1-832 layout with the Handmaß of the BZfE (the child's own hand measures the portion). Every measure differs from
 * the others in kind (Faust, Handfläche, Hand voll, zwei Hände voll, Daumen, zwei Finger), and the measures that also fit
 * a food are never offered beside it. */
TX1['G2-913'] = {
  lines: L('HSU1/2.2.1.5 SU.2.1.s1'),
  teach: 'Die eigene Hand ist ein gutes Maß für eine Portion, denn sie wächst mit dem Kind mit (Handmaß des Bundeszentrums für Ernährung): ein Apfel oder eine Birne ist so groß wie die Faust; eine Portion Beeren oder Weintrauben passt in eine Hand; Gemüse, zum Beispiel Brokkoli oder Salat, sind zwei Hände voll; eine Scheibe Brot ist so groß wie die ganze Hand; ein Stück Fleisch oder Fisch ist so groß wie die Handfläche; ein Stück Käse ist so groß wie zwei Finger; Butter für ein Brot ist so viel wie die Daumenspitze. Lassen Sie die Kinder ihre Hände neben echtes Obst und Brot halten.',
  learn: { title: 'Wie groß ist eine Portion?', lines: ['Deine Hand ist ein gutes Maß für eine Portion. Sie wächst mit dir mit.', 'Ein Apfel ist so groß wie deine Faust. Bei Gemüse sind es zwei Hände voll. Ein Stück Fisch ist so groß wie deine Handfläche.'] },
  match: { lead: 'Wie groß ist eine gute Portion? Kreise ein.', items: [
    ['ein Apfel', 'deine Faust', 'fruits/apple', ['eine Hand voll']],
    ['Weintrauben', 'eine Hand voll', 'breakfast/grapes', ['deine Faust', 'zwei Hände voll']],
    ['Brokkoli', 'zwei Hände voll', 'vegetables/broccoli', ['eine Hand voll']],
    ['eine Scheibe Brot', 'deine ganze Hand', 'At the Supermarket/bread', ['deine Handfläche']],
    ['ein Stück Fisch', 'deine Handfläche', 'At the Supermarket/fish', ['deine ganze Hand']],
    ['ein Stück Käse', 'zwei Finger', 'At the Supermarket/cheese', ['deine Daumenspitze']],
    ['Butter für ein Brot', 'deine Daumenspitze', 'At the Supermarket/butter', ['zwei Finger']],
  ] },
  sort: { free: true, cols: ['gerade richtig', 'zu viel'], lead: 'Ist es für ein Kind eine gute Portion oder zu viel? Kreise ein.', cards: [
    ['ein Stück Fisch so groß wie deine Handfläche', 0],
    ['ein Apfel so groß wie deine Faust', 0],
    ['eine Hand voll Weintrauben', 0],
    ['ein Stück Käse so groß wie zwei Finger', 0],
    ['zwei Hände voll Salat', 0],
    ['eine ganze Tüte Chips', 1],
    ['eine Rührschüssel voller Frühstücksflocken', 1],
    ['drei große Kugeln Eis', 1],
    ['ein Schnitzel so groß wie der ganze Teller', 1],
    ['eine ganze Pizza für ein Kind', 1],
  ] },
  write: { frames: [
    { prompt: 'Was hast du heute gegessen? Wie groß war die Portion? Vergleiche mit deiner Hand.', accept: 'ein Lebensmittel und ein passendes Handmaß (Faust, Handfläche, eine Hand voll, zwei Hände voll, Daumen, zwei Finger)' },
    { prompt: 'Male oder schreibe: Wie groß ist eine gute Portion Gemüse?', accept: 'zwei Hände voll, gemalt oder geschrieben' },
  ] },
  plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:3', 'sort:3'], 3: ['match:4', 'sort:2', 'write'] },
};

/* ================================================================ tx2 (data/curr-en/tx2.js) */
const EN2 = require('../curr-en/tx2.js');
const clone = (x) => JSON.parse(JSON.stringify(x));
const TX2 = {
  /* G2-910, the German twin of G1-845 (two families celebrate Thanksgiving): two families celebrate Silvester, a feast
   * almost every family in Germany keeps, in their own ways. No picture (the library has none of Silvester). */
  'G2-910': {
    lines: L('SU.1.3.s1 HSU1/2.4.1.3'),
    teach: 'Lesen Sie die Texte über die beiden Familien gemeinsam. Vergleichen Sie: Was machen beide Familien, was macht nur eine? Sprechen Sie dann über Traditionen (was eine Familie immer wieder macht: ein Essen, ein Lied, eine Geschichte, eine Sprache) und warum sie wichtig sind: Sie zeigen Kindern, wer sie sind, verbinden sie mit den Großeltern und erinnern an die Herkunft der Familie. Jede Art zu feiern ist eine gute Art.',
    note: 'Nicht jede Familie feiert Silvester: Jedes Kind darf von irgendeinem Festtag oder einer Tradition seiner Familie erzählen. Kein Kind muss etwas erzählen, das es nicht erzählen möchte.',
    sensitive: true,
    learn: { title: 'Zwei Familien feiern Silvester', lines: ['Familie Nowak feiert bei der Oma. Sie essen Raclette und Berliner, schauen um Mitternacht das Feuerwerk an und wünschen sich ein frohes neues Jahr auf Polnisch und auf Deutsch.', 'Familie Kaya feiert in ihrer Wohnung. Sie essen Raclette, spielen Brettspiele bis Mitternacht und wünschen sich am Tisch ein frohes neues Jahr.'] },
    sort: { cols: ['Familie Nowak', 'beide', 'Familie Kaya'], lead: 'Wer macht das? Kreise „Familie Nowak“, „beide“ oder „Familie Kaya“ ein.', cards: [
      ['essen Raclette', 1], ['wünschen sich ein frohes neues Jahr', 1], ['feiern zusammen als Familie', 1],
      ['essen Berliner', 0], ['schauen das Feuerwerk an', 0], ['sprechen Polnisch und Deutsch', 0], ['feiern bei der Oma', 0],
      ['spielen Brettspiele', 2], ['bleiben bis Mitternacht am Spieltisch', 2], ['feiern in ihrer eigenen Wohnung', 2],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Warum haben Familien Traditionen?', 'Sie erinnern Familien daran, wer sie sind und woher sie kommen.', 'Damit alle Familien auf der Welt genau gleich feiern.', 'Damit Familien vergessen, was früher einmal war.'],
      ['Anas Oma singt mit ihr Lieder auf Türkisch. Warum ist das wichtig?', 'Ana kann mit ihrer Oma sprechen und die Sprache ihrer Familie behalten.', 'Ana darf mit ihren Freunden in der Schule kein Deutsch mehr sprechen.', 'Ana vergisst ihre Oma und ihre Familie.'],
      ['Familie Lange backt jedes Jahr im Dezember zusammen Plätzchen. Was ist das?', 'eine Familientradition', 'eine Regel für die ganze Schule', 'ein Spiel für die Pause'],
      ['Sams Familie erzählt jedes Jahr eine Geschichte von seinem Uropa. Wobei hilft das Sam?', 'Er erinnert sich an die Geschichte seiner Familie.', 'Er lernt dabei, sich allein die Schuhe zu binden.', 'Er lernt dabei, ohne Stützräder Fahrrad zu fahren.'],
      ['Zwei Familien feiern dasselbe Fest auf verschiedene Weise. Was stimmt?', 'Beide Arten sind gut.', 'Nur eine Art ist richtig.', 'Keine Familie feiert.'],
      ['Warum spricht eine Familie zu Hause vielleicht zwei Sprachen?', 'um die Familiensprache zu behalten und Deutsch zu lernen', 'weil die eine Sprache besser und schöner ist als die andere', 'weil die Schule jeder Familie zwei Sprachen vorschreibt'],
    ] },
    venn: { frames: [
      { prompt: 'Wie feiert deine Familie ein Fest? Vergleiche mit Familie Nowak. Schreibe oder male.', a: 'meine Familie', b: 'Familie Nowak', accept: 'Richtiges vom eigenen Fest der Familie; in der Mitte steht, was die eigene Familie und Familie Nowak beide machen (zum Beispiel zusammen essen, sich etwas wünschen)' },
      { prompt: 'Wie feiert deine Familie ein Fest? Vergleiche mit Familie Kaya. Schreibe oder male.', a: 'meine Familie', b: 'Familie Kaya', accept: 'Richtiges vom eigenen Fest der Familie; in der Mitte steht, was die eigene Familie und Familie Kaya beide machen (zum Beispiel zusammen essen, sich etwas wünschen)' },
    ] },
    write: { frames: [
      { prompt: 'Schreibe eine Tradition deiner Familie auf. Warum ist sie dir wichtig?', rows: 2, accept: 'eine Tradition der Familie (ein Essen, ein Lied, eine Geschichte, eine Sprache, ein Festtag) und ein Grund, warum sie wichtig ist' },
      { prompt: 'Welche Sprache oder welches Lied gehört zu deiner Familie? Warum ist es wichtig?', rows: 2, accept: 'eine Sprache, ein Lied oder ein Spruch der Familie und ein Grund, warum es wichtig ist' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:1', 'venn'] },
  },

  /* G1-846 Was eine Familie zum Leben braucht. Changed: food bank -> die Tafel; renting a flat is the German norm. */
  'G1-846': {
    lines: L('HSU1/2.1.2.2 SU.1.2.s1'),
    teach: 'Jede Familie braucht Essen, Kleidung und eine Wohnung. Familien sorgen auf verschiedene Weise dafür: Sie kaufen Essen oder bauen es im Garten an, kaufen Kleidung oder nähen sie, mieten eine Wohnung, kaufen ein Haus oder bauen eins. Vergleichen Sie zwei Familien: Was sie brauchen, ist gleich; wie sie es bekommen, kann verschieden sein.',
    note: 'Manche Familien bekommen Lebensmittel oder Kleidung von der Tafel, der Kleiderkammer, der Gemeinde oder von Verwandten: Jede Art ist eine gute Art. Fragen Sie nie, was sich eine Familie nicht leisten kann.',
    learn: { title: 'Was eine Familie zum Leben braucht', lines: ['Jede Familie braucht Essen, Kleidung und eine Wohnung.', 'Familien sorgen auf verschiedene Weise dafür. Sie kaufen Essen oder bauen es an. Sie kaufen Kleidung oder nähen sie. Sie mieten eine Wohnung, kaufen ein Haus oder bauen eins.'], pic: 'miscellaneous/house' },
    sort: { cols: ['Essen', 'Kleidung', 'Wohnung'], lead: 'Wofür sorgt die Familie? Kreise „Essen“, „Kleidung“ oder „Wohnung“ ein.', cards: [
      ['Familie Weber baut im Garten Bohnen an.', 0], ['Papa kauft im Laden Reis.', 0], ['Opa angelt Fische im See.', 0], ['Mama backt zu Hause Brot.', 0],
      ['Mama näht ein Kleid für Lilly.', 1], ['Die Familie kauft Winterjacken.', 1], ['Tante Rosa strickt warme Socken.', 1], ['Jamal bekommt im Geschäft neue Schuhe.', 1],
      ['Familie Schmidt mietet eine Wohnung.', 2], ['Handwerker bauen für Familie Jung ein neues Haus.', 2], ['Die Familie repariert das Dach ihres Hauses.', 2], ['Familie Wolf kauft ein Haus.', 2],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Familie Weber baut Tomaten an. Familie Nguyen kauft Tomaten im Laden. Was ist bei beiden gleich?', 'Beide Familien sorgen für Essen.', 'Beide Familien haben einen Garten.', 'Beide Familien kaufen Kleidung.'],
      ['Familie Weber baut Tomaten an. Familie Nguyen kauft Tomaten im Laden. Was ist verschieden?', 'Eine Familie baut ihr Essen an, die andere kauft es.', 'Eine Familie braucht Essen, die andere nicht.', 'Beide Familien kaufen ihr Essen im Laden.'],
      ['Familie Braun wohnt in einer Wohnung in der Stadt. Familie Huber wohnt auf einem Bauernhof. Wofür sorgen beide Häuser?', 'für eine Wohnung', 'für Essen', 'für Kleidung'],
      ['Mias Mama näht Mias Kleid. Leos Papa kauft Leos Hemd. Was ist gleich?', 'Beide sorgen für Kleidung.', 'Beide sorgen für eine Wohnung.', 'Beide Kinder haben ihre Kleidung selbst gemacht.'],
      ['Eine Familie kocht Reis mit Bohnen. Eine andere Familie kocht Nudeln. Was ist gleich?', 'Beide Familien sorgen für Essen.', 'Beide Familien essen dasselbe.', 'Keine Familie braucht Essen.'],
      ['Warum sorgen Familien auf verschiedene Weise für dasselbe?', 'Sie wohnen an anderen Orten und haben andere Arbeit und Bräuche.', 'Manche Familien brauchen gar nichts zum Leben, auch kein Essen.', 'Es gibt nur eine richtige Art, und die anderen machen es falsch.'],
    ] },
    write: { frames: [
      { prompt: 'Was braucht eine Familie? Wie sorgt deine Familie dafür?', rows: 2, accept: 'etwas, das eine Familie braucht (Essen, Kleidung, Wohnung), und ein richtiger Weg, wie die Familie dafür sorgt' },
      { prompt: 'Was braucht eine Familie? Wie könnte eine andere Familie anders dafür sorgen?', rows: 2, accept: 'etwas, das eine Familie braucht, und ein anderer Weg (anbauen statt kaufen, nähen statt kaufen, mieten statt bauen)' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:2', 'write'] },
  },

  /* G2-826 Abstimmen mit Strichliste. Changed: the poll themes German; the US president -> the Bundestag. */
  'G2-826': {
    lines: L('HSU1/2.1.1.3 SU.1.1.s3'),
    teach: 'Stimmen Sie zuerst in der Klasse wirklich ab (zum Beispiel im Klassenrat): Jedes Kind hat eine Stimme, die Stimmen werden mit einer Strichliste gezählt, und der Vorschlag mit den meisten Stimmen gewinnt. Dann lesen die Kinder die Strichliste auf dem Blatt. Sprechen Sie darüber, warum Abstimmen gerecht ist: Alle dürfen mitbestimmen, jede Stimme zählt gleich viel, und alle halten sich an das Ergebnis. Mehr als die Hälfte der Stimmen heißt Mehrheit; ein Vorschlag kann die meisten Stimmen haben, ohne die Mehrheit zu haben.',
    vote: { polls: [
      { q: 'Welches Buch soll unsere Klasse als Nächstes lesen?', choices: ['Dinosaurier', 'Weltraum', 'Tiere im Meer'] },
      { q: 'Wohin soll unser Klassenausflug gehen?', choices: ['in den Zoo', 'ins Museum', 'auf den Bauernhof'] },
      { q: 'Was soll unsere Klasse im Schulgarten pflanzen?', choices: ['Tomaten', 'Sonnenblumen', 'Möhren'] },
    ], asks: { 1: ['most', 'fewest', 'count'], 2: ['most', 'more', 'total'], 3: ['most', 'more', 'total', 'half'] }, halfMix: true },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Warum hat jedes Kind nur eine Stimme?', 'damit die Abstimmung für alle gerecht ist', 'damit die Abstimmung sehr lange dauert', 'damit die Lehrerin aussuchen kann'],
      ['Woher weiß die Klasse, welcher Vorschlag gewonnen hat?', 'Der Vorschlag mit den meisten Stimmen gewinnt.', 'Der Vorschlag mit den wenigsten Stimmen gewinnt.', 'Das lauteste Kind bestimmt.'],
      ['Was machst du, wenn dein Vorschlag nicht gewinnt?', 'Ich halte mich an das Ergebnis und mache mit.', 'Ich mache nicht mit.', 'Ich will immer wieder abstimmen, bis ich gewinne.'],
      ['Warum stimmt eine Klasse manchmal geheim auf Zetteln ab?', 'damit jedes Kind frei wählen kann', 'damit die Stimmen verloren gehen', 'damit niemand die Stimmen zählen kann'],
      ['Wer darf in Deutschland den Bundestag wählen?', 'Erwachsene ab 18 Jahren, die Deutsche sind', 'nur Kinder, die schon lesen können', 'nur der Bundeskanzler und die Minister'],
    ] },
    write: { frames: [
      { prompt: 'Warum ist Abstimmen eine gerechte Art, etwas zu entscheiden? Schreibe zwei Gründe.', rows: 3, accept: 'Gründe wie: alle dürfen mitbestimmen, jede Stimme zählt gleich, die meisten Stimmen gewinnen, alle halten sich an das Ergebnis' },
      { prompt: 'Worüber soll unsere Klasse als Nächstes abstimmen? Schreibe die Frage und drei Vorschläge auf.', rows: 3, accept: 'eine gerechte Frage für die Klasse mit drei Vorschlägen' },
    ] },
    plan: { 1: ['vote'], 2: ['vote', 'choose:2'], 3: ['vote', 'write'] },
  },

  /* G2-835 Wer stellt her, wer kauft? «producer / consumer» as a Klasse-2 page says it: wer arbeitet und herstellt
   * (Waren oder einen Dienst), wer kauft oder nutzt. */
  'G2-835': {
    lines: L('SU.1.2.s1 HSU1/2.1.2.3'),
    teach: 'Wer arbeitet und herstellt, macht Waren (Brot, Möbel, Kleidung) oder leistet einen Dienst für andere (Haare schneiden, Zähne behandeln, Bus fahren). Wer kauft oder nutzt, bekommt diese Waren und Dienste. Alle Menschen kaufen und nutzen etwas, und die meisten Erwachsenen arbeiten und stellen auch etwas her: Eine Bäckerin backt bei der Arbeit Brot und kauft nach der Arbeit Schuhe.',
    learn: { title: 'Herstellen und kaufen', lines: ['Wer arbeitet, stellt Waren her oder leistet einen Dienst für andere. Wer kauft oder nutzt, bekommt Waren und Dienste.', 'Die meisten Menschen machen beides: Eine Bäckerin backt bei der Arbeit Brot, und nach der Arbeit kauft sie Schuhe.'], pic: 'occupations/baker' },
    sort: { free: true, cols: ['stellt her oder leistet einen Dienst', 'kauft oder nutzt'], lead: 'Was macht die Person gerade? Kreise ein.', cards: [
      ['Eine Bäckerin backt Brötchen für ihren Laden.', 0], ['Ein Bauer erntet Äpfel.', 0], ['Eine Zahnärztin behandelt die Zähne eines Kindes.', 0], ['Frau Lehmann näht Kleider für ihren Laden.', 0], ['Ein Tischler baut einen Tisch.', 0], ['Ben verkauft Limonade, die er selbst gemacht hat.', 0],
      ['Mia kauft eine Tüte Äpfel.', 1], ['Papa lässt sich beim Friseur die Haare schneiden.', 1], ['Eine Familie isst im Restaurant.', 1], ['Tom kauft ein Spielzeugauto.', 1], ['Oma fährt mit dem Stadtbus.', 1], ['Ana leiht in der Bücherei ein Buch aus.', 1],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Frau Demir backt in ihrer Bäckerei Brot. Danach kauft sie im Laden Mehl. Was macht sie?', 'beides: sie stellt her und sie kauft', 'nur herstellen: sie kauft nie etwas', 'nur kaufen: sie stellt nichts her'],
      ['Ein Bauer baut Mais an. Dann kauft er einen neuen Traktor. Was macht er beim Traktor?', 'er kauft', 'er stellt her'],
      ['Eine Busfahrerin fährt Menschen zur Arbeit. Was macht sie, wenn sie den Bus fährt?', 'sie leistet einen Dienst', 'sie kauft'],
      ['Die Busfahrerin isst in einem Café zu Mittag. Was macht sie jetzt?', 'sie kauft', 'sie leistet einen Dienst'],
      ['Warum machen die meisten Erwachsenen beides, herstellen und kaufen?', 'Sie stellen etwas her oder helfen anderen und kaufen, was sie brauchen.', 'Sie kaufen nur ein und arbeiten nie, auch nicht ein bisschen.', 'Sie stellen nur etwas her und kaufen nie, was sie zum Leben brauchen.'],
      ['Unsere Klasse verkauft beim Schulfest selbst gebackene Kekse. Was macht die Klasse?', 'sie stellt her', 'sie kauft'],
      ['Du kaufst beim Bücherflohmarkt ein Buch. Was machst du?', 'ich kaufe', 'ich stelle her'],
    ] },
    write: { frames: [
      { prompt: 'Denk an einen Erwachsenen, den du kennst. Was stellt die Person her oder welchen Dienst leistet sie? Was kauft sie?', rows: 3, accept: 'eine Arbeit, bei der Waren entstehen oder anderen geholfen wird, und etwas, das die Person kauft oder nutzt' },
      { prompt: 'Was kaufst oder nutzt du? Was könntest du herstellen oder für andere tun?', rows: 3, accept: 'etwas, das das Kind kauft oder nutzt, und etwas, das das Kind herstellen oder für andere tun könnte' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:3'], 3: ['choose:3', 'write'] },
  },

  /* G2-911, the German twin of G2-831 (past, present, future with Texas history): German history a Klasse-2 child can
   * picture (Schiefertafel, Postkutsche, Ritter, die erste Eisenbahn 1835, Carl Benz 1886). */
  'G2-911': {
    lines: L('SU.6.2.s1 HSU1/2.4.1.1'),
    teach: 'Vergangenheit ist, was schon passiert ist; Gegenwart ist jetzt; Zukunft ist, was noch nicht passiert ist. Früher (vor langer Zeit, bevor wir geboren waren) ist die Vergangenheit, heute ist die Gegenwart. Achten Sie auf die Wörter: gestern, früher, letztes Jahr (Vergangenheit); heute, jetzt, dieses Jahr (Gegenwart); morgen, nächstes Jahr, irgendwann (Zukunft).',
    learn: { title: 'Vergangenheit, Gegenwart und Zukunft', lines: ['Die Vergangenheit ist, was schon passiert ist. Die Gegenwart ist jetzt. Die Zukunft ist, was noch nicht passiert ist.', 'Früher heißt: vor langer Zeit, bevor wir geboren waren. Heute heißt: in der Zeit, in der wir jetzt leben.'], pic: null },
    sort: { cols: ['Vergangenheit', 'Gegenwart', 'Zukunft'], lead: 'Wann ist das? Kreise „Vergangenheit“, „Gegenwart“ oder „Zukunft“ ein.', cards: [
      ['Gestern habe ich Pfannkuchen gegessen.', 0], ['Früher schrieben Kinder auf Schiefertafeln.', 0], ['1835 fuhr die erste Eisenbahn in Deutschland.', 0], ['Letzten Sommer waren wir am Meer.', 0],
      ['Heute scheint die Sonne.', 1], ['Gerade lese ich ein Buch.', 1], ['Dieses Jahr bin ich in der zweiten Klasse.', 1], ['Jetzt haben viele Familien ein Handy.', 1],
      ['Morgen haben wir Kunst.', 2], ['Nächstes Jahr komme ich in die dritte Klasse.', 2], ['Irgendwann leben vielleicht Menschen auf dem Mars.', 2], ['Nächste Woche gehen wir in den Zoo.', 2],
    ] },
    choose: { lead: 'Lies jede Aufgabe. Kreise die bessere Antwort ein.', ask: 'Ist das früher oder heute?', items: [
      ['Kinder gehen in eine Dorfschule mit nur einem Klassenzimmer und schreiben auf Schiefertafeln.', 'früher', 'heute'],
      ['Eine Postkutsche bringt Briefe von Stadt zu Stadt.', 'früher', 'heute'],
      ['Ritter wohnen auf einer Burg.', 'früher', 'heute'],
      ['Ein Bauer pflügt sein Feld mit zwei Pferden.', 'früher', 'heute'],
      ['Ein Mädchen liest ein Buch auf dem Tablet.', 'heute', 'früher'],
      ['Eine Familie spricht mit Oma und Opa über einen Videoanruf.', 'heute', 'früher'],
      ['Menschen schicken E-Mails und Nachrichten mit dem Handy.', 'heute', 'früher'],
      ['Astronautinnen und Astronauten leben auf der Internationalen Raumstation.', 'heute', 'früher'],
    ] },
    order: { what: 'Ereignisse', lists: [
      { head: 'Wie hat sich das Reisen verändert?', steps: ['1835 fährt die erste Eisenbahn in Deutschland von Nürnberg nach Fürth.', '1886 baut Carl Benz das erste Auto.', '1903 fliegt das erste Flugzeug mit Motor.', '1969 landen Menschen auf dem Mond.'] },
      { head: 'Wie hat sich das Senden von Nachrichten verändert?', steps: ['Vor langer Zeit bringen Postkutschen die Briefe.', '1861 baut Philipp Reis das erste Telefon.', '1971 wird die erste E-Mail verschickt.', 'Heute schicken Menschen Nachrichten mit dem Handy.'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe über unsere Schule: einen Satz über früher, einen über heute und einen über die Zukunft.', rows: 3, accept: 'drei Sätze mit den passenden Zeitwörtern (Vergangenheit: früher, letztes Jahr; Gegenwart: jetzt, heute; Zukunft: nächstes Jahr, irgendwann)' },
      { prompt: 'Schreibe über dich: einen Satz über früher, einen über heute und einen über die Zukunft.', rows: 3, accept: 'drei Sätze mit den passenden Zeitwörtern (Vergangenheit: als ich klein war; Gegenwart: jetzt; Zukunft: wenn ich groß bin)' },
    ] },
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:4'], 3: ['order', 'write'] },
  },
};

/* G2-912, the German twin of G2-832 (timelines of Texas history): a timeline of travel, of the bicycle (Karl Drais'
 * Laufmaschine 1817, Mannheim) and of a German child's own life (Einschulung at six). */
{
  const lists = [
    { title: 'Eine Zeitleiste vom Reisen', from: 1820, to: 1920, step: 10, apartMax: 30, events: [[1835, 'Die erste Eisenbahn'], [1881, 'Die erste|Straßenbahn'], [1886, 'Das erste Auto'], [1903, 'Das erste Flugzeug|mit Motor']] },
    { title: 'Eine Zeitleiste vom Fahrrad', from: 1800, to: 1900, step: 10, apartMax: 30, events: [[1817, 'Karl Drais’ Laufmaschine'], [1861, 'Das Fahrrad|bekommt Pedale'], [1885, 'Fahrrad mit Kette'], [1888, 'Fahrrad mit|Luftreifen']] },
    { title: 'Leas Zeitleiste', from: 2017, to: 2026, step: 1, apartMax: 30, events: [[2018, 'Lea wird geboren'], [2020, 'Leas Bruder|kommt zur Welt'], [2021, 'Lea kommt in die Kita'], [2024, 'Lea kommt in|die Schule']] },
  ];
  TX2['G2-912'] = {
    lines: L('SU.6.1.s2 HSU1/2.4.2.1'),
    teach: 'Eine Zeitleiste zeigt Ereignisse in der Reihenfolge, in der sie passiert sind, von links (früher) nach rechts (später). Die Kinder lesen die Jahreszahlen an der Leiste, finden jedes Ereignis und zählen die Jahre zwischen zwei Ereignissen: auf der Leiste in Zehnern und Einern, nie mehr als 30 Jahre. Dann legt jedes Kind eine Zeitleiste seines eigenen Lebens an.',
    timeline: { lists: clone(lists), asks: { 1: ['first', 'year', 'last'], 2: ['year', 'apart', 'first'], 3: ['apart', 'year'] } },
    timeline2: { lists: clone(lists), asks: { 1: ['first', 'year', 'last'], 2: ['year', 'apart', 'first'], 3: ['apart', 'year'] } },
    draw: { frames: [
      { prompt: 'Lege eine Zeitleiste deines Lebens an. Zeichne eine Linie, schreibe drei Jahre darauf und was in jedem Jahr passiert ist.', accept: 'eine Linie mit drei eigenen Jahren in der richtigen Reihenfolge und einem Ereignis zu jedem Jahr' },
      { prompt: 'Lege eine Zeitleiste von unserem Schuljahr an. Zeichne eine Linie, schreibe drei Monate darauf und was in jedem Monat passiert ist.', accept: 'eine Linie mit drei Monaten in der richtigen Reihenfolge und einem Ereignis der Klasse zu jedem Monat' },
    ] },
    plan: { 1: ['timeline'], 2: ['timeline2'], 3: ['timeline', 'draw'] },
  };
}

/* G2-833 Eine Karte mit Legende und Weg: the English maps, German words. Changed: the fire station's picture is the
 * library's fire truck (a brand on it, known bad): that place is a Brunnen (the fountain on the market square). */
{
  const e = clone(EN2['G2-833']);
  const PL = { home: ['Wohnhaus', 'miscellaneous/house'], school: ['Schule', 'art:school'], park: ['Spielplatz', 'activities/playground'], store: ['Supermarkt', 'At the Supermarket/cart'], library: ['Bücherei', 'classroom/book'], fire: ['Brunnen', 'miscellaneous/fountain'] };
  const KEYT = { route: 'Weg', start: 'Start', end: 'Ziel', street: 'Straße' };
  for (const g of ['grid', 'grid2']) {
    e[g].lead = 'Lies die Karte. Kreise die richtige Antwort ein.';
    for (const [k, [label, pic]] of Object.entries(PL)) e[g].places[k] = { label, pic };
    for (const m of e[g].maps) { m.title = 'Karte von unserem Ort'; for (const k of m.key) k.t = KEYT[k.t]; }
  }
  // review DE-SU-C row 8: the route starts, ends and passes at every kind of place: each English map six times, its places
  // turned through the six kinds (the route and the streets stay), so no place is the constant answer of a copy
  const KINDS = ['home', 'school', 'park', 'store', 'library', 'fire'];
  const turn = (k, rot) => KINDS[(KINDS.indexOf(k) + rot) % KINDS.length];
  for (const g of ['grid', 'grid2']) e[g].maps = KINDS.flatMap((x, rot) => e[g].maps.map((m) => ({ ...m, places: m.places.map(([k, r, c]) => [turn(k, rot), r, c]), passes: turn(m.passes, rot) })));
  e.lines = L('HSU1/2.5.1.5 SU.4.1.s1 SU.4.1.s2');
  e.teach = 'Eine Karte zeigt Orte von oben. Die Legende sagt, was die Zeichen bedeuten. Ein Weg führt von einem Ort zu einem anderen: Auf dieser Karte ist er eine rote gestrichelte Linie, die am Punkt beginnt und am Pfeil endet. Lesen Sie die Karte zusammen; dann zeichnet jedes Kind eine eigene Karte mit Legende und Weg.';
  e.draw = { frames: [
    { prompt: 'Zeichne eine Karte von deiner Wohnung. Zeige den Weg von deinem Bett zur Wohnungstür. Zeichne eine Legende dazu.', accept: 'eine Karte der Wohnung von oben mit einem Weg vom Bett zur Tür und einer Legende für ihre Zeichen' },
    { prompt: 'Zeichne eine Karte von unserer Schule. Zeige den Weg von unserem Klassenzimmer zur Turnhalle. Zeichne eine Legende dazu.', accept: 'eine Karte der Schule von oben mit einem Weg vom Klassenzimmer zur Turnhalle und einer Legende für ihre Zeichen' },
  ] };
  TX2['G2-833'] = e;
}

/* G2-830 Technik früher und heute. Changed: covered wagon -> Pferdekutsche; air conditioning -> die Heizung; basketball
 * -> ein Fußballspiel (the library's soccer picture); the US «movie theater» -> das Kino. */
TX2['G2-830'] = {
  lines: L('HSU1/2.4.2.3 SU.6.2.s1'),
  teach: 'Nachrichten weitergeben heißt: Menschen teilen einander etwas mit (Brief, Telefon, E-Mail, Videoanruf). Unterwegs sein heißt: Menschen und Waren kommen von einem Ort zum anderen (Kutsche, Zug, Auto, Flugzeug). Freizeit ist, was Menschen zum Spaß machen (Spiele, Kino, Sport). Technik hat alle drei verändert, und sie hat verändert, wie Menschen für Essen, Kleidung und Wohnung sorgen: Der Kühlschrank hält Essen frisch, der Traktor hilft Bauern, mehr anzubauen, die Heizung hält die Wohnung im Winter warm, Impfungen schützen vor Krankheiten.',
  learn: { title: 'Technik verändert unser Leben', lines: ['Mit Technik geben wir Nachrichten weiter, sind unterwegs und haben Spaß in der Freizeit.', 'Neue Technik hat das alles verändert. Sie hat auch verändert, wie Menschen für Essen, Kleidung und Wohnung sorgen.'], pic: 'around the house/telephone' },
  sort: { cols: ['Nachrichten', 'unterwegs sein', 'Freizeit'], lead: 'Wofür braucht man es? Kreise ein.', cards: [
    ['ein Telefon', 0, 'around the house/telephone'], ['ein Brief', 0, 'post office/letter'], ['ein Videoanruf', 0], ['eine E-Mail', 0], ['eine Zeitung', 0],
    ['ein Flugzeug', 1, 'vehicles/airplane'], ['ein Auto', 1, 'vehicles/car'], ['ein Zug', 1], ['ein Schulbus', 1], ['eine Pferdekutsche', 1],
    ['eine Spielkonsole', 2, 'toys/video_game'], ['ein Kino', 2], ['ein Spielplatz', 2, 'activities/playground'], ['ein Fußballspiel', 2, 'activities/soccer'], ['ein Brettspiel', 2],
  ] },
  match: { lead: 'Wie hilft es den Menschen? Kreuze an.', items: [
    ['der Kühlschrank', 'hält Essen länger frisch', 'around the house/refrigerator'],
    ['die Waschmaschine', 'wäscht Kleidung mit weniger Arbeit', 'around the house/washing_machine'],
    ['der Traktor', 'hilft Bauern, mehr anzubauen'],
    ['die Heizung', 'hält die Wohnung im Winter warm'],
    ['die Impfung', 'schützt Menschen vor Krankheiten'],
    ['der Elektroherd', 'kocht Essen ohne Holzfeuer', 'around the house/stove'],
  ] },
  choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
    ['Früher brauchte ein Brief viele Tage. Wie schicken Menschen heute schnell eine Nachricht?', 'mit einer E-Mail oder einer Handynachricht', 'mit einem Brief in der Pferdekutsche', 'mit einem Reiter quer durch das ganze Land'],
    ['Wie hat das Flugzeug das Reisen verändert?', 'Weite Reisen dauern Stunden statt Wochen.', 'Die Menschen reisen nicht mehr.', 'Reisen dauern viel länger als früher.'],
    ['Wie hat das elektrische Licht die Freizeit verändert?', 'Man kann auch abends lesen und spielen.', 'Alle müssen schlafen, wenn die Sonne untergeht.', 'Man kann nur mittags spielen, wenn die Sonne hoch steht.'],
    ['Wie hilft der Kühlschrank Familien beim Essen?', 'Das Essen bleibt länger frisch.', 'Das Essen kostet nichts mehr.', 'Familien brauchen kein Essen mehr.'],
    ['Wie hat der Traktor den Bauern geholfen?', 'Bauern können mehr säen und ernten.', 'Bauern bauen gar nichts mehr an.', 'Die Bauernhöfe wurden kleiner.'],
    ['Wie reisten die meisten Menschen über Land, bevor es Autos gab?', 'zu Fuß, zu Pferd und mit der Kutsche', 'mit dem Flugzeug und mit dem Hubschrauber', 'mit der Rakete und mit dem Motorrad'],
  ] },
  write: { frames: [
    { prompt: 'Such dir eine Erfindung aus. Wie hat sie das Nachrichtenschicken, das Reisen oder die Freizeit verändert?', rows: 3, accept: 'eine Erfindung und eine richtige Veränderung beim Nachrichtenschicken, Reisen oder in der Freizeit' },
    { prompt: 'Such dir eine Erfindung aus. Wie hat sie verändert, wie Familien für Essen, Kleidung oder Wohnung sorgen?', rows: 3, accept: 'eine Erfindung und eine richtige Veränderung beim Sorgen für Essen, Kleidung, Wohnung oder Gesundheit' },
  ] },
  plan: { 1: ['learn', 'sort:6'], 2: ['learn', 'sort:3', 'match:2'], 3: ['choose:3', 'write'] },
};

/* ================================================================ tx3 (data/curr-en/tx3.js) */
const TX3 = {
  /* G2-856 Nahrungskette. Changed: Erzeuger and Verbraucher (the German school words); the deer card left out (the
   * library deer is no Reh); the Lehrplan's own example Salat, Schnecke, Amsel as a question and a drawing (the library
   * has no Amsel, so it is never pictured). */
  'G2-856': {
    subject: 'science',
    lines: L('HSU1/2.3.1.i3 HSU1/2.3.1.4'),
    teach: 'Die Kinder sortieren Bilder von Pflanzen und Tieren: Pflanzen machen mit Sonnenlicht ihre Nahrung selbst (Erzeuger); Tiere fressen Pflanzen oder andere Tiere (Verbraucher). Dann bauen sie Nahrungsketten, die mit einer Pflanze beginnen. Der Pfeil zeigt immer zu dem, der frisst.',
    note: 'Jede Nahrungskette beginnt mit einem Erzeuger (einer Pflanze). Verbraucher sind auf Erzeuger und auf andere Verbraucher angewiesen.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'order'], 3: ['order', 'choose:1', 'draw'] },
    learn: { title: 'Erzeuger und Verbraucher', lines: ['Ein Erzeuger macht seine Nahrung mit Sonnenlicht selbst, so wie eine Pflanze.', 'Ein Verbraucher frisst Pflanzen oder andere Tiere.', 'Eine Nahrungskette beginnt mit einem Erzeuger.'] },
    sort: { free: true, cols: ['Erzeuger', 'Verbraucher'], chips: true, lead: 'Lies jede Karte. Kreise „Erzeuger“ oder „Verbraucher“ ein.', cards: [
      ['Gras', 0, 'spring/grass'], ['eine Eiche', 0, 'tree/oak'], ['eine Sonnenblume', 0, 'flowers/sunflower'], ['Klee', 0, 'flowers/clover'], ['Mais', 0, 'vegetables/corn'], ['Salat', 0, 'vegetables/lettuce'],
      ['ein Kaninchen', 1, 'animals/rabbit'], ['ein Fuchs', 1, 'animals/fox'], ['eine Eule', 1, 'forest creatures/owl'], ['ein Frosch', 1, 'reptiles and Amphibians/frog'], ['ein Igel', 1, 'forest creatures/hedgehog'], ['eine Schnecke', 1, 'insects and bugs/snail'],
    ] },
    order: { lists: [
      { head: 'Auf der Wiese: Beginne mit dem Erzeuger.', what: 'Nahrungskette', steps: ['Das Gras wächst in der Sonne.', 'Die Heuschrecke frisst das Gras.', 'Der Frosch frisst die Heuschrecke.'], pics: ['spring/grass', 'forest creatures/grasshopper', 'reptiles and Amphibians/frog'] },
      { head: 'Am Feldrand: Beginne mit dem Erzeuger.', what: 'Nahrungskette', steps: ['Der Klee wächst am Feldrand.', 'Das Kaninchen frisst den Klee.', 'Der Fuchs frisst das Kaninchen.'], pics: ['flowers/clover', 'animals/rabbit', 'animals/fox'] },
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Gras → Heuschrecke → Vogel', q: 'Wer ist der Erzeuger?', right: 'das Gras', wrong: ['die Heuschrecke', 'der Vogel'], g: 'prod' },
      { s: 'Klee → Kaninchen → Fuchs', q: 'Wer sind die Verbraucher?', right: 'das Kaninchen und der Fuchs', wrong: ['der Klee und das Kaninchen', 'nur der Klee'], g: 'cons' },
      { s: 'Eine Pflanze macht mit Sonnenlicht ihre Nahrung selbst.', q: 'Was ist die Pflanze?', right: 'ein Erzeuger', wrong: ['ein Verbraucher', 'ein Jäger'], g: 'plant' },
      { s: 'Ein Reh frisst Blätter.', q: 'Was ist das Reh?', right: 'ein Verbraucher', wrong: ['ein Erzeuger', 'eine Pflanze'], g: 'deer' },
      { s: 'Eichel → Eichhörnchen → Habicht', q: 'Was passiert mit dem Habicht, wenn es keine Eichhörnchen mehr gibt?', right: 'Er hat weniger zu fressen.', wrong: ['Er macht seine Nahrung selbst.', 'Er frisst die Eicheln.'], g: 'hawk' },
      { s: 'Salat → Schnecke → Amsel', q: 'Wer frisst wen?', right: 'Die Schnecke frisst den Salat, die Amsel frisst die Schnecke.', wrong: ['Der Salat frisst die Schnecke, die Schnecke frisst die Amsel.', 'Die Amsel frisst den Salat, die Schnecke frisst die Amsel.'], g: 'amsel' },
    ] },
    draw: { frames: [
      { prompt: 'Male eine Nahrungskette mit einem Erzeuger und zwei Verbrauchern. Schreibe die Namen dazu.', accept: 'eine Pflanze als Erzeuger, dann zwei Tiere als Verbraucher, in der Reihenfolge des Fressens, mit Pfeilen zu dem, der frisst', h: 170 },
      { prompt: 'Male eine Nahrungskette aus dem Garten: Salat, Schnecke, Amsel. Zeichne die Pfeile ein.', accept: 'Salat, dann Schnecke, dann Amsel, mit Pfeilen zu dem, der frisst (Salat → Schnecke → Amsel)', h: 170 },
    ] },
  },

  /* G2-858 Drücken und Stoßen. Changed: bumper cars -> Autoscooter; wagon -> Bollerwagen; bowling -> Kegeln. */
  'G2-858': {
    subject: 'science',
    lines: L('SU.5.1.s1 HSU1/2.6.2.2'),
    teach: 'Die Kinder drücken Knete zusammen, lassen Spielzeugautos zusammenstoßen und rollen einen Ball gegen die Wand. Fragen Sie: „Was hat gegen was gedrückt? Hat etwas seine Form verändert?“ Dann testen sie einen leichten und einen kräftigen Stoß an einem Spielzeugauto und messen, wie weit es fährt.',
    note: 'Wenn Gegenstände sich berühren oder zusammenstoßen, drücken sie gegeneinander; weiche Gegenstände können ihre Form verändern. Ein kräftigerer Stoß oder Zug verändert die Bewegung mehr: Der Gegenstand wird schneller und kommt weiter.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'order'], 3: ['choose:1', 'order', 'write'] },
    learn: { title: 'Stoßen verändert etwas', lines: ['Wenn Gegenstände zusammenstoßen, drücken sie gegeneinander.', 'Ein Druck kann die Form eines Gegenstands verändern.', 'Ein kräftiger Stoß macht einen Gegenstand schneller, und er kommt weiter.'], pic: 'toys/ball' },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Du drückst eine Kugel aus Knete fest zusammen.', q: 'Was passiert?', right: 'Sie verändert ihre Form.', wrong: ['Sie wird schwerer.', 'Sie wird zu Wasser.'], g: 'clay' },
      { s: 'Zwei Autoscooter stoßen zusammen.', q: 'Was passiert?', right: 'Sie drücken gegeneinander und fahren in eine andere Richtung.', wrong: ['Sie werden beide größer und fahren dann schneller weiter.', 'Sie wechseln beide die Farbe und werden ganz leicht.'], g: 'bump' },
      { s: 'Ein Fußball fliegt ins Tornetz.', q: 'Was passiert mit dem Netz?', right: 'Es wird gedrückt und beult sich nach hinten aus.', wrong: ['Es zieht den Ball von allein wieder aus dem Tor heraus.', 'Es wird schwerer und fällt auf den Rasen.'], g: 'net' },
      { s: 'Du stößt ein Spielzeugauto erst leicht an, dann kräftig.', q: 'Bei welchem Stoß fährt es weiter?', right: 'beim kräftigen Stoß', wrong: ['beim leichten Stoß', 'bei beiden gleich weit'], g: 'car' },
      { s: 'Du ziehst einen Bollerwagen mit einem kräftigen Zug.', q: 'Was passiert?', right: 'Er setzt sich schnell in Bewegung.', wrong: ['Er bleibt die ganze Zeit stehen.', 'Er rollt von allein rückwärts.'], g: 'wagon' },
      { s: 'Eine Kegelkugel rollt gegen die Kegel.', q: 'Was passiert?', right: 'Die Kegel werden gestoßen und fallen um.', wrong: ['Die Kegel stoßen die Kugel zu dir zurück.', 'Nichts bewegt sich.'], g: 'pins' },
    ] },
    order: { lists: [
      { head: 'Wie testest du, wie stark ein Stoß ist?', steps: ['Stell das Spielzeugauto an die Startlinie.', 'Stoß es zuerst leicht an und miss, wie weit es fährt.', 'Stell es wieder an die Startlinie, stoß es kräftig an und miss.', 'Vergleiche die beiden Strecken.'] },
      { head: 'Wie testest du, wie ein Druck die Knete verändert?', steps: ['Roll aus Knete zwei gleiche Kugeln.', 'Drück zuerst leicht mit einem Finger auf die erste Kugel.', 'Drück dann kräftig mit der ganzen Hand auf die zweite.', 'Vergleiche die beiden Formen.'] },
    ] },
    write: { frames: [
      { prompt: 'Du hast ein Spielzeugauto erst leicht, dann kräftig angestoßen. Schreibe, was jedes Mal passiert ist und warum.', accept: 'beim kräftigen Stoß fuhr das Auto schneller oder weiter als beim leichten, weil ein stärkerer Stoß die Bewegung mehr verändert', rows: 2 },
      { prompt: 'Du hast einen Bollerwagen erst sanft, dann kräftig gezogen. Schreibe, was jedes Mal passiert ist.', accept: 'beim kräftigen Zug fuhr der Wagen schneller los oder weiter als beim sanften Zug', rows: 2 },
    ] },
  },

  /* G2-850 Materialien sicher testen. Changed: pennies -> Cent-Münzen; no picture in the box (the library «goggles» are
   * swimming goggles, not a Schutzbrille). The safety rules are the class's Forscherregeln. */
  'G2-850': {
    subject: 'science',
    lines: L('SU.1-2.4.2.2 HSU1/2.3.2.1'),
    teach: 'Bevor die Kinder Materialien testen, lesen Sie jede Karte zusammen und spielen Sie die sicheren Wege vor: Schutzbrille auf, Schere mit der Spitze nach unten tragen, Luft zur Nase fächeln, Verschüttetes sofort aufwischen, Hände waschen.',
    note: 'Nie etwas probieren oder in den Mund nehmen. Riechen nur, indem man die Luft zur Nase fächelt.',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'order'] },
    learn: { title: 'Materialien sicher testen', lines: ['Trag eine Schutzbrille und halte Materialien vom Mund fern.', 'Trag die Schere mit der Spitze nach unten.', 'Wisch Verschüttetes auf und wasch dir die Hände.'] },
    sort: { free: true, cols: ['sicher', 'nicht sicher'], chips: true, lead: 'Lies jede Karte. Kreise „sicher“ oder „nicht sicher“ ein.', cards: [
      ['Du trägst eine Schutzbrille, wenn du testest, ob ein Material bricht.', 0, null],
      ['Du fragst einen Erwachsenen, bevor du warmes Wasser nimmst.', 0, null],
      ['Du fächelst dir mit der Hand die Luft zur Nase, um an einem Material zu riechen.', 0, null],
      ['Du wischst Verschüttetes sofort auf.', 0, null],
      ['Du trägst die Schere mit der Spitze nach unten.', 0, null],
      ['Du wäschst dir die Hände, nachdem du die Materialien angefasst hast.', 0, null],
      ['Du probierst die Materialien mit der Zunge.', 1, null],
      ['Du rennst mit der Schere durch die Klasse.', 1, null],
      ['Du mischst Materialien, ohne die Lehrerin zu fragen.', 1, null],
      ['Du lässt verschüttetes Wasser auf dem Boden liegen.', 1, null],
      ['Du steckst ein Material in den Mund.', 1, null],
      ['Du zeigst mit der Schere auf ein anderes Kind.', 1, null],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze den sicheren Weg an.', items: [
      { s: 'Du willst ein Stück Alufolie abschneiden.', q: 'Was ist der sichere Weg?', right: 'Von der Hand weg schneiden.', wrong: ['Zu der Hand hin schneiden, die die Folie hält.', 'Erst zum Tisch rennen.'], g: 'cut' },
      { s: 'Du willst wissen, wie ein Material riecht.', q: 'Was ist der sichere Weg?', right: 'Die Luft zur Nase fächeln.', wrong: ['Die Nase direkt daran halten und kräftig schnuppern.', 'Es probieren.'], g: 'smell' },
      { s: 'Wasser ist auf den Boden gelaufen.', q: 'Was ist der sichere Weg?', right: 'Der Lehrerin Bescheid sagen und es aufwischen.', wrong: ['Schnell durch die Pfütze zu meinem Platz laufen.', 'Es einfach liegen lassen und darum herumgehen.'], g: 'spill' },
      { s: 'Du testest, ob ein Material zerbricht, wenn du darauf klopfst.', q: 'Was ist der sichere Weg?', right: 'Eine Schutzbrille tragen, falls Stücke herumfliegen.', wrong: ['So fest wie möglich mit dem Hammer daraufschlagen.', 'Es dicht vor das Gesicht halten.'], g: 'tap' },
      { s: 'Du bist mit dem Testen von Erde und Sand fertig.', q: 'Was ist der sichere Weg?', right: 'Hände waschen.', wrong: ['Mit den staubigen Händen die Augen reiben.', 'Dein Pausenbrot essen.'], g: 'wash' },
    ] },
    order: { lists: [
      { head: 'Wie testest du sicher, welches Material Wasser aufsaugt?', steps: ['Setz die Schutzbrille auf, bevor du anfängst.', 'Leg jedes Material auf ein Tablett.', 'Tropf mit der Pipette Wasser auf jedes Material.', 'Wisch Verschüttetes auf und wasch dir die Hände.'] },
      { head: 'Wie testest du sicher, welches Material am stärksten ist?', steps: ['Setz die Schutzbrille auf, bevor du anfängst.', 'Häng an jedes Material einen Becher.', 'Leg eine Cent-Münze nach der anderen in den Becher.', 'Räum die Materialien weg und wasch dir die Hände.'] },
    ] },
  },

  /* G1-873 Wärme im Alltag. Changed: the clothes dryer is a Wäschetrockner; the US space heater a Heizlüfter. */
  'G1-873': {
    subject: 'science',
    lines: L('SU.3.3.s1 HSU1/2.3.2.1'),
    teach: 'Gehen Sie in Gedanken durch eine Wohnung und durch die Schule: Wo nutzen Menschen Wärme? Sprechen Sie über Sicherheit: Heiße Geräte benutzen nur Erwachsene. Die Kinder sortieren Geräte, die Wärme nutzen, und sagen, wobei die Wärme hilft.',
    note: 'Wärme gart Essen (Backofen, Herd, Toaster), trocknet Wäsche (Wäschetrockner), wärmt Räume (Heizung, Heizlüfter, Kamin), bringt Wasser zum Kochen (Wasserkocher) und glättet Kleidung (Bügeleisen).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'write'] },
    learn: { title: 'Wärme hilft uns', lines: ['Wärme gart unser Essen und trocknet unsere Wäsche.', 'Wärme heizt im Winter unsere Wohnung.', 'Geräte, die heiß werden, benutzen nur Erwachsene.'], pic: 'around the house/stove' },
    sort: { free: true, cols: ['nutzt Wärme', 'nutzt keine Wärme'], chips: true, lead: 'Lies jede Karte. Kreise „nutzt Wärme“ oder „nutzt keine Wärme“ ein.', cards: [
      ['ein Backofen', 0, 'around the house/oven'], ['ein Toaster', 0, 'around the house/toaster'], ['ein Wäschetrockner', 0, 'around the house/dryer'], ['ein Bügeleisen', 0, 'around the house/iron'], ['ein Heizlüfter', 0, 'around the house/heater'], ['ein Wasserkocher', 0, 'kitchen tools/kettle'],
      ['ein Drachen', 1, 'toys/kite'], ['ein Besen', 1, 'around the house/broom'], ['ein Regenschirm', 1, 'accessories/umbrella'], ['eine Schere', 1, 'classroom/scissors'], ['ein Fahrrad', 1, 'vehicles/bicycle'], ['ein Ventilator', 1, 'around the house/fan'],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Ein Wäschetrockner nutzt Wärme.', q: 'Was macht die Wärme?', right: 'Sie trocknet die nasse Wäsche.', wrong: ['Sie macht die Wäsche nass.', 'Sie macht die Wäsche schmutzig.'], g: 'dryer' },
      { s: 'Ein Backofen nutzt Wärme.', q: 'Was macht die Wärme?', right: 'Sie gart das Essen.', wrong: ['Sie hält das Essen kalt.', 'Sie wäscht das Essen.'], g: 'oven' },
      { s: 'Ein Heizlüfter nutzt Wärme.', q: 'Was macht die Wärme?', right: 'Sie wärmt einen kalten Raum.', wrong: ['Sie kühlt einen heißen Raum.', 'Sie macht einen dunklen Raum hell.'], g: 'heater' },
      { s: 'Ein Bügeleisen nutzt Wärme.', q: 'Was macht die Wärme?', right: 'Sie glättet die Falten.', wrong: ['Sie macht neue Falten.', 'Sie macht die Kleidung kleiner.'], g: 'iron' },
      { s: 'Ein Wasserkocher nutzt Wärme.', q: 'Was macht die Wärme?', right: 'Sie bringt das Wasser zum Kochen.', wrong: ['Sie friert das Wasser ein.', 'Sie macht das Wasser schmutzig.'], g: 'kettle' },
      { s: 'Ein Lagerfeuer gibt Wärme ab.', q: 'Wie hilft die Wärme beim Zelten?', right: 'Sie hält alle warm.', wrong: ['Sie hält alle im Regen trocken.', 'Sie hilft beim Einschlafen.'], g: 'campfire' },
    ] },
    write: { frames: [
      { prompt: 'Schreibe zwei Dinge auf, wofür deine Familie zu Hause Wärme nutzt.', accept: 'zwei richtige Beispiele (kochen, backen, Wäsche trocknen, die Wohnung heizen, warmes Badewasser)', rows: 2 },
      { prompt: 'Schreibe zwei Dinge auf, wofür Menschen in der Schule oder im Geschäft Wärme nutzen.', accept: 'zwei richtige Beispiele (Mittagessen kochen, Heizung, Händetrockner, Brot backen)', rows: 2 },
    ] },
  },
};

/* ================================================================ tx7b (data/curr-en/tx7b.js) */
const TX7B = {
  /* G2-885 Vermeiden, wiederverwenden, recyceln. Changed: German Mülltrennung as most towns do it (blaue Tonne for
   * paper, gelbe Tonne or gelber Sack for packaging, Glascontainer, Biotonne, Restmüll), «wie bei uns»; milk in Germany
   * comes in a carton (Verbund), so the plastic things are a yogurt cup, a bottle and a bag. */
  'G2-885': {
    lines: L('HSU1/2.3.2.2 HSU1/2.5.2.i2 SU.4.2.s3'),
    teach: 'Bringen Sie eine Kiste mit sauberen Dingen aus Papier, Plastik und Metall mit (eine Müslischachtel, einen Joghurtbecher, eine Getränkedose, ein Marmeladenglas). Sortieren Sie einiges gemeinsam; auf Stufe 1 lesen Sie dazu den Kasten vor. Stufe 1: Das Kind ordnet Handlungen zu: vermeiden, wiederverwenden oder recyceln. Stufe 2: Das Kind nennt das Material jedes Dings und kreuzt die bessere Wahl an. Stufe 3: Das Kind unterscheidet, wie man Rohstoffe spart und wie man sie nachwachsen lässt, und schreibt einen Familienplan.',
    note: 'Die Mülltrennung ist nicht in jedem Ort gleich. Das Blatt trennt so, wie es die meisten Orte tun: Papier in die blaue Tonne, Verpackungen aus Plastik und Metall in die gelbe Tonne oder den gelben Sack, Glas in den Glascontainer, Essensreste in die Biotonne. Schauen Sie nach, wie es bei Ihnen ist.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort2:6', 'choose:3'], 3: ['learn3', 'sort3:6', 'frame'] },
    learn: { title: 'Vermeiden, wiederverwenden, recyceln', lines: ['Vermeiden: weniger verbrauchen, damit weniger Müll entsteht.', 'Wiederverwenden: etwas noch einmal benutzen, für dasselbe oder für etwas Neues.', 'Recyceln: es richtig in die Tonne werfen, damit etwas Neues daraus gemacht wird.'] },
    sort: { lead: 'Ist es vermeiden, wiederverwenden oder recyceln? Kreise ein.', cols: ['vermeiden', 'wiederverwenden', 'recyceln'], cards: [
      ['Obst ohne Plastikverpackung kaufen.', 0],
      ['Einen Stoffbeutel zum Einkaufen mitnehmen, damit man keine Plastiktüte braucht.', 0],
      ['Eine große Flasche Saft kaufen statt sechs kleine.', 0],
      ['Ein Blatt Küchenpapier nehmen statt drei.', 0],
      ['Ein Marmeladenglas spülen und die Stifte hineinstellen.', 1],
      ['Den Einkaufszettel auf die Rückseite eines alten Briefumschlags schreiben.', 1],
      ['Knöpfe in einer alten Keksdose aufbewahren.', 1],
      ['Aus einer Plastikflasche ein Vogelhäuschen basteln.', 1],
      ['Leere Konservendosen in die gelbe Tonne werfen, damit neues Metall daraus wird.', 2],
      ['Alte Zeitungen in die blaue Tonne werfen, damit neues Papier daraus wird.', 2],
      ['Ein leeres Marmeladenglas in den Glascontainer werfen, damit neues Glas daraus wird.', 2],
    ] },
    sort2: { lead: 'Woraus ist es? Kreise „Papier“, „Plastik“ oder „Metall“ ein.', cols: ['Papier', 'Plastik', 'Metall'], cards: [
      ['eine Müslischachtel', 0], ['eine Zeitung', 0], ['eine Tüte vom Bäcker', 0],
      ['ein Joghurtbecher', 1], ['eine Shampooflasche', 1], ['eine Plastiktüte', 1],
      ['eine Getränkedose', 2], ['eine Konservendose', 2], ['eine Schale aus Alufolie', 2],
    ] },
    choose: { lead: 'Lies jede Frage. Kreise die bessere Wahl ein.', items: [
      { s: 'Was macht beim Pausenbrot weniger Müll?', right: 'eine Brotdose, die du jeden Tag benutzt', wrong: ['jeden Tag eine neue Tüte aus Papier oder Plastik'], g: 'lunch' },
      { s: 'Womit sparst du Papier?', right: 'auf beiden Seiten malen', wrong: ['nur auf einer Seite malen'], g: 'paper' },
      { s: 'Wohin kommt eine leere Konservendose?', right: 'in die gelbe Tonne', wrong: ['in die Biotonne'], g: 'can' },
      { s: 'Womit brauchst du beim Einkaufen weniger Plastik?', right: 'einen Stoffbeutel von zu Hause mitbringen', wrong: ['jedes Mal eine neue Plastiktüte nehmen'], g: 'bag' },
      { s: 'Was kannst du mit einem alten Marmeladenglas machen?', right: 'es noch einmal als Vase benutzen', wrong: ['es in den Restmüll werfen'], g: 'jar' },
    ] },
    learn3: { title: 'Sparen und nachwachsen lassen', lines: ['Sparen: weniger von einem Rohstoff verbrauchen, damit er länger reicht.', 'Nachwachsen lassen: ersetzen, was verbraucht wurde, damit es wieder wachsen kann.'] },
    sort3: { lead: 'Wird ein Rohstoff gespart, oder darf er nachwachsen? Kreise ein.', cols: ['sparen', 'nachwachsen lassen'], cards: [
      ['Beim Zähneputzen das Wasser abdrehen.', 0],
      ['Das Licht ausmachen, wenn man aus dem Zimmer geht.', 0],
      ['Kurze Wege zu Fuß oder mit dem Fahrrad statt mit dem Auto.', 0],
      ['Kurz duschen statt ein volles Bad nehmen.', 0],
      ['Junge Bäume pflanzen, wo Bäume gefällt wurden.', 1],
      ['Ein Stück Wiese nicht mähen, damit dort Blumen wachsen.', 1],
      ['Grassamen auf kahle Erde säen.', 1],
      ['Junge Fische in einen See setzen, in dem zu viele Fische gefangen wurden.', 1],
    ] },
    frame: { frames: [{ title: 'Unser Familienplan für die Rohstoffe der Erde', fields: ['So sparen wir:', 'Das lassen wir nachwachsen:', 'Das vermeiden, verwenden wir wieder oder recyceln wir:'],
      accept: 'ein richtiger Weg zu sparen (Wasser oder Licht ausmachen, zu Fuß gehen oder Rad fahren, kürzer duschen); ein richtiger Weg, etwas nachwachsen zu lassen (einen Baum oder Samen pflanzen, eine Wiese wachsen lassen); eine richtige Wahl zum Vermeiden, Wiederverwenden oder Recyceln von Papier, Plastik oder Metall' }] },
  },

  /* G2-914, the German twin of G1-901 (Choices When We Buy, priced in dollars): the same page in whole euros. */
  'G2-914': {
    lines: L('HSU1/2.1.2.3 SU.1.2.s3'),
    teach: 'Sprechen Sie über einen Einkauf: Familien können nicht alles kaufen, also wählen sie aus. Was man braucht (Essen, Kleidung, der Arzt), kommt zuerst; Wünsche können warten. Waren sind Dinge; Dienstleistungen sind Arbeiten, die Menschen für uns tun. Lesen Sie den Kasten vor. Stufe 1: erst das, was man braucht, dann Waren oder Dienstleistungen. Stufe 2: Preisschilder: Welche zwei Dinge kann die Familie mit ihrem Geld kaufen? Stufe 3: sparen oder sofort kaufen, das billigere von zwei Dingen, die dasselbe können, und eine Entscheidung einer Familie.',
    note: 'Alle Preise sind in ganzen Euro, und auf jeder Karte passt genau ein Paar zum Geld der Familie.',
    plan: { 1: ['learn', 'choose:2', 'sort:4'], 2: ['x7bbudget:2', 'sort:4'], 3: ['choose2:4', 'write'] },
    learn: { title: 'Waren, Dienstleistungen und Entscheidungen', lines: ['Waren sind Dinge, die wir kaufen, zum Beispiel Brot oder Schuhe.', 'Dienstleistungen sind Arbeiten, die Menschen für uns tun, zum Beispiel Haare schneiden oder Bus fahren.', 'Familien können nicht alles kaufen, also wählen sie aus. Was man braucht, kommt zuerst. Wünsche können warten.'] },
    choose: { lead: 'Die Familie hat nur Geld für eine Sache. Was soll sie zuerst kaufen? Kreise ein, was gebraucht wird.', items: [
      { s: 'Das Baby braucht Milch. Leon wünscht sich ein Spielzeugauto.', right: 'Milch', wrong: ['ein Spielzeugauto'], g: 'milk' },
      { s: 'Mias Schuhe sind zu klein. Mia wünscht sich ein Videospiel.', right: 'neue Schuhe', wrong: ['ein Videospiel'], g: 'shoes' },
      { s: 'Es ist kein Brot mehr da. Sam wünscht sich einen Drachen.', right: 'Brot', wrong: ['einen Drachen'], g: 'bread' },
      { s: 'Papa muss mit dem Bus zur Arbeit fahren. Max wünscht sich einen Luftballon.', right: 'eine Busfahrkarte', wrong: ['einen neuen Luftballon'], g: 'bus' },
      { s: 'Jo ist krank und muss zum Arzt. Jo wünscht sich Sticker.', right: 'den Arztbesuch', wrong: ['ein Heft mit Stickern'], g: 'doctor' },
    ] },
    sort: { free: true, lead: 'Ist es eine Ware oder eine Dienstleistung? Kreise ein.', cols: ['eine Ware', 'eine Dienstleistung'], cards: [
      ['ein Brot', 0], ['ein Paar Schuhe', 0], ['ein Spielzeugauto', 0], ['ein Fahrrad', 0], ['eine Tüte Äpfel', 0], ['ein Schulranzen', 0],
      ['Haare schneiden beim Friseur', 1], ['ein Besuch beim Arzt', 1], ['das Auto reparieren', 1], ['eine Busfahrt', 1], ['eine Autowäsche', 1], ['eine Untersuchung für den Hund beim Tierarzt', 1],
    ] },
    x7bbudget: { lead: 'Die Familie hat etwas Geld. Welche zwei Dinge kann sie davon kaufen? Kreuze eine Antwort an.', budgets: [5, 6, 7, 8, 9, 10], items: [
      { name: 'ein Brot', lo: 1, hi: 4 }, { name: 'eine Karussellfahrt', lo: 1, hi: 3 }, { name: 'eine Busfahrt', lo: 1, hi: 3 }, { name: 'eine Autowäsche', lo: 3, hi: 8 },
      { name: 'eine Tüte Äpfel', lo: 2, hi: 5 }, { name: 'ein Drachen', lo: 3, hi: 9 }, { name: 'ein Buch', lo: 2, hi: 7 }, { name: 'ein Spielzeuglaster', lo: 4, hi: 9 },
    ] },
    choose2: { lead: 'Lies jede Aufgabe. Kreuze die beste Wahl an.', items: [
      { s: 'Ana hat 3 €. Der Drachen, den sie sich wünscht, kostet 8 €. Was kann sie tun?', right: 'dafür sparen', wrong: ['den Drachen heute kaufen'], g: 'save1' },
      { s: 'Lilly hat 5 €. Die Puppe, die sie sich wünscht, kostet 15 €. Was kann sie tun?', right: 'dafür sparen', wrong: ['die Puppe sofort kaufen'], g: 'save2' },
      { s: 'In zwei Federmäppchen passen dieselben Stifte. Eines kostet 12 €, eines 9 €. Womit spart man Geld?', right: 'mit dem Mäppchen für 9 €', wrong: ['mit dem Mäppchen für 12 €'], g: 'backpack' },
      { s: 'Zwei Läden verkaufen dieselbe Milch. Im einen kostet sie 2 €, im anderen 1 €. Womit spart man Geld?', right: 'mit der Milch für 1 €', wrong: ['mit der Milch für 2 €'], g: 'milk' },
      { s: 'Zwei Busse fahren zum selben Park. Eine Fahrt kostet 2 €, die andere 4 €. Womit spart man Geld?', right: 'mit der Fahrt für 2 €', wrong: ['mit der Fahrt für 4 €'], g: 'bus' },
      { s: 'Das Auto der Familie ist kaputt, und Mama braucht es für den Weg zur Arbeit. Was soll die Familie zuerst bezahlen?', right: 'die Reparatur', wrong: ['eine Autowäsche'], g: 'car' },
    ] },
    write: { frames: [{ prompt: 'Schreibe eine Entscheidung auf, die eine Familie beim Kaufen trifft. Es kann deine Familie sein oder eine Familie aus einer Geschichte.', rows: 2,
      accept: 'eine echte Entscheidung beim Kaufen von Waren oder Dienstleistungen: erst das, was man braucht, dann Wünsche; für etwas sparen; das billigere von zwei Dingen; eine Dienstleistung auswählen (Haare zu Hause oder beim Friseur schneiden)' }] },
  },
};

module.exports = { TX1, TX2, TX3, TX7B, L };
