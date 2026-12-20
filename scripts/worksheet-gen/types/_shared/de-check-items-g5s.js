/**
 * de-check-items-g5s.js — the check cards of the German Vorschule Sachthemen units (Stage G5, 2026-12-17; engine and item
 * forms: de-checks-g5.js). An adult reads every question aloud; the child circles a picture, or the tick (stimmt) or the
 * cross (stimmt nicht). The German Vorschule pages K-960 … K-977 give their own bank (data/sach/su-de-k.js); the pages
 * born in English give the facts their lesson teaches (the English check of the same page, said the German way).
 */
'use strict';

module.exports = function ({ reg }) {
  const D = require('../../data/sach/su-de-k.js');
  const Y = (q, yn, f) => (f ? { q, yn, f } : { q, yn });
  const F = (f) => (f.pic ? f.pic + '=' + f.de : Object.assign({ w: f.de }, f));   // a bank figure as an option
  const pw = (w, pic) => pic + '=' + w;

  /* ---------------------------------------------------------------- dek-ich-und-die-anderen */
  reg('K-708', [
    Y('Du bist wütend. Du atmest langsam und tief ein und aus. Ist das eine gute Idee?', true),
    Y('Du bist wütend. Du wirfst ein Spielzeug durch den Raum. Ist das eine gute Idee?', false),
    Y('Du bist aufgeregt. Du zählst ganz langsam bis fünf. Hilft dir das, ruhig zu werden?', true),
    Y('Du bist sauer. Du schreist ein anderes Kind laut an. Ist das eine gute Idee?', false),
    Y('Ein Puzzle ist zu schwer. Du sagst: „Kannst du mir bitte helfen?“ Ist das eine gute Idee?', true),
    Y('Du brauchst eine Pause. Du sagst: „Geht alle weg!“ Ist das freundlich?', false),
    Y('Du hast ein großes Gefühl. Du kannst eine Erzieherin um Hilfe bitten. Stimmt das?', true),
    Y('Du bist wütend. Du drückst einen weichen Ball ganz fest. Ist das eine gute Idee?', true),
    Y('Du bist wütend. Du trittst gegen die Tür. Ist das eine gute Idee?', false),
  ]);
  reg('K-705', [
    Y('Du kannst deine Schuhe noch nicht zubinden. Du sagst: „Ich lerne das noch.“ Ist das eine gute Idee?', true),
    Y('Du kannst deine Schuhe noch nicht zubinden. Du sagst: „Das lerne ich nie!“ Ist das eine gute Idee?', false),
    Y('Etwas ist schwer. Du übst weiter und probierst es noch einmal. Ist das eine gute Idee?', true),
    Y('Etwas ist schwer. Du gibst sofort auf. Ist das eine gute Idee?', false),
    Y('Dein Freund kann gut malen, und du kannst schnell rennen. Ist das in Ordnung?', true),
    Y('Alle Kinder müssen genau das Gleiche gut können. Stimmt das?', false),
    { q: 'Letzten Sommer konntest du noch nicht Fahrrad fahren. Jetzt kannst du es! Wie fühlst du dich?', pics: ['emotions/happy=stolz und froh', 'emotions/sad=traurig', 'emotions/angry=wütend'] },
    Y('Wenn du lange übst, lernst du neue Dinge. Stimmt das?', true),
  ]);
  reg('K-709', [
    Y('Ein Kind fragt: „Willst du mit mir spielen?“ Sind das freundliche Worte?', true),
    Y('Ein Kind sagt: „Geh weg, du bist zu langsam!“ Sind das freundliche Worte?', false),
    Y('Dein Freund ist hingefallen. Du hilfst ihm auf. Ist das freundlich?', true),
    Y('Dein Freund ist hingefallen. Du lachst ihn aus. Ist das freundlich?', false),
    Y('Ein Kind gibt dir einen Stift. Du sagst: „Danke!“ Ist das freundlich?', true),
    Y('Du willst schaukeln. Du rufst: „Runter da, die Schaukel gehört mir!“ Ist das freundlich?', false),
    Y('Du willst schaukeln. Du fragst: „Darf ich bitte auch mal?“ Ist das freundlich?', true),
    Y('Ein Kind schaut traurig. Du fragst: „Geht es dir gut?“ Ist das freundlich?', true),
    Y('Ein Kind schubst in der Reihe. Sind das freundliche Hände?', false),
  ]);
  reg('K-710', [
    Y('Du willst ein Kind umarmen. Du fragst zuerst: „Darf ich dich umarmen?“ Ist das richtig?', true),
    Y('Du willst ein Kind umarmen. Du packst es einfach von hinten. Ist das richtig?', false),
    Y('Ein Kind sagt: „Stopp, bitte!“ Du hörst sofort auf. Ist das richtig?', true),
    Y('Ein Kind sagt: „Stopp!“ Du machst trotzdem weiter. Ist das richtig?', false),
    Y('Du möchtest nicht umarmt werden. Du darfst „Nein, danke“ sagen. Stimmt das?', true),
    Y('Ein Kind will keine Umarmung. Du umarmst es trotzdem. Ist das richtig?', false),
    Y('Ein Kind will keine Umarmung. Du winkst ihm stattdessen zu. Ist das in Ordnung?', true),
    Y('Über deinen Körper bestimmst du selbst. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-unser-kindergarten */
  reg('K-960', D.REGELN.flatMap((r) => [
    Y(`${r.ort}: „${r.ok}“ Ist das eine Regel unserer Gruppe?`, true, F(r.f)),
    Y(`${r.ort}: „${r.stopp}“ Ist das eine Regel unserer Gruppe?`, false, F(r.f)),
  ]));
  reg('K-961', D.PROBLEME.map((p, i) => { const o = Object.keys(D.HELFER).filter((k) => k !== p.wer); return { q: /\?$/.test(p.de) ? p.de : `„${p.de}“ Wer hilft hier?`, pics: [F(D.HELFER[p.wer].f), F(D.HELFER[o[i % 3]].f), F(D.HELFER[o[(i + 1) % 3]].f)] }; }));
  reg('K-713', [
    Y('Zwei Kinder wollen dasselbe Auto. Sie spielen abwechselnd damit. Ist das fair?', true),
    Y('Zwei Kinder wollen dasselbe Auto. Ein Kind reißt es dem anderen weg. Ist das fair?', false),
    Y('Auf dem Tisch liegen Stifte für vier Kinder. Ein Kind nimmt alle Stifte. Ist das fair?', false),
    Y('Ein Kind benutzt gerade den Kleber. Du fragst: „Gibst du ihn mir, wenn du fertig bist?“ Ist das gut?', true),
    Y('Abwechseln heißt: Erst ist ein Kind dran, dann das nächste. Stimmt das?', true),
    Y('Es gibt eine Schaukel und drei Kinder. Ein Kind schaukelt den ganzen Tag. Ist das fair?', false),
    Y('Du hast zwei Kekse und dein Freund hat keinen. Du gibst ihm einen ab. Ist das fair?', true),
    Y('Ein Kind teilt die Farben mit dir. Du sagst: „Danke!“ Passt das?', true),
    Y('Lea gibt Tom ein paar Bausteine ab. Teilt Lea?', true),
  ]);
  reg('K-813', [
    { q: 'Wer erinnert die Kinder in der Kita an die Gruppenregeln?', pics: ['occupations/teacher=Erzieherin', 'occupations/mail_carrier=Postbote', 'occupations/farmer=Bauer'] },
    Y('Ein Lotse an der Straße hilft den Kindern, sicher hinüberzugehen. Stimmt das?', true),
    Y('Die Polizei achtet darauf, dass sich alle an die Verkehrsregeln halten. Stimmt das?', true),
    Y('Helfer achten auf Regeln, damit alle sicher sind. Stimmt das?', true),
    Y('Helfer achten auf Regeln, weil sie gemein sind. Stimmt das?', false),
    Y('Zu Hause achten Mama, Papa oder andere Erwachsene auf die Regeln. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-herbst */
  const SEASON = { fruehling: 'spring/flower=Frühling', sommer: 'desserts and sweets/ice_cream=Sommer', herbst: 'miscellaneous/leaf=Herbst', winter: 'christmas/snowman=Winter' };
  const seasons = (k, a, b) => [SEASON[k], SEASON[a], SEASON[b]];
  reg('K-338', [
    { q: 'Es schneit. Die Kinder bauen einen Schneemann. Welche Jahreszeit ist das?', pics: seasons('winter', 'sommer', 'fruehling') },
    { q: 'Die Blätter werden bunt und fallen von den Bäumen. Welche Jahreszeit ist das?', pics: seasons('herbst', 'sommer', 'winter') },
    { q: 'Es ist heiß. Die Kinder gehen ins Freibad und essen Eis. Welche Jahreszeit ist das?', pics: seasons('sommer', 'winter', 'herbst') },
    { q: 'Die ersten Blumen blühen, und die Vögel bauen Nester. Welche Jahreszeit ist das?', pics: seasons('fruehling', 'herbst', 'winter') },
    { q: 'Es ist kalt und es schneit. Was ziehst du an?', pics: ['winter/coat=dicke Jacke', 'summer/shorts=kurze Hose', 'summer/flip-flops=Badelatschen'] },
    { q: 'Es ist ein heißer Sommertag. Was ziehst du an?', pics: ['summer/shorts=kurze Hose', 'winter/coat=dicke Jacke', 'winter/mittens=Handschuhe'] },
    { q: 'Im Herbst regnet es oft. Was hält deine Füße trocken?', pics: ['weather/rain_boots=Gummistiefel', 'summer/flip-flops=Badelatschen', 'summer/sandals=Sandalen'] },
    { q: 'Im Winter friert es. Was hält deine Hände warm?', pics: ['winter/mittens=Handschuhe', 'weather/sunglasses=Sonnenbrille', 'summer/sandals=Sandalen'] },
  ]);
  reg('K-962', D.BAUM_ZEIT.map((b, i) => { const o = D.BAUM_ZEIT.filter((x) => x !== b); return { q: `So sieht unser Baum im ${b.zeit} aus. Welches Bild ist es?`, pics: [F(b.f), F(o[i % 3].f), F(o[(i + 1) % 3].f)], px: 70 }; }).concat([
    Y('Im Herbst werden die Blätter bunt. Stimmt das?', true),
    Y('Im Winter hat unser Laubbaum grüne Blätter. Stimmt das?', false),
    Y('Im Frühling blüht der Baum. Stimmt das?', true),
    Y('Im Sommer hat der Baum keine Blätter. Stimmt das?', false),
  ]));
  const TUN = D.WINTER_TUN;
  reg('K-963', D.WINTER_TIERE.map((t) => { const o = Object.keys(TUN).filter((k) => k !== t.tut); return { q: `Wie bereitet sich das Tier auf den Winter vor? Es ${TUN[t.tut].de}. Welches Tier ist es?`, pics: [F(t.f), F(D.WINTER_TIERE.find((x) => x.tut === o[0]).f), F(D.WINTER_TIERE.find((x) => x.tut === o[1]).f)] }; }).concat(
    D.WINTER_TIERE.map((t) => { const o = Object.keys(TUN).filter((k) => k !== t.tut); return Y(`Das Tier ${TUN[o[0]].de}. Stimmt das?`, false, F(t.f)); }),
    D.WINTER_TIERE.map((t) => Y(`Das Tier ${TUN[t.tut].de}. Stimmt das?`, true, F(t.f))).map((x) => Object.assign(x, { q: x.q.replace('Stimmt das?', 'Stimmt das wirklich?') })),
  ));
  reg('K-964', D.ERNTE.map((e) => Y(`Das wächst ${D.ERNTE_ORT[e.ort] === 'Getreide vom Feld' ? 'als Getreide auf dem Feld' : D.ERNTE_ORT[e.ort]}. Stimmt das?`, true, F(e.f))).concat(
    D.ERNTE.map((e) => Y(`Das wächst ${e.ort === 0 ? 'in der Erde' : 'am Baum'}. Stimmt das?`, false, F(e.f))).map((x) => Object.assign(x, { q: x.q.replace('Stimmt das?', 'Ist das richtig?') })),
  ));

  /* ---------------------------------------------------------------- dek-meine-familie */
  reg('K-370', [
    Y('Die Mama von deiner Mama ist deine Oma. Stimmt das?', true),
    Y('Der Papa von deinem Papa ist dein Bruder. Stimmt das?', false),
    Y('Ein Junge, der dieselben Eltern hat wie du, ist dein Bruder. Stimmt das?', true),
    Y('Ein Mädchen, das dieselben Eltern hat wie du, ist deine Tante. Stimmt das?', false),
    Y('Die Schwester von deinem Papa ist deine Tante. Stimmt das?', true),
    Y('Der Bruder von deiner Mama ist dein Opa. Stimmt das?', false),
    Y('Ein Baby ist jünger als seine Mama. Stimmt das?', true),
    Y('Opa ist jünger als sein Enkelkind. Stimmt das?', false),
    Y('In der Familie helfen alle mit, zum Beispiel beim Tischdecken. Stimmt das?', true),
  ]);
  reg('K-714', [
    Y('Lina wohnt mit ihrem Papa zusammen. Ist das eine Familie?', true),
    Y('Eine Oma kümmert sich zu Hause um ihre Enkelkinder. Ist das eine Familie?', true),
    Y('Zwei Papas wohnen mit ihrem Sohn zusammen. Ist das eine Familie?', true),
    Y('Alle Familien sind gleich groß. Stimmt das?', false),
    Y('Eine Familie muss immer zwei Kinder haben. Stimmt das?', false),
    Y('In einer Familie haben sich die Menschen lieb und kümmern sich umeinander. Stimmt das?', true),
    Y('In einer Familie müssen alle gleich aussehen. Stimmt das?', false),
    Y('Manche Kinder leben in einer Pflegefamilie. Die Pflegefamilie kümmert sich um sie. Stimmt das?', true),
  ]);
  reg('K-716', [
    { q: 'Früher haben die Menschen ihre Wäsche mit der Hand gewaschen. Was benutzen viele Menschen heute?', pics: ['around the house/washing_machine=Waschmaschine', 'winter/sled=Schlitten', 'christmas/candle=Kerze'] },
    { q: 'Früher hatten die Menschen nur Kerzen als Licht. Was benutzen wir heute?', pics: ['around the house/lamp=Lampe', 'winter/sled=Schlitten', 'toys/kite=Drachen'] },
    { q: 'Früher sind viele Menschen mit der Pferdekutsche gefahren. Womit fahren viele Menschen heute?', pics: ['vehicles/car=Auto', 'christmas/candle=Kerze', 'toys/kite=Drachen'] },
    { q: 'Früher wurde auf dem Feuer im Ofen gekocht. Worauf kochen viele Menschen heute?', pics: ['around the house/stove=Herd', 'winter/sled=Schlitten', 'toys/kite=Drachen'] },
    Y('Über Spielzeug von früher kannst du Oma oder Opa fragen. Stimmt das?', true),
    Y('Früher hatten alle Menschen ein Handy in der Tasche. Stimmt das?', false),
    Y('Ein Tablet ist etwas von heute. Stimmt das?', true),
  ]);
  reg('K-965', D.FESTE.map((f, i) => { const o = D.FESTE.filter((x) => x !== f); return { q: `Welches Bild gehört zum Fest „${f.fest}“?`, pics: [F(f.f), F(o[i % 7].f), F(o[(i + 3) % 7].f)] }; }));

  /* ---------------------------------------------------------------- dek-fair-teilen-wuenschen */
  reg('K-814', [
    { q: 'Was braucht jeder Mensch zum Leben?', pics: ['At the Supermarket/water=Wasser', 'toys/robot=Spielzeugroboter', 'toys/balloon=Luftballon'] },
    { q: 'Was ist ein Wunsch? Man braucht es nicht zum Leben.', pics: ['toys/kite=Drachen', 'At the Supermarket/bread=Brot', 'At the Supermarket/water=Wasser'] },
    { q: 'Was hält dich im Winter warm?', pics: ['winter/coat=Jacke', 'toys/kite=Drachen', 'At the Supermarket/candy=Bonbon'] },
    Y('Ein Zuhause schützt uns und hält uns warm. Stimmt das?', true),
    Y('Ein Spielzeugauto braucht man zum Leben. Stimmt das?', false),
    Y('Lea wünscht sich einen Drachen. Sie spart ihr Taschengeld. Ist das eine gute Idee?', true),
    Y('Ein Kind wünscht sich einen Ball und nimmt ihn einfach im Laden mit. Ist das in Ordnung?', false),
  ]);
  reg('K-717', [
    Y('Du darfst einen Apfel ODER eine Birne nehmen. Du nimmst den Apfel. Bekommst du die Birne auch?', false),
    Y('Du kannst nicht alles haben, darum musst du manchmal wählen. Stimmt das?', true),
    Y('Du hast Geld für ein Spielzeug. Du kaufst den Ball. Kannst du den Drachen jetzt auch noch kaufen?', false),
    { q: 'Du darfst heute in den Park ODER ins Schwimmbad. Du wählst den Park. Was fällt dann weg?', pics: ['summer/pool=Schwimmbad', 'activities/playground=Park', 'around the house/bed=Bett'] },
    Y('Du spielst mit den Bausteinen statt zu malen. Dann malst du jetzt nicht. Stimmt das?', true),
    Y('Du darfst ein Eis ODER einen Lolli aussuchen. Du nimmst das Eis. Bekommst du den Lolli auch?', false),
  ]);
  reg('K-888', [
    { q: 'Was braucht dein Körper wirklich?', pics: ['breakfast/milk=Milch', 'bakery/cupcake=Törtchen', 'bakery/doughnut=Krapfen'] },
    { q: 'Was ist ein Wunsch, den man nicht braucht?', pics: ['bakery/cupcake=Törtchen', 'bakery/bread=Brot', 'breakfast/milk=Milch'] },
    { q: 'Wer backt das Brot?', pics: ['occupations/baker=Bäckerin', 'occupations/farmer=Bauer', 'occupations/pilot=Pilotin'] },
    Y('Wer in der Bäckerei etwas kauft, muss dafür bezahlen. Stimmt das?', true),
    Y('In der Bäckerei darf man die Brötchen einfach mitnehmen, ohne zu bezahlen. Stimmt das?', false),
    Y('Du hast nur wenig Geld. Dann kannst du nicht alles kaufen, was du möchtest. Stimmt das?', true),
  ]);
  reg('K-721', [
    Y('Ein Kind bleibt die ganze Pause auf der Schaukel, und die anderen kommen nie dran. Ist das fair?', false),
    Y('Die Kinder wechseln sich auf der Schaukel ab. Ist das fair?', true),
    Y('Jedes Kind bekommt einen Keks. Ist das fair?', true),
    Y('Ein Kind bekommt alle Kekse, die anderen keinen. Ist das fair?', false),
    Y('Bei einem Spiel gelten für alle die gleichen Regeln. Ist das fair?', true),
    Y('Mia sucht immer das Spiel aus, die anderen nie. Ist das fair?', false),
    Y('Ben war noch nicht dran. Du lässt ihn jetzt dran. Ist das fair?', true),
    Y('Beim Essen bekommt das größte Kind viel mehr als alle anderen. Ist das fair?', false),
  ]);

  /* ---------------------------------------------------------------- dek-wetter-winter */
  reg('K-689', [
    Y('Mit dem Regenmesser messen wir, wie viel Regen gefallen ist. Stimmt das?', true),
    Y('Mit dem Regenmesser messen wir, wie warm es ist. Stimmt das?', false),
    Y('Regnet es nicht, kommt auch kein Wasser in den Becher. Stimmt das?', true),
    Y('Das Wasser im Becher steht ganz oben. Dann hat es nur wenig geregnet. Stimmt das?', false),
    Y('Den Regenmesser stellen wir draußen auf, wo nichts darüber ist. Stimmt das?', true),
    Y('Den Regenmesser stellen wir drinnen in den Gruppenraum. Stimmt das?', false),
    Y('Am Montag stand das Wasser niedrig, am Dienstag hoch. Am Dienstag hat es mehr geregnet. Stimmt das?', true),
  ]);
  reg('K-690', [
    { q: 'Es regnet. Was nimmst du mit?', pics: ['accessories/umbrella=Regenschirm', 'weather/sunglasses=Sonnenbrille', 'beach/sunscreen=Sonnencreme'] },
    { q: 'Es schneit und ist kalt. Was ziehst du an?', pics: ['winter/coat=Winterjacke', 'clothing/t-shirt=T-Shirt', 'summer/shorts=kurze Hose'] },
    { q: 'Es ist sehr heiß draußen. Was braucht dein Körper?', pics: ['At the Supermarket/water=Wasser', 'winter/coat=Winterjacke', 'winter/mittens=Handschuhe'] },
    { q: 'Es schneit. Was hält deine Hände warm?', pics: ['winter/mittens=Handschuhe', 'weather/sunglasses=Sonnenbrille', 'summer/flip-flops=Badelatschen'] },
    { q: 'Die Sonne scheint stark. Was schützt deine Haut?', pics: ['beach/sunscreen=Sonnencreme', 'winter/mittens=Handschuhe', 'winter/coat=Winterjacke'] },
    { q: 'Es regnet stark. Was hält deine Füße trocken?', pics: ['weather/rain_boots=Gummistiefel', 'summer/flip-flops=Badelatschen', 'summer/sandals=Sandalen'] },
    { q: 'Es donnert und blitzt. Wo bist du sicher?', pics: ['miscellaneous/house=im Haus', 'summer/pool=im Freibad', 'activities/playground=auf dem Spielplatz'] },
  ]);
  reg('K-208', [
    Y('Die Sonne sehen wir am Tag am Himmel. Stimmt das?', true),
    Y('Am Tag ist es dunkel, und alle schlafen. Stimmt das?', false),
    Y('In der Nacht kannst du viele Sterne sehen. Stimmt das?', true),
    Y('Die Sonne gibt uns Licht und Wärme. Stimmt das?', true),
    Y('Der Mond macht den Tag hell und warm. Stimmt das?', false),
    Y('Frühstück isst du am Morgen. Stimmt das?', true),
    Y('Es ist dunkel, und der Mond scheint. Dann ist es Mittag. Stimmt das?', false),
    { q: 'Was macht den Tag hell und warm?', pics: ['weather/sun=Sonne', 'weather/moon=Mond', 'shapes/star=Stern'] },
  ]);
  reg('K-898', [
    { q: 'Was gibt Licht?', pics: ['camping/flashlight=Taschenlampe', 'around the house/pillow=Kissen', 'classroom/book=Buch'] },
    { q: 'Im Zelt ist es dunkel. Womit kannst du etwas sehen?', pics: ['camping/flashlight=Taschenlampe', 'winter/hat=Mütze', 'toys/teddy_bear=Teddy'] },
    Y('In einem ganz dunklen Raum ohne Licht kannst du dein Spielzeug sehen. Stimmt das?', false),
    Y('Licht hilft uns, Dinge zu sehen. Stimmt das?', true),
    Y('Am Tag gibt uns die Sonne Licht. Stimmt das?', true),
    Y('Wenn es dämmrig ist, sehen die Dinge grau und undeutlich aus. Stimmt das?', true),
    Y('Ein Kissen gibt Licht. Stimmt das?', false),
  ]);

  /* ---------------------------------------------------------------- dek-mein-koerper */
  const EYE = 'body parts/eye=Auge', EAR = 'body parts/ear=Ohr', NOSE = 'body parts/nose=Nase', TONGUE = 'body parts/tongue=Zunge', HAND = 'body parts/hand=Hand';
  reg('K-355', [
    { q: 'Du hörst eine Trommel. Womit hörst du sie?', f: 'music/drum', pics: [EAR, EYE, NOSE] },
    { q: 'Eine Zitrone ist sauer. Womit schmeckst du das?', f: 'fruits/lemon', pics: [TONGUE, EAR, EYE] },
    { q: 'Du riechst an einer Rose. Womit riechst du?', f: 'flowers/rose', pics: [NOSE, EAR, HAND] },
    { q: 'Du siehst einen Regenbogen. Womit siehst du ihn?', f: 'weather/rainbow', pics: [EYE, EAR, TONGUE] },
    { q: 'Der Teddy ist weich. Womit fühlst du das?', f: 'toys/teddy_bear', pics: [HAND, EAR, NOSE] },
    { q: 'Du hörst einen Vogel singen. Womit hörst du ihn?', f: 'spring/bird', pics: [EAR, HAND, TONGUE] },
    { q: 'Das Brot riecht frisch. Womit riechst du das?', f: 'At the Supermarket/bread', pics: [NOSE, EYE, HAND] },
  ]);
  reg('K-687', [
    { q: 'Dein Körper braucht das zum Leben. Was ist es?', pics: ['At the Supermarket/water=Wasser', 'toys/ball=Ball', 'toys/doll=Puppe'] },
    { q: 'Was ist Essen, das dein Körper braucht?', pics: ['fruits/apple=Apfel', 'toys/teddy_bear=Teddy', 'toys/blocks=Bausteine'] },
    { q: 'Was ist nur schön zu haben? Man braucht es nicht zum Leben.', pics: ['toys/ball=Ball', 'fruits/banana=Banane', 'At the Supermarket/water=Wasser'] },
    { q: 'Du hast Durst. Was braucht dein Körper?', pics: ['At the Supermarket/water=Wasser', 'toys/teddy_bear=Teddy', 'toys/ball=Ball'] },
    { q: 'Du hast Hunger. Was braucht dein Körper?', pics: ['At the Supermarket/bread=Brot', 'toys/bicycle=Fahrrad', 'toys/doll=Puppe'] },
    Y('Dein Körper braucht Schlaf. Stimmt das?', true),
    Y('Ohne Spielzeug kann dein Körper nicht leben. Stimmt das?', false),
  ]);
  reg('K-711', [
    Y('Du musst niesen. Du niest in deine Armbeuge. Ist das richtig?', true),
    Y('Du musst niesen. Du niest einem Kind ins Gesicht. Ist das richtig?', false),
    Y('Ein benutztes Taschentuch kommt in den Mülleimer. Stimmt das?', true),
    Y('Vor dem Essen wäschst du dir die Hände. Stimmt das?', true),
    Y('Nach der Toilette musst du dir die Hände nicht waschen. Stimmt das?', false),
    Y('Wir waschen die Hände mit Seife, damit die Keime weggehen. Stimmt das?', true),
    Y('Du hast dir die Nase geputzt. Du gibst das Taschentuch einem Freund. Ist das richtig?', false),
    Y('Nach dem Spielen draußen wäschst du dir die Hände, bevor du isst. Stimmt das?', true),
  ]);
  reg('K-968', [
    ...D.ZAHN_SCHRITTE.slice(1).map((s, i) => ({ q: `Beim Zähneputzen: Was kommt nach „${D.ZAHN_SCHRITTE[i].de}“?`, pics: [F(s.f), ...D.ZAHN_SCHRITTE.filter((x, j) => j !== i + 1 && j !== i).slice(0, 2).map((x) => F(x.f))] })),
    { q: 'Was ist gut für die Zähne?', pics: [F(D.SNACK_GUT[0]), F(D.SNACK_SCHLECHT[0]), F(D.SNACK_SCHLECHT[1])] },
    { q: 'Was ist gut für die Zähne?', pics: [F(D.SNACK_GUT[1]), F(D.SNACK_SCHLECHT[2]), F(D.SNACK_SCHLECHT[3])] },
    { q: 'Was ist gut für die Zähne?', pics: [F(D.SNACK_GUT[3]), F(D.SNACK_SCHLECHT[0]), F(D.SNACK_SCHLECHT[2])] },
    { q: 'Was schadet den Zähnen?', pics: [F(D.SNACK_SCHLECHT[1]), F(D.SNACK_GUT[0]), F(D.SNACK_GUT[2])] },
    { q: 'Was schadet den Zähnen?', pics: [F(D.SNACK_SCHLECHT[3]), F(D.SNACK_GUT[1]), F(D.SNACK_GUT[3])] },
    Y('Du putzt dir morgens und abends die Zähne. Stimmt das?', true),
  ].map((x) => (x.pics ? Object.assign(x, { pics: x.pics.map((p) => (typeof p === 'object' && p.pic && !p.de ? p.pic + '=' + p.w : p)) }) : x)));

  /* ---------------------------------------------------------------- dek-essen-und-trinken */
  reg('K-853', [
    { q: 'Was ist ein Milchprodukt?', pics: ['breakfast/milk=Milch', 'fruits/apple=Apfel', 'animals/fish=Fisch'] },
    { q: 'Was ist ein Gemüse?', pics: ['vegetables/carrot=Möhre', 'breakfast/cheese=Käse', 'At the Supermarket/egg=Ei'] },
    { q: 'Was ist Obst?', pics: ['fruits/strawberry=Erdbeere', 'vegetables/broccoli=Brokkoli', 'breakfast/cheese=Käse'] },
    { q: 'Welcher Snack hilft deinem Körper beim Wachsen?', pics: ['fruits/apple=Apfel', 'At the Supermarket/candy=Bonbon', 'desserts and sweets/chocolate_bar=Schokolade'] },
    { q: 'Welches Getränk ist gut für deine Knochen?', pics: ['breakfast/milk=Milch', 'At the Supermarket/soda=Limonade', 'At the Supermarket/candy=Bonbon'] },
    { q: 'Was ist ein Gemüse?', pics: ['vegetables/cucumber=Gurke', 'fruits/banana=Banane', 'breakfast/milk=Milch'] },
  ]);
  reg('K-801', [
    { q: 'Was solltest du jeden Tag trinken?', pics: ['At the Supermarket/water=Wasser', 'At the Supermarket/soda=Limonade', 'At the Supermarket/candy=Bonbon'] },
    Y('Nach dem Toben und Rennen braucht dein Körper Wasser. Stimmt das?', true),
    Y('Wenn du Durst hast, hilft am besten ein Bonbon. Stimmt das?', false),
    Y('Ein Apfel ist ein guter Snack für ein Kind. Stimmt das?', true),
    Y('Eine ganze Tüte Chips ist eine gute Portion für ein Kind. Stimmt das?', false),
    Y('Dein Körper braucht jeden Tag etwas zu trinken. Stimmt das?', true),
  ]);
  reg('K-969', [
    ...D.BROT_SCHRITTE.slice(1).map((s, i) => ({ q: `Wir machen ein Frühstücksbrot. Was kommt nach „${D.BROT_SCHRITTE[i].de}“?`, pics: [F(s.f), ...D.BROT_SCHRITTE.filter((x, j) => j !== i + 1 && j !== i).slice(0, 2).map((x) => F(x.f))] })),
    { q: 'Wir machen ein Frühstücksbrot. Was machst du ganz zuerst?', pics: [F(D.BROT_SCHRITTE[0].f), F(D.BROT_SCHRITTE[2].f), F(D.BROT_SCHRITTE[3].f)] },
    { q: 'Beim Tischdecken: Was liegt in der Mitte vom Platz?', pics: [F(D.PLATZ[0].f), F(D.PLATZ[2].f), F(D.PLATZ[3].f)] },
    { q: 'Beim Tischdecken: Was liegt links neben dem Teller?', pics: [F(D.PLATZ[3].f), F(D.PLATZ[2].f), F(D.PLATZ[1].f)] },
    { q: 'Beim Tischdecken: Was liegt rechts neben dem Teller?', pics: [F(D.PLATZ[2].f), F(D.PLATZ[3].f), F(D.PLATZ[0].f)] },
    Y('Vor dem Essen waschen wir uns die Hände. Stimmt das?', true),
  ]);
  reg('G1-647', [
    Y('Du putzt dir zweimal am Tag die Zähne: morgens und abends. Stimmt das?', true),
    Y('Jeden Tag Wasser trinken ist eine gesunde Gewohnheit. Stimmt das?', true),
    Y('Ganz lange aufbleiben ist eine gesunde Gewohnheit. Stimmt das?', false),
    Y('Eine Gewohnheit ist etwas, das du immer wieder machst. Stimmt das?', true),
    Y('Rechtzeitig ins Bett gehen hilft deinem Körper, sich auszuruhen. Stimmt das?', true),
    Y('Aus dem Becher von einem anderen Kind trinken hält Keime fern. Stimmt das?', false),
    Y('Hände waschen hält Keime fern. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-sicher-und-stark */
  reg('K-707', [
    Y('Du hast dich verlaufen. Du bittest eine Verkäuferin im Laden um Hilfe. Ist das eine gute Idee?', true),
    Y('Es brennt. Du versteckst dich unter dem Bett. Ist das richtig?', false),
    Y('Es brennt. Du gehst schnell hinaus und sagst einem Erwachsenen Bescheid. Ist das richtig?', true),
    { q: 'Du bist krank. Wer hilft dir?', pics: ['occupations/doctor=Ärztin', 'toys/girl=Kind', 'toys/baby_girl=Baby'] },
    { q: 'Wer ist ein Erwachsener, der dir helfen kann?', pics: ['hospital/nurse=Krankenpflegerin', 'activities/reading=Kind', 'toys/girl=Kind'] },
    { q: 'Wer hilft dir in der Kita?', pics: ['occupations/teacher=Erzieherin', 'toys/baby_girl=Baby', 'activities/jumping=Kind'] },
  ]);
  reg('K-773', [
    Y('Deine Erzieherin ist ein Mensch, dem du vertrauen kannst. Stimmt das?', true),
    Y('Ein fremder Mensch in einem Auto ist ein Mensch, dem du vertrauen kannst. Stimmt das?', false),
    Y('Ein Erwachsener, dem du vertraust, hört dir zu, wenn du etwas erzählst. Stimmt das?', true),
    Y('Ein Erwachsener will ein Geheimnis, das dir Angst macht. Das musst du für dich behalten. Stimmt das?', false),
    Y('Ein Geheimnis macht dir Sorgen. Du erzählst es einem Erwachsenen, dem du vertraust. Ist das richtig?', true),
    Y('Opa versteckt ein Geschenk für Mamas Geburtstag. Diese schöne Überraschung darfst du bis zum Geburtstag für dich behalten. Stimmt das?', true),
    Y('Ein Erwachsener hört dir nicht zu. Dann erzählst du es einem anderen Erwachsenen, dem du vertraust. Ist das richtig?', true),
  ]);
  reg('K-806', [
    Y('Medikamente gibt dir nur ein Erwachsener, dem du vertraust. Stimmt das?', true),
    Y('Du findest Tabletten auf dem Boden. Du probierst eine. Ist das richtig?', false),
    Y('Du findest Tabletten auf dem Boden. Du fasst sie nicht an und sagst einem Erwachsenen Bescheid. Ist das richtig?', true),
    Y('Rauch von Zigaretten schadet deiner Lunge. Stimmt das?', true),
    Y('Bier von den Erwachsenen darf ein Kind trinken. Stimmt das?', false),
    Y('Wasser, Essen und Schlaf machen deinen Körper stark. Stimmt das?', true),
    Y('Du findest eine E-Zigarette. Du gehst weg und sagst einem Erwachsenen Bescheid. Ist das richtig?', true),
  ]);
  reg('K-970', D.NOT.map((n) => Y(`„${n.de}“ Ist das ein Notfall, bei dem man die 112 anruft?`, n.notruf, n.f ? F(n.f) : undefined)).map((x) => (x.f === undefined ? { q: x.q, yn: x.yn } : x)).concat([
    Y('Die Notrufnummer von Feuerwehr und Rettungsdienst ist die 112. Stimmt das?', true),
    Y('Bei einem Notruf sagst du, wo du bist. Stimmt das?', true),
  ]));

  /* ---------------------------------------------------------------- dek-tiere-und-ihr-zuhause */
  reg('K-691', [
    { q: 'Was frisst die Kuh?', f: 'farm animals/cow', pics: ['spring/grass=Gras', 'animals/fish=Fisch', 'At the Supermarket/cheese=Käse'] },
    { q: 'Was frisst der Löwe?', f: 'zoo animals/lion', pics: ['At the Supermarket/ham=Fleisch', 'vegetables/lettuce=Salat', 'vegetables/corn=Mais'] },
    { q: 'Was frisst der Frosch?', f: 'forest creatures/frog', pics: ['insects and bugs/mosquito=Mücke', 'miscellaneous/acorn=Eichel', 'fruits/banana=Banane'] },
    { q: 'Was frisst der Hase?', f: 'forest creatures/rabbit', pics: ['vegetables/carrot=Möhre', 'ocean life/fish=Fisch', 'forest creatures/spider=Spinne'] },
    { q: 'Was frisst das Rotkehlchen?', f: 'birds 2/robin', pics: ['insects and bugs/worm=Regenwurm', 'fruits/pineapple=Ananas', 'breakfast/cheese=Käse'] },
    { q: 'Welches Tier frisst nur Pflanzen?', pics: ['farm animals/sheep=Schaf', 'animals/wolf=Wolf', 'animals/tiger=Tiger'] },
    { q: 'Welches Tier frisst Fleisch?', pics: ['zoo animals/lion=Löwe', 'farm animals/cow=Kuh', 'forest creatures/rabbit=Hase'] },
  ]);
  reg('K-692', [
    { q: 'Was braucht ein Frosch an seinem Zuhause?', pics: ['weather/puddle=Wasser', 'breakfast/honey=Honig', 'toys/ball=Ball'] },
    { q: 'Was kann ein Frosch an seinem Zuhause fressen?', pics: ['insects and bugs/cricket=Grille', 'vegetables/carrot=Möhre', 'At the Supermarket/cheese=Käse'] },
    { q: 'Wo kann sich ein Frosch verstecken?', pics: ['camping/log=Baumstamm', 'toys/kite=Drachen', 'toys/robot=Roboter'] },
    { q: 'Was braucht ein Frosch NICHT an seinem Zuhause?', pics: ['toys/teddy_bear=Teddy', 'camping/rock=Stein', 'flowers/water_lily=Seerose'] },
    Y('Ein Frosch braucht Wasser in der Nähe seines Zuhauses. Stimmt das?', true),
    { q: 'Wo kann sich ein Frosch gut verstecken?', pics: ['spring/grass=hohes Gras', 'toys/car=Auto', 'vehicles/bus=Bus'] },
  ]);
  reg('K-693', [
    { q: 'Welches Tier baut aus Ästen einen Damm und eine Burg im Wasser?', pics: ['forest creatures/beaver=Biber', 'birds 2/robin=Rotkehlchen', 'forest creatures/ant=Ameise'] },
    { q: 'Welches Tier baut aus Zweigen ein Nest im Baum?', pics: ['birds 2/robin=Rotkehlchen', 'forest creatures/beaver=Biber', 'forest creatures/ant=Ameise'] },
    { q: 'Welches Tier baut einen Ameisenhaufen?', pics: ['forest creatures/ant=Ameise', 'birds 2/robin=Rotkehlchen', 'forest creatures/beaver=Biber'] },
    { q: 'Welches Tier gräbt sich eine Höhle in die Erde?', pics: ['forest creatures/rabbit=Kaninchen', 'animals/fish=Fisch', 'birds 2/robin=Rotkehlchen'] },
    Y('Ein Vogel baut ein Nest, damit seine Eier sicher sind. Stimmt das?', true),
    Y('Der Biber fällt kleine Bäume, um damit sein Zuhause zu bauen. Stimmt das?', true),
    Y('Eine Ameise baut ihr Nest aus Wolken. Stimmt das?', false),
  ]);
  reg('K-971', D.ACHTSAM.flatMap((a) => [Y(`„${a.gut}“ Ist das gut für das Tier?`, true, F(a.f)), Y(`„${a.schlecht}“ Ist das gut für das Tier?`, false, F(a.f)), Y(`„${a.schlecht2}“ Ist das gut für das Tier?`, false, F(a.f))]));

  /* ---------------------------------------------------------------- dek-fruehling-im-garten */
  reg('K-972', [
    ...D.SAAT.slice(1).map((s, i) => Y(`Beim Säen: Nach „${D.SAAT[i].de}“ kommt „${s.de}“. Stimmt das?`, true)),
    Y(`Beim Säen: Zuerst „${D.SAAT[3].de}“, dann „${D.SAAT[0].de}“. Stimmt das?`, false),
    Y(`Beim Säen: Nach „${D.SAAT[0].de}“ kommt „${D.SAAT[2].de}“. Stimmt das?`, false),
    ...D.SAAT_BRAUCHT.map((b) => Y(`Ein Samen braucht ${b.de}, damit er wächst. Stimmt das?`, b.ja, F(b.f))),
  ]);
  reg('K-973', D.KRABBEL.map((k) => { const o = D.BEINE.filter((_, j) => j !== k.beine); return k.beine === 0 ? Y('Hat dieses Tier Beine?', false, F(k.f)) : Y(`Hat dieses Tier ${D.BEINE[k.beine]}?`, true, F(k.f)); }).concat(
    D.KRABBEL.map((k) => Y(`Hat dieses Tier ${D.BEINE[k.beine === 2 ? 1 : 2]}? Zähle genau.`, false, F(k.f))),
    D.KRABBEL.map((k, i) => { const o = D.KRABBEL.filter((x) => x.beine !== k.beine); return { q: `Welches Tier hat ${D.BEINE[k.beine]}?`, pics: [F(k.f), F(o[i % o.length].f), F(o[(i + 1) % o.length].f)].filter((p, j, all) => all.findIndex((x) => JSON.stringify(x) === JSON.stringify(p)) === j) }; }).filter((x) => x.pics.length === 3),
  ));
  reg('K-201', [
    { q: 'Was lebt?', pics: ['pets/dog=Hund', 'camping/rock=Stein', 'toys/ball=Ball'] },
    { q: 'Was lebt? Es wächst und braucht Wasser.', pics: ['tree/oak=Baum', 'toys/blocks=Bausteine', 'furniture/chair=Stuhl'] },
    { q: 'Was lebt NICHT?', pics: ['camping/rock=Stein', 'pets/cat=Katze', 'flowers/sunflower=Sonnenblume'] },
    { q: 'Was braucht Futter zum Leben?', pics: ['forest creatures/rabbit=Kaninchen', 'toys/teddy_bear=Teddy', 'toys/doll=Puppe'] },
    { q: 'Was wächst?', pics: ['flowers/sunflower=Sonnenblume', 'camping/rock=Stein', 'furniture/chair=Stuhl'] },
    { q: 'Was ist lebendig?', pics: ['insects and bugs/butterfly=Schmetterling', 'toys/kite=Drachen', 'toys/ball=Ball'] },
    { q: 'Was ist NICHT lebendig?', pics: ['toys/robot=Roboter', 'pets/goldfish=Goldfisch', 'flowers/tulip=Tulpe'] },
  ]);
  reg('K-771', [
    Y('Aus einer Bohne in der Erde wächst zuerst ein kleiner Keim. Stimmt das?', true),
    Y('Eine Bohne braucht Wasser, damit sie keimt. Stimmt das?', true),
    Y('Ich vermute, was passiert. Dann schaue ich nach, was wirklich passiert ist. Stimmt das?', true),
    Y('Im Bohnen-Tagebuch malen wir jeden Tag das Gleiche, auch wenn die Bohne gewachsen ist. Stimmt das?', false),
    Y('Die Bohne wächst über Nacht zu einem großen Baum. Stimmt das?', false),
    Y('Zuerst kommt eine kleine Wurzel aus der Bohne, dann ein Keim mit Blättchen. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-kleine-forscher */
  reg('K-825', [
    { q: 'Was schützt deine Augen beim Forschen?', pics: ['accessories/goggles=Schutzbrille', 'accessories/party_hat=Partyhut', 'accessories/mitten=Handschuh'] },
    Y('Beim Forschen probierst du, wie die Sachen schmecken. Ist das richtig?', false),
    Y('Nach dem Forschen wäschst du dir die Hände. Ist das richtig?', true),
    Y('Im Forscherraum rennen wir herum. Ist das richtig?', false),
    Y('Es ist etwas verschüttet. Du sagst der Erzieherin Bescheid. Ist das richtig?', true),
    Y('Wenn du in der Erde gräbst, ziehst du Handschuhe an. Ist das gut?', true),
  ]);
  reg('K-694', [
    { q: 'Was ziehst du?', pics: ['winter/sled=Schlitten', 'toys/ball=Ball', 'At the Supermarket/cart=Einkaufswagen'] },
    { q: 'Was schiebst du?', pics: ['At the Supermarket/cart=Einkaufswagen', 'camping/rope=Seil', 'winter/sled=Schlitten'] },
    { q: 'Woran ziehst du beim Tauziehen?', pics: ['camping/rope=Seil', 'toys/ball=Ball', 'toys/swing=Schaukel'] },
    { q: 'Was stößt du mit dem Fuß an, damit es rollt?', pics: ['toys/ball=Ball', 'christmas/sleigh=Schlitten', 'camping/rope=Seil'] },
    { q: 'Was schiebst du, um den Rasen zu mähen?', pics: ['around the house/lawn_mower=Rasenmäher', 'winter/sled=Schlitten', 'camping/rope=Seil'] },
    { q: 'Was ziehen die Rentiere?', pics: ['christmas/sleigh=Schlitten', 'At the Supermarket/cart=Einkaufswagen', 'toys/swing=Schaukel'] },
  ]);
  reg('K-695', [
    Y('Du stößt einen Ball ganz fest an. Er rollt weiter als nach einem sanften Stoß. Stimmt das?', true),
    Y('Ein sanfter Stoß lässt den Ball schneller rollen als ein fester Stoß. Stimmt das?', false),
    Y('Ein Ball liegt still. Erst ein Stoß bringt ihn ins Rollen. Stimmt das?', true),
    Y('Ein Ball rollt los, wenn du ihn nur anschaust. Stimmt das?', false),
    Y('Wir markieren, wo der Ball liegen bleibt. So sehen wir, wie weit er gerollt ist. Stimmt das?', true),
    Y('Zwei Bälle rollen. Einer rollt weit, einer nur ein Stück. Der weite hat den festeren Stoß bekommen. Stimmt das?', true),
  ]);
  reg('K-696', [
    Y('Ein Ball rollt gegen eine Wand. Er prallt zurück. Stimmt das?', true),
    Y('Ein Ball rollt gegen eine Wand und fliegt in den Himmel. Stimmt das?', false),
    Y('Du stößt einen rollenden Ball von der Seite an. Dann rollt er in eine andere Richtung. Stimmt das?', true),
    Y('Ein Stoß kann die Farbe von einem Ball ändern. Stimmt das?', false),
    Y('Ein Stoß kann ändern, wohin ein Ball rollt. Stimmt das?', true),
    Y('Dein Freund rollt dir den Ball zu, und du stößt ihn zurück. Dann rollt er zu deinem Freund. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-wasser-und-boote */
  reg('K-384', [
    { q: 'Was schwimmt?', pics: ['beach/beach_ball=Wasserball', 'camping/rock=Stein', 'tools/hammer=Hammer'] },
    { q: 'Was geht unter?', pics: ['camping/rock=Stein', 'toys/boat=Boot', 'beach/beach_ball=Wasserball'] },
    { q: 'Was schwimmt auf dem Wasser?', pics: ['spring/leaf=Blatt', 'tools/hammer=Hammer', 'around the house/key=Schlüssel'] },
    { q: 'Was sinkt auf den Boden der Wanne?', pics: ['around the house/key=Schlüssel', 'spring/leaf=Blatt', 'toys/boat=Boot'] },
    { q: 'Was schwimmt in der Wanne?', pics: ['camping/log=Holzstück', 'around the house/key=Schlüssel', 'tools/spanner=Schraubenschlüssel'] },
    { q: 'Was geht in der Wanne unter?', pics: ['tools/hammer=Hammer', 'kitchen tools/sponge=Schwamm', 'spring/leaf=Blatt'] },
  ]);
  reg('K-752', [
    { q: 'Ein Teddy soll trocken über das Wasser kommen. Was kann ihn tragen?', pics: ['toys/boat=Boot', 'beach/rock=Stein', 'classroom/paper=Papier'] },
    Y('Das Boot soll den Teddy trocken tragen. Dann muss es schwimmen. Stimmt das?', true),
    Y('Ein Boot mit einem großen Loch hält das Wasser draußen. Stimmt das?', false),
    Y('Der Teddy ist groß und das Boot ganz klein. Dann passt der Teddy nicht hinein. Stimmt das?', true),
    Y('Ob ein Boot schwimmt, probieren wir in einer Wanne mit Wasser aus. Stimmt das?', true),
    Y('Bevor wir ein Boot bauen, überlegen wir, was das Boot können muss. Stimmt das?', true),
  ]);
  reg('K-699', [
    Y('Alufolie ist gut für ein Boot. Stimmt das?', true),
    Y('Ein schwerer Stein ist gut für ein Boot. Stimmt das?', false),
    Y('Ein Boot braucht einen Rand, damit kein Wasser hineinläuft. Stimmt das?', true),
    Y('Bevor wir das Boot bauen, malen wir einen Plan. Stimmt das?', true),
    Y('Der Teddy sitzt unter dem Boot, damit er trocken bleibt. Stimmt das?', false),
    Y('Eine Schale aus Plastik schwimmt. Stimmt das?', true),
  ]);
  reg('K-700', [
    Y('Nach dem Bauen probieren wir das Boot im Wasser aus. Stimmt das?', true),
    Y('Das Boot ist umgekippt und der Teddy wurde nass. Wir verändern das Boot und probieren es noch einmal. Ist das gut?', true),
    Y('Das Boot ist umgekippt. Wir geben sofort auf. Ist das gut?', false),
    Y('Über den Rand kam Wasser ins Boot. Ein höherer Rand kann helfen. Stimmt das?', true),
    Y('Das Boot ist mit dem Teddy geschwommen. Dann hat unser Boot funktioniert. Stimmt das?', true),
    Y('Wir malen auf, was passiert ist, damit wir es nicht vergessen. Stimmt das?', true),
    Y('Über den Rand kam Wasser ins Boot. Ein niedrigerer Rand hilft. Stimmt das?', false),
  ]);

  /* ---------------------------------------------------------------- dek-sonne-steine-erde */
  reg('K-703', [
    Y('Ein Stein liegt eine Stunde in der Sonne, einer im Schatten. Der Stein in der Sonne ist wärmer. Stimmt das?', true),
    Y('Ein Stein im Schatten wird wärmer als ein Stein in der Sonne. Stimmt das?', false),
    Y('Sonnenlicht wärmt die Dinge, auf die es scheint. Stimmt das?', true),
    Y('An einem heißen Tag kühlst du dich im Schatten ab. Stimmt das?', true),
    Y('Schatten entsteht, wenn etwas das Sonnenlicht abhält. Stimmt das?', true),
    Y('Welcher Stein wärmer ist, finden wir heraus, indem wir daran riechen. Stimmt das?', false),
  ]);
  reg('K-704', [
    Y('Ein Eiswürfel in der Sonne schmilzt. Stimmt das?', true),
    Y('Ein Eiswürfel in der Sonne wird immer größer. Stimmt das?', false),
    Y('Ein Schattendach über dem Eiswürfel lässt ihn langsamer schmelzen. Stimmt das?', true),
    Y('Ein Schattendach hält das Sonnenlicht ab. Stimmt das?', true),
    Y('Das beste Schattendach ist das, unter dem der Eiswürfel zuerst geschmolzen ist. Stimmt das?', false),
    Y('Ein Schattendach können wir aus Papier und Holzstäbchen bauen. Stimmt das?', true),
  ]);
  reg('K-850', [
    Y('Pflanzen wachsen in der Erde. Stimmt das?', true),
    Y('Pflanzen brauchen Wasser zum Wachsen. Stimmt das?', true),
    Y('Wenn wir Durst haben, trinken wir Wasser. Stimmt das?', true),
    Y('Aus Steinen kann man eine feste Mauer bauen. Stimmt das?', true),
    Y('Aus Wasser kann man eine feste Mauer bauen. Stimmt das?', false),
    Y('Samen pflanzen wir in einen Stein. Stimmt das?', false),
    Y('Tiere und Menschen brauchen Wasser zum Leben. Stimmt das?', true),
  ]);
  reg('K-214', [
    { q: 'Was kommt aus der Natur? Kein Mensch hat es gemacht.', pics: ['camping/rock=Stein', 'classroom/crayon=Wachsmalstift', 'toys/ball=Ball'] },
    { q: 'Was haben Menschen gemacht?', pics: ['classroom/crayon=Wachsmalstift', 'miscellaneous/pinecone=Tannenzapfen', 'spring/leaf=Blatt'] },
    { q: 'Was kommt aus der Natur?', pics: ['miscellaneous/pinecone=Tannenzapfen', 'toys/ball=Ball', 'furniture/chair=Stuhl'] },
    { q: 'Was haben Menschen gemacht?', pics: ['furniture/chair=Stuhl', 'spring/leaf=Blatt', 'camping/rock=Stein'] },
    { q: 'Was kommt aus der Natur?', pics: ['miscellaneous/acorn=Eichel', 'classroom/pencil=Bleistift', 'toys/car=Auto'] },
    { q: 'Für dieses Ding haben Menschen Bäume gefällt. Was ist es?', pics: ['classroom/paper=Papier', 'camping/rock=Stein', 'beach/seashell=Muschel'] },
    { q: 'Was hat kein Mensch gemacht?', pics: ['beach/seashell=Muschel', 'classroom/scissors=Schere', 'toys/blocks=Bausteine'] },
  ]);

  /* ---------------------------------------------------------------- dek-bauen-und-erfinden */
  reg('K-975', D.STROM.map((s) => Y('Braucht das Strom?', s.strom, F(s.f))));
  reg('K-976', D.KAPUTT.map((k, i) => { const o = Object.keys(D.WERKZEUG).filter((x) => x !== k.mit); return { q: `„${k.de}“ Womit reparierst du das?`, pics: [F(D.WERKZEUG[k.mit].f), F(D.WERKZEUG[o[i % 3]].f), F(D.WERKZEUG[o[(i + 1) % 3]].f)] }; }).concat([
    Y('Etwas ist kaputt. Wir versuchen zuerst, es zu reparieren, statt es wegzuwerfen. Stimmt das?', true),
    Y('Ein Teddy mit einem kleinen Loch muss sofort in den Müll. Stimmt das?', false),
  ]));
  reg('K-889', [
    Y('Mit dem Tablet machen wir nur, was ein Erwachsener erlaubt hat. Stimmt das?', true),
    Y('Bevor du das Tablet benutzt, fragst du einen Erwachsenen. Ist das richtig?', true),
    Y('Auf dem Tablet erscheint etwas, das dir Angst macht. Du sagst einem Erwachsenen Bescheid. Ist das richtig?', true),
    Y('Auf dem Tablet darfst du alles öffnen, was du findest. Stimmt das?', false),
    Y('Wenn wir mit dem Tablet fertig sind, machen wir es aus und legen es weg. Stimmt das?', true),
    Y('Etwas Gruseliges erscheint auf dem Tablet. Du behältst es als Geheimnis. Ist das richtig?', false),
  ]);
  reg('K-854', [
    Y('Etwas auf dem Bildschirm macht dir Angst. Du schaltest aus und sagst einem Erwachsenen Bescheid. Ist das richtig?', true),
    Y('Etwas auf dem Bildschirm macht dir Angst. Du schaust einfach weiter. Ist das richtig?', false),
    Y('Eine Nachricht sagt: „Das ist ein Geheimnis, sag es keinem.“ Du zeigst sie einem Erwachsenen. Ist das richtig?', true),
    Y('Jemand, den du nicht kennst, fragt im Spiel, wo du wohnst. Du sagst es ihm. Ist das richtig?', false),
    Y('Kinder in einem Spiel beschimpfen dich. Das ist in Ordnung. Stimmt das?', false),
    Y('Wenn dich etwas auf dem Bildschirm traurig macht, hilft dir ein Erwachsener, dem du vertraust. Stimmt das?', true),
  ]);

  /* ---------------------------------------------------------------- dek-unterwegs */
  reg('K-723', [
    Y('Ein Plan zeigt einen Ort von oben. Stimmt das?', true),
    Y('Ein Plan zeigt einen Ort von unten. Stimmt das?', false),
    { q: 'Auf dem Plan ist ein kleines Bild von einer Rutsche. Was ist dort?', pics: ['activities/playground=Spielplatz', 'vehicles/train=Bahnhof', 'classroom/book=Bücherei'] },
    { q: 'Auf dem Plan ist ein kleines Bild von einem Buch. Was ist dort?', pics: ['classroom/book=Bücherei', 'activities/playground=Spielplatz', 'camping/lake=Teich'] },
    Y('Auf einem Plan ist alles viel kleiner gezeichnet, als es wirklich ist. Stimmt das?', true),
    Y('Du malst einen Weg vom Haus zur Kita. Der Weg zeigt, wie du gehst. Stimmt das?', true),
  ]);
  const ST = D.STELLEN;
  reg('K-977', [
    ...ST.map((s) => Y(`Du willst über die Straße. Ist es sicher, ${s.de} hinüberzugehen?`, s.sicher, F(s.f))),
    ...D.BORD.slice(1).map((b, i) => Y(`Am Bordstein: Nach „${D.BORD[i].de}“ kommt „${b.de}“. Stimmt das?`, true)),
    Y(`Am Bordstein: Zuerst „${D.BORD[2].de}“, dann „${D.BORD[0].de}“. Stimmt das?`, false),
    Y('An der Ampel gehst du bei Rot über die Straße. Ist das richtig?', false),
  ]);
  reg('K-803', [
    Y('Beim Fahrradfahren schützt ein Helm deinen Kopf. Stimmt das?', true),
    Y('Beim Fahrradfahren schützt eine Mütze deinen Kopf genauso gut wie ein Helm. Stimmt das?', false),
    { q: 'Was hält dich im tiefen Wasser oben?', pics: ['summer/life_jacket=Schwimmweste', 'summer/sun_hat=Sonnenhut', 'summer/flip-flops=Badelatschen'] },
    Y('Im Auto schnallst du dich jedes Mal an. Stimmt das?', true),
    Y('Im Auto schnallst du dich nur bei langen Fahrten an. Stimmt das?', false),
    Y('Im Auto sitzt du in einem Kindersitz. Stimmt das?', true),
    Y('Der Gurt vom Helm ist zu und sitzt fest. Ist das richtig?', true),
    Y('Der Helm sitzt locker, der Gurt ist offen. Ist das richtig?', false),
  ]);
  reg('K-804', [
    Y('Ein Spielplatz mit einem Erwachsenen in der Nähe ist ein sicherer Ort zum Spielen. Stimmt das?', true),
    Y('Eine Straße mit vielen Autos ist ein sicherer Ort zum Spielen. Stimmt das?', false),
    Y('An Bahngleisen darfst du spielen. Stimmt das?', false),
    Y('Bevor du an einem neuen Ort spielst, fragst du einen Erwachsenen. Ist das richtig?', true),
    Y('Ein eingezäunter Garten ist ein sicherer Ort zum Spielen. Stimmt das?', true),
    Y('Neben einem heißen Herd zu spielen, ist sicher. Stimmt das?', false),
  ]);
};
