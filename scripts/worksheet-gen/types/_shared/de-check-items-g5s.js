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
    Y('Im Schwimmbad passt der Bademeister auf, dass niemand ein anderes Kind ins Wasser schubst. Stimmt das?', true),
    Y('Beim Fußball achtet die Schiedsrichterin darauf, dass alle nach den Regeln spielen. Stimmt das?', true),
    Y('Der Lotse an der Straße schickt die Kinder über die Straße, wenn gerade ein Auto kommt. Stimmt das?', false),
    Y('Im Bus sagt die Busfahrerin: „Bitte gut festhalten!“ So fällt niemand hin. Stimmt das?', true),
    Y('In der Bücherei achtet die Bibliothekarin darauf, dass die Kinder laut durch die Regale rennen. Stimmt das?', false),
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
    { q: 'Welches Tier trägt sein Haus immer mit sich herum?', pics: ['animals/turtle=Schildkröte', 'forest creatures/fox=Fuchs', 'farm animals/horse=Pferd'] },
    Y('Der Fuchs wohnt in einem Bau unter der Erde. Stimmt das?', true),
    Y('Der Specht klopft sich mit dem Schnabel eine Höhle in den Baumstamm. Stimmt das?', true),
    Y('Ein Fisch baut sich ein Nest oben im Baum. Stimmt das?', false),
    Y('Bienen wohnen in einem Bienenstock. Stimmt das?', true),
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
  reg('K-975', D.STROM.map((s) => Y('Braucht das Strom?', s.strom, F(s.f))).concat([
    Y('Kinder stecken nie etwas in eine Steckdose. Stimmt das?', true),
    Y('Du fasst einen Stecker mit nassen Händen an. Ist das richtig?', false),
    Y('Eine Taschenlampe bekommt ihren Strom aus Batterien. Stimmt das?', true),
    Y('Ein Ball braucht Strom, damit er rollt. Stimmt das?', false),
    Y('Ein Kabel ist kaputt. Du sagst einem Erwachsenen Bescheid und fasst es nicht an. Ist das richtig?', true),
  ]));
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

  /* ================================================================ G5b (2026-12-20): the types the first pass left without cards */
  const KG = () => require('../../data/sach/su-de-k-german.js').GERMAN;     // the German page banks (data only)
  const bankChoose = (id) => KG()[id].bank.entry.choose.items.map((x) => ({ q: x.q, s: x.s, right: x.right, wrong: x.wrong }));
  const AHOME = { nest: 'Vogelnest', hive: 'Bienennest', web: 'Spinnennetz', anthill: 'Ameisenhaufen' };
  const home = (k) => ({ html: (px) => require('../../primitives/animal-home.js').animalHome({ id: k, px: Math.max(px, 72) }).svg.replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`), w: AHOME[k] });

  // dek-tiere-und-ihr-zuhause, lesson 1: Haustiere, Bauernhoftiere, Wildtiere, wo Tiere wohnen
  reg('K-204', [
    Y('Ist dieses Tier ein Haustier?', true, 'pets/hamster=Hamster'),
    Y('Ist dieses Tier ein Haustier?', false, 'zoo animals/lion=Löwe'),
    Y('Ist dieses Tier ein Haustier?', true, 'pets/goldfish=Goldfisch'),
    Y('Ist dieses Tier ein Haustier?', false, 'zoo animals/giraffe=Giraffe'),
    Y('Ist dieses Tier ein Wildtier?', true, 'zoo animals/zebra=Zebra'),
    Y('Ist dieses Tier ein Wildtier?', false, 'pets/rabbit=Kaninchen'),
    Y('Ein Haustier wohnt bei Menschen, und sie sorgen für es. Stimmt das?', true),
  ]);
  reg('K-209', [
    Y('Lebt dieses Tier auf dem Bauernhof?', true, 'farm animals/pig=Schwein'),
    Y('Lebt dieses Tier auf dem Bauernhof?', false, 'zoo animals/bear=Bär'),
    Y('Lebt dieses Tier auf dem Bauernhof?', true, 'farm animals/goat=Ziege'),
    Y('Lebt dieses Tier auf dem Bauernhof?', false, 'zoo animals/monkey=Affe'),
    Y('Lebt dieses Tier auf dem Bauernhof?', false, 'zoo animals/elephant=Elefant'),
    Y('Das Huhn legt Eier. Stimmt das?', true),
    Y('Die Kuh gibt uns Milch. Stimmt das?', true),
  ]);
  reg('K-383', [
    { q: 'Wo wohnt die Biene?', f: 'forest creatures/bee=Biene', pics: [home('hive'), home('web'), home('anthill')] },
    { q: 'Wo wohnt die Spinne?', f: 'forest creatures/spider=Spinne', pics: [home('web'), home('hive'), home('nest')] },
    { q: 'Wo lebt der Fisch?', f: 'animals/fish=Fisch', right: 'im Wasser', wrong: ['im Baum', 'in der Erde'] },
    { q: 'Wo lebt das Eichhörnchen?', f: 'forest creatures/squirrel=Eichhörnchen', right: 'im Baum', wrong: ['im Wasser', 'in der Erde'] },
    { q: 'Wo lebt der Regenwurm?', f: 'insects and bugs/worm=Regenwurm', right: 'in der Erde', wrong: ['im Baum', 'im Wasser'] },
  ]);
  // lesson 4: Modelle
  reg('K-826', bankChoose('K-826'));

  // dek-kleine-forscher, lessons 2, 3, 7, 8, 9
  const TOOL = (q, f, r) => ({ q, f, right: r, wrong: ['mit der Lupe', 'mit der Waage', 'mit dem Lineal', 'mit dem Messbecher'].filter((x) => x !== r).slice(0, 2) });
  reg('K-896', [
    TOOL('Womit schaust du dir einen winzigen Käfer genauer an?', 'insects and bugs/ladybug=Marienkäfer', 'mit der Lupe'),
    TOOL('Womit findest du heraus, welcher Stein schwerer ist?', 'camping/rock=Stein', 'mit der Waage'),
    TOOL('Womit misst du, wie lang ein Regenwurm ist?', 'insects and bugs/worm=Regenwurm', 'mit dem Lineal'),
    { q: 'Womit misst du, wie viel Wasser du eingießt?', f: 'kitchen tools/jug=Krug', right: 'mit dem Messbecher', wrong: ['mit der Lupe', 'mit dem Lineal'] },
    TOOL('Womit siehst du die feinen Linien auf einem Blatt?', 'spring/leaf=Blatt', 'mit der Lupe'),
    TOOL('Womit findest du heraus, ob der Apfel oder die Feder schwerer ist?', 'fruits/apple=Apfel', 'mit der Waage'),
  ]);
  const ZH = (s, yn) => Y(`„${s}“ Ist das gut zugehört?`, yn);
  reg('K-827', [
    ...bankChoose('K-827'),
    ZH('Ich schaue das Kind an, das spricht.', true),
    ZH('Ich rede dazwischen, während mein Freund spricht.', false),
    ZH('Ich frage: Woher weißt du das?', true),
    ZH('Ich lache über die Idee von meinem Freund.', false),
  ]);
  reg('K-697', [
    Y('Wir machen die Rampe höher. Dann rollt das Auto weiter. Stimmt das?', true),
    Y('Wände an der Seite halten das Auto auf der Rampe. Stimmt das?', true),
    Y('Der Versuch hat nicht geklappt. Wir ändern etwas und probieren es noch mal. Ist das richtig?', true),
    Y('Der Versuch hat nicht geklappt. Forscher hören dann sofort auf. Stimmt das?', false),
    { q: 'Was rollt gut eine Rampe hinunter?', pics: ['toys/car=Spielzeugauto', 'toys/blocks=Bauklötze', 'toys/teddy_bear=Teddy'] },
  ]);
  reg('K-698', [
    { q: 'Beim ersten Versuch fallen drei Klötze um, beim zweiten Versuch fünf Klötze. Wann fallen mehr Klötze um?', right: 'beim zweiten Versuch', wrong: ['beim ersten Versuch'] },
    { q: 'Beim ersten Versuch fallen zwei Klötze um, beim zweiten vier, beim dritten einer. Wann fallen die meisten Klötze um?', right: 'beim zweiten Versuch', wrong: ['beim ersten Versuch', 'beim dritten Versuch'] },
    { q: 'Beim ersten Versuch fallen zwei Klötze um und beim zweiten auch zwei. Wie viele Klötze sind es zusammen?', right: 'vier', wrong: ['zwei', 'drei'] },
    Y('Nach jedem Versuch zählen wir, wie viele Klötze umgefallen sind. Ist das richtig?', true),
    Y('Wir probieren es nur einmal und vergleichen nicht. So finden Forscher etwas heraus. Stimmt das?', false),
  ]);
  reg('K-897', [
    Y('Zieht der Magnet das an?', true, 'tools/nail=Nagel'),
    Y('Zieht der Magnet das an?', false, 'classroom/eraser=Radiergummi'),
    Y('Zieht der Magnet das an?', false, 'fruits/banana=Banane'),
    Y('Zieht der Magnet das an?', false, 'classroom/crayon=Wachsmalstift'),
    Y('Ein Magnet zieht eine Büroklammer aus Stahl an. Stimmt das?', true),
    Y('Ein Magnet zieht ein Blatt Papier an. Stimmt das?', false),
    Y('Zwei gleiche Enden von zwei Magneten stoßen sich ab. Stimmt das?', true),
    Y('Der Nordpol und der Südpol von zwei Magneten ziehen sich an. Stimmt das?', true),
  ]);

  // dek-unterwegs, lessons 5-10
  reg('K-983', [
    { q: 'Was gehört zu deiner Adresse?', right: 'die Straße, die Hausnummer und der Ort', wrong: ['dein Lieblingsessen und deine Lieblingsfarbe', 'der Name von deinem Kuscheltier'] },
    Y('Du hast dich verlaufen. Du sagst deine Adresse einer Polizistin. Ist das richtig?', true, 'occupations/police_officer=Polizistin'),
    Y('Du hast dich im Supermarkt verlaufen. Du sagst deine Adresse der Verkäuferin an der Kasse. Ist das richtig?', true, 'occupations/cashier=Verkäuferin'),
    Y('Ein Fremder im Park fragt nach deiner Adresse. Sagst du sie ihm?', false),
    Y('Ein Spiel im Internet fragt nach deiner Adresse. Schreibst du sie hinein?', false),
    Y('Im Notfall sagst du deine Adresse am Telefon unter 112. Ist das richtig?', true),
    Y('Ein Fremder in einem Auto fragt nach deiner Adresse. Sagst du sie ihm?', false),
  ]);
  reg('K-210', [
    { q: 'Wo fährt das?', f: 'vehicles/sailboat=Segelboot', right: 'auf dem Wasser', wrong: ['auf dem Land'] },
    { q: 'Wo fährt das?', f: 'vehicles/truck=Lastwagen', right: 'auf dem Land', wrong: ['auf dem Wasser'] },
    { q: 'Wo fährt das?', f: 'vehicles/ship=Schiff', right: 'auf dem Wasser', wrong: ['auf dem Land'] },
    { q: 'Wo fährt das?', f: 'vehicles/train=Zug', right: 'auf dem Land', wrong: ['auf dem Wasser'] },
    { q: 'Wo fährt das?', f: 'vehicles/canoe=Kanu', right: 'auf dem Wasser', wrong: ['auf dem Land'] },
    { q: 'Wo fährt das?', f: 'vehicles/bus=Bus', right: 'auf dem Land', wrong: ['auf dem Wasser'] },
  ]);
  reg('K-206', [
    Y('Kann das fliegen?', true, 'Things That Fly/bee=Biene'),
    Y('Kann das fliegen?', false, 'animals/dog=Hund'),
    Y('Kann das fliegen?', true, 'Things That Fly/owl=Eule'),
    Y('Kann das fliegen?', false, 'animals/turtle=Schildkröte'),
    Y('Kann das fliegen?', true, 'Things That Fly/butterfly=Schmetterling'),
    Y('Kann das fliegen?', false, 'animals/horse=Pferd'),
    Y('Kann das fliegen?', true, 'Things That Fly/airplane=Flugzeug'),
  ]);
  reg('K-982', [
    { q: 'Was zeigt das Bild?', f: 'camping/mountain=Berg', right: 'einen Berg', wrong: ['einen See', 'eine Insel'] },
    { q: 'Was zeigt das Bild?', f: 'camping/river=Fluss', right: 'einen Fluss', wrong: ['einen Berg', 'eine Insel'] },
    { q: 'Was zeigt das Bild?', f: 'beach/island=Insel', right: 'eine Insel', wrong: ['einen Fluss', 'einen Berg'] },
    { q: 'Wo fährst du mit einer Seilbahn nach oben?', right: 'in den Bergen', wrong: ['am Meer'] },
    { q: 'Wo steht ein Leuchtturm, der den Schiffen den Weg zeigt?', right: 'am Meer', wrong: ['in den Bergen'] },
    { q: 'Wo kannst du Muscheln sammeln?', right: 'am Meer', wrong: ['in den Bergen'] },
    Y('Eine Insel ist Land mit Wasser rundherum. Stimmt das?', true),
  ]);
  const HH = { art: 'hochhaus', w: 'Hochhaus' }, SB = { art: 'strassenbahn', w: 'Straßenbahn' }, MD = { art: 'maehdrescher', w: 'Mähdrescher' };
  reg('K-777', [
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: 'vehicles/tractor=Traktor', right: 'auf dem Land', wrong: ['in der Stadt'] },
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: 'vehicles/taxi=Taxi', right: 'in der Stadt', wrong: ['auf dem Land'] },
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: HH, right: 'in der Stadt', wrong: ['auf dem Land'] },
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: MD, right: 'auf dem Land', wrong: ['in der Stadt'] },
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: SB, right: 'in der Stadt', wrong: ['auf dem Land'] },
    { q: 'Siehst du das eher in der Stadt oder auf dem Land?', f: 'farm animals/cow=Kuh', right: 'auf dem Land', wrong: ['in der Stadt'] },
  ]);
  reg('K-980', [
    Y('Ein Globus ist ein Modell der Erde. Stimmt das?', true),
    { q: 'Was ist auf dem Globus blau?', right: 'das Wasser', wrong: ['das Land'] },
    { q: 'Gibt es auf der Erde mehr Land oder mehr Wasser?', right: 'mehr Wasser', wrong: ['mehr Land'] },
    { q: 'Welche Form hat ein Globus?', right: 'rund wie ein Ball', wrong: ['flach wie ein Blatt', 'eckig wie ein Würfel'] },
    Y('Deutschland liegt in Europa. Stimmt das?', true),
  ]);
  reg('K-724', [
    { q: 'Es schneit, und es ist sehr kalt. Was ziehst du draußen an?', pics: ['winter/mittens=Fäustlinge', 'clothing/swimsuit=Badeanzug', 'summer/sandals=Sandalen'] },
    { q: 'Im Sommer am Meer ist es heiß. Was ziehst du an?', pics: ['summer/sun_hat=Sonnenhut', 'clothing/scarf=Schal', 'clothing/boots=Stiefel'] },
    { q: 'Was kannst du im Schnee in den Bergen machen?', right: 'Schlitten fahren', wrong: ['Sandburgen bauen', 'im warmen Meer baden'] },
    { q: 'Was kannst du im Sommer am Strand machen?', right: 'Sandburgen bauen', wrong: ['Schlitten fahren', 'einen Schneemann bauen'] },
    { q: 'Warum tragen Menschen an heißen Tagen leichte Kleidung?', right: 'damit ihnen nicht zu heiß wird', wrong: ['damit ihnen warm wird', 'damit sie trocken bleiben'] },
  ]);
  // dek-herbst, lessons 1, 2
  reg('K-745', [
    Y('Beim Herbstspaziergang pflückst du allein Pilze und isst sie. Ist das richtig?', false, 'vegetables/mushroom=Pilz'),
    Y('Du findest Beeren am Weg. Du isst sie nicht. Ist das richtig?', true, 'fruits/blackberry=Beeren'),
    { q: 'Von welchem Baum kommt die Eichel?', f: 'miscellaneous/acorn=Eichel', right: 'von der Eiche', wrong: ['vom Ahorn', 'von der Kiefer'] },
    { q: 'Von welchem Baum kommt der Zapfen?', f: 'miscellaneous/pinecone=Kiefernzapfen', right: 'von der Kiefer', wrong: ['von der Eiche', 'vom Kastanienbaum'] },
    { q: 'Ist eine Kastanie ein Blatt oder ein Samen?', right: 'ein Samen', wrong: ['ein Blatt'] },
  ]);
  reg('K-340', [
    Y('Gehört das zum Winter?', true, 'winter/sled=Schlitten'),
    Y('Gehört das zum Winter?', false, 'beach/sandcastle=Sandburg'),
    Y('Gehört das zum Sommer?', true, 'desserts and sweets/popsicle=Eis am Stiel'),
    Y('Gehört das zum Sommer?', false, 'winter/icicle=Eiszapfen'),
    Y('Gehört das zum Frühling?', true, 'flowers/tulip=Tulpe'),
    Y('Gehört das zum Herbst?', true, 'vegetables/pumpkin=Kürbis'),
  ]);
  reg('K-207', [
    { q: 'Ziehst du das eher im Sommer oder im Winter an?', f: 'clothing/scarf=Schal', right: 'im Winter', wrong: ['im Sommer'] },
    { q: 'Ziehst du das eher im Sommer oder im Winter an?', f: 'clothing/swimsuit=Badeanzug', right: 'im Sommer', wrong: ['im Winter'] },
    { q: 'Ziehst du das eher im Sommer oder im Winter an?', f: 'winter/earmuffs=Ohrenschützer', right: 'im Winter', wrong: ['im Sommer'] },
    { q: 'Ziehst du das eher im Sommer oder im Winter an?', f: 'clothing/sweater=Pullover', right: 'im Winter', wrong: ['im Sommer'] },
    { q: 'Ziehst du das eher im Sommer oder im Winter an?', f: 'clothing/t-shirt=T-Shirt', right: 'im Sommer', wrong: ['im Winter'] },
  ]);
  // dek-wetter-winter, lessons 1, 4, 7
  reg('K-211', [
    Y('Ist das heiß?', true, 'summer/campfire=Lagerfeuer'),
    Y('Ist das heiß?', false, 'winter/icicle=Eiszapfen'),
    Y('Ist das heiß?', true, 'winter/fireplace=Kaminfeuer'),
    Y('Ist das kalt?', true, 'winter/snowman=Schneemann'),
    Y('Ist das kalt?', false, 'weather/sun=Sonne'),
    Y('Ist das kalt?', true, 'desserts and sweets/popsicle=Eis am Stiel'),
    Y('Heiße Sachen fasst du nicht an. Ist das richtig?', true),
  ]);
  const WS = { sonne: 'weather/sunny=Sonne', wolke: 'weather/cloudy=Wolke', regen: 'weather/rainy=Regen', gewitter: 'weather/thunderstorm=Gewitter', schnee: 'weather/snowflake=Schnee', bogen: 'weather/rainbow=Regenbogen' };
  reg('K-356', [
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.regen, right: 'Regen', wrong: ['Sonne', 'Schnee'] },
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.sonne, right: 'Sonne', wrong: ['Gewitter', 'Regen'] },
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.schnee, right: 'Schnee', wrong: ['Sonne', 'Regenbogen'] },
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.gewitter, right: 'Gewitter', wrong: ['Sonne', 'Schnee'] },
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.bogen, right: 'Regenbogen', wrong: ['Wolke', 'Schnee'] },
    { q: 'Welches Wetter zeigt dieses Zeichen?', f: WS.wolke, right: 'Wolke', wrong: ['Sonne', 'Regenbogen'] },
  ]);
  reg('K-747', [
    { q: 'Wo schmilzt der Schnee meistens am schnellsten?', right: 'wo es am wärmsten ist', wrong: ['wo es am kältesten ist'] },
    { q: 'Ein Becher Schnee steht drinnen, einer draußen im Frost. Wo schmilzt der Schnee schneller?', right: 'drinnen', wrong: ['draußen im Frost'] },
    Y('Schnee wird zu Wasser, wenn es warm wird. Stimmt das?', true),
    Y('Für den Versuch stellen wir den Schnee auf die heiße Herdplatte. Ist das richtig?', false),
  ]);
  reg('K-967', [
    { q: 'Die Taschenlampe leuchtet von links auf den Teddy. Auf welcher Seite ist sein Schatten?', right: 'rechts', wrong: ['links'] },
    { q: 'Die Taschenlampe leuchtet von rechts auf den Ball. Auf welcher Seite ist sein Schatten?', right: 'links', wrong: ['rechts'] },
    { q: 'Der Teddy geht ganz nah an die Lampe. Wird sein Schatten groß oder klein?', right: 'groß', wrong: ['klein'] },
    Y('Ohne Licht gibt es keinen Schatten. Stimmt das?', true),
    Y('Der Schatten fällt auf die Seite, auf der die Lampe steht. Stimmt das?', false),
  ]);

  // dek-mein-koerper, lessons 2, 3, 5, 8, 9
  const BP = { auge: 'body parts/eye=Auge', ohr: 'body parts/ear=Ohr', hand: 'body parts/hand=Hand', fuss: 'body parts/foot=Fuß', knie: 'body parts/knee=Knie', nase: 'body parts/nose=Nase', mund: 'body parts/mouth=Mund' };
  reg('K-363', [
    Y('Hast du diesen Körperteil zweimal?', true, BP.auge),
    Y('Hast du diesen Körperteil zweimal?', true, BP.ohr),
    Y('Hast du diesen Körperteil zweimal?', false, BP.nase),
    Y('Hast du diesen Körperteil zweimal?', true, BP.hand),
    Y('Hast du diesen Körperteil zweimal?', false, BP.mund),
    Y('Hast du diesen Körperteil zweimal?', true, BP.knie),
  ]);
  reg('K-360', [
    ['Wie viele Finger hast du an einer Hand?', 'fünf', 'vier', 'zehn'],
    ['Wie viele Finger hast du an beiden Händen zusammen?', 'zehn', 'fünf', 'acht'],
    ['Wie viele Zehen hast du an einem Fuß?', 'fünf', 'drei', 'zehn'],
    ['Wie viele Daumen hast du an einer Hand?', 'einen', 'zwei', 'fünf'],
    ['Wie viele Beine hast du?', 'zwei', 'vier', 'drei'],
  ]);
  reg('K-380', [
    { q: 'Wofür benutzt du das?', f: 'around the house/comb=Kamm', right: 'zum Haarekämmen', wrong: ['zum Zähneputzen', 'zum Naseputzen'] },
    { q: 'Wofür benutzt du das?', f: 'At the Supermarket/toothbrush=Zahnbürste', right: 'zum Zähneputzen', wrong: ['zum Haarekämmen', 'zum Schlafen'] },
    { q: 'Wofür benutzt du das?', f: 'hospital/tissue=Taschentuch', right: 'zum Naseputzen', wrong: ['zum Zähneputzen', 'zum Haarekämmen'] },
    { q: 'Wofür benutzt du das?', f: 'furniture/bed=Bett', right: 'zum Schlafen', wrong: ['zum Naseputzen', 'zum Zähneputzen'] },
    { q: 'Wofür benutzt du das?', f: 'summer/sun_hat=Sonnenhut', right: 'gegen die heiße Sonne', wrong: ['zum Schlafen', 'zum Haarekämmen'] },
  ]);
  reg('K-382', [
    ['Beim Händewaschen: Was machst du zuerst?', 'die Hände nass machen', 'die Hände abtrocknen', 'die Seife abspülen'],
    ['Beim Händewaschen: Was kommt nach dem Nassmachen?', 'die Hände einseifen', 'die Hände abtrocknen', 'die Seife abspülen'],
    ['Beim Händewaschen: Was kommt nach dem Einseifen?', 'die Hände gut reiben', 'die Hände abtrocknen', 'die Hände nass machen'],
    ['Beim Händewaschen: Was kommt nach dem Reiben?', 'die Seife abspülen', 'die Hände einseifen', 'die Hände nass machen'],
    ['Beim Händewaschen: Was machst du ganz zum Schluss?', 'die Hände abtrocknen', 'die Hände einseifen', 'die Hände nass machen'],
    Y('Beim Händewaschen reibst du auch zwischen den Fingern. Ist das richtig?', true),
  ]);
  reg('K-901', [
    Y('Du trinkst aus deinem eigenen Becher. Stoppt das Keime?', true, 'kitchen tools/cup=Becher'),
    Y('Du trinkst mit einem Freund aus einem Becher. Stoppt das Keime?', false),
    Y('Du benutzt die Zahnbürste von deinem Bruder. Stoppt das Keime?', false, 'around the house/toothbrush=Zahnbürste'),
    Y('Keime sind so klein, dass du sie nicht sehen kannst. Stimmt das?', true),
    Y('Impfungen helfen, dass wir nicht krank werden. Stimmt das?', true),
    Y('Wer krank ist, bleibt am besten zu Hause. Stimmt das?', true),
  ]);
  reg('K-800', [
    { q: 'Welches Tier kann dich stechen, und dann juckt die Haut?', pics: ['insects and bugs/mosquito=Mücke', 'insects and bugs/butterfly=Schmetterling', 'insects and bugs/snail=Schnecke'] },
    { q: 'Was teilst du nicht mit einem anderen Kind?', pics: ['clothing/beanie=Mütze', 'classroom/crayon=Wachsmalstift', 'toys/blocks=Bauklötze'] },
    Y('Etwas hat dich gestochen. Du sagst es einem Erwachsenen. Ist das richtig?', true),
    Y('Du kratzt den Stich auf, bis er blutet. Ist das richtig?', false),
    Y('Eine Zecke ziehst du selbst heraus. Ist das richtig?', false),
    Y('Ein kühles Tuch auf dem Mückenstich hilft gegen das Jucken. Stimmt das?', true),
    Y('Läuse sind winzige Tiere, die in den Haaren leben. Stimmt das?', true),
  ]);

  // dek-sicher-und-stark, lessons 3, 5, 6
  const WEH = (s, r, w) => ({ q: `Wie kann dir ${s} wehtun?`, right: r, wrong: w });
  reg('K-902', [
    Y('Kann dir das wehtun?', true, 'kitchen tools/knife=Messer'),
    Y('Kann dir das wehtun?', false, 'toys/teddy_bear=Teddy'),
    Y('Kann dir das wehtun?', true, 'tools/handsaw=Säge'),
    Y('Kann dir das wehtun?', false, 'classroom/book=Buch'),
    Y('Kann dir das wehtun?', true, 'tools/screwdriver=Schraubenzieher'),
    WEH('ein Messer', 'es kann schneiden', ['es kann verbrennen', 'es kann schlagen']),
    WEH('ein Nagel', 'er kann stechen', ['er kann verbrennen', 'er kann schlagen']),
    WEH('eine Kerzenflamme', 'sie kann verbrennen', ['sie kann schneiden', 'sie kann stechen']),
    Y('Du trägst die Schere geschlossen, mit der Spitze nach unten. Ist das richtig?', true, 'classroom/scissors=Schere'),
    Y('Du findest Scherben. Du hebst sie mit den Händen auf. Ist das richtig?', false),
  ]);
  const ALG = (who, was, r, w) => ({ q: `${who} hat eine Allergie gegen ${was}. Was darf ${who} nicht essen?`, pics: [r, ...w] });
  reg('K-802', [
    ALG('Ben', 'Eier', 'At the Supermarket/egg=Ei', ['fruits/apple=Apfel', 'vegetables/carrot=Möhre']),
    ALG('Leo', 'Milch', 'At the Supermarket/cheese=Käse', ['fruits/banana=Banane', 'vegetables/cucumber=Gurke']),
    ALG('Lina', 'Fisch', 'At the Supermarket/fish=Fisch', ['fruits/orange=Orange', 'vegetables/potato=Kartoffel']),
    ALG('Paul', 'Weizen', 'At the Supermarket/bread=Brot', ['fruits/pear=Birne', 'vegetables/broccoli=Brokkoli']),
    Y('Du tauschst dein Frühstück mit einem anderen Kind. Ist das eine gute Wahl?', false),
    Y('Du fragst einen Erwachsenen, bevor du Essen teilst. Ist das eine gute Wahl?', true),
    Y('Du setzt dich zu einem Kind, das eine Allergie hat. Ist das eine gute Wahl?', true),
  ]);
  reg('K-808', [
    Y('Jemand ärgert dich immer wieder. Du sagst laut und deutlich „Stopp!“. Ist das richtig?', true),
    { q: 'Jemand ärgert dich immer wieder. Du hast „Stopp!“ gesagt. Was machst du dann?', right: 'weggehen und es einem vertrauten Erwachsenen sagen', wrong: ['zurückhauen', 'es niemandem erzählen'] },
    Y('Kinder beschimpfen ein Kind. Du lachst mit. Hilft das?', false),
    Y('Du setzt dich zu einem Kind, das allein ist. Hilft das?', true),
    Y('Du erzählst einer Erzieherin, dass ein Kind immer wieder geärgert wird. Hilft das?', true),
    Y('Jeden Tag sagt ein Kind zu Ella: „Du darfst nicht mitspielen.“ Ist das in Ordnung?', false),
  ]);

  // dek-ich-und-die-anderen, lessons 1, 5, 6, 7
  const EMO = { froh: 'emotions/happy=fröhlich', traurig: 'emotions/sad=traurig', wuetend: 'emotions/angry=wütend', aufgeregt: 'emotions/excited=aufgeregt' };
  reg('K-332', [
    { q: 'Ein Kind hat Geburtstag und bekommt ein Geschenk. Wie fühlt es sich?', right: 'fröhlich', wrong: ['traurig', 'wütend'] },
    { q: 'Ein Kind hat sein Kuscheltier verloren. Wie fühlt es sich?', right: 'traurig', wrong: ['fröhlich', 'aufgeregt'] },
    { q: 'Ein Kind wirft mit Absicht Toms Turm um. Wie fühlt sich Tom vielleicht?', right: 'wütend', wrong: ['fröhlich', 'aufgeregt'] },
    { q: 'Morgen fahrt ihr in den Zoo. Du kannst es kaum erwarten. Wie fühlst du dich?', right: 'aufgeregt', wrong: ['traurig', 'wütend'] },
  ]);
  reg('K-852', [
    ...KG()['K-852'].bank.entry.choose.items.map((x) => ({ q: x.s, right: x.right, wrong: x.wrong })),
    Y('Ana lernt gerade Deutsch. Du zeigst auf die Bilder, damit sie dich versteht. Ist das freundlich?', true),
    Y('Du lässt Sam nicht mitspielen, weil er im Rollstuhl fährt. Ist das freundlich?', false),
  ]);
  reg('K-807', [
    Y('Ein neues Kind kommt in die Gruppe. Du lächelst und sagst Hallo. Ist das freundlich?', true),
    Y('Das neue Kind sagt Hallo. Du gehst weg. Ist das freundlich?', false),
    Y('Du fragst das neue Kind: „Spielst du mit mir?“ Ist das freundlich?', true),
    Y('Du zeigst dem neuen Kind, wo die Bauklötze sind. Ist das freundlich?', true),
    Y('Du nimmst dem neuen Kind das Spielzeug weg. Ist das freundlich?', false),
  ]);
  const GA = (q, r) => ({ q, right: r, wrong: [r === 'gleich' ? 'anders' : 'gleich'] });
  reg('K-887', [
    GA('Zwei Freunde haben beide schwarze Haare. Ist ihre Haarfarbe gleich oder anders?', 'gleich'),
    GA('Ein Freund hat ein rotes T-Shirt, einer ein blaues. Ist das gleich oder anders?', 'anders'),
    GA('Zwei Freunde spielen beide gern Fußball. Ist das gleich oder anders?', 'gleich'),
    GA('Ein Freund spricht zu Hause Türkisch, einer Deutsch. Ist das gleich oder anders?', 'anders'),
    { q: 'Ana sagt „Hallo!“, Elif sagt „Merhaba!“. Was sagen beide?', right: 'Hallo', wrong: ['Tschüss', 'Danke'] },
    { q: 'Dein Freund isst zum Frühstück Reis, du isst Müsli. Ist das in Ordnung?', right: 'Ja, Familien essen verschiedene Sachen.', wrong: ['Nein, alle müssen Müsli essen.'] },
  ]);

  // dek-unser-kindergarten, lessons 2, 6, 7, 8
  const kb = (p, w) => p + '=' + w;
  reg('K-782', [
    { q: 'In welche Kiste räumst du das?', f: 'around the house/brush=Pinsel', right: 'in die Bastelkiste', wrong: ['in die Musikkiste', 'in die Küchenkiste'] },
    { q: 'In welche Kiste räumst du das?', f: 'music/flute=Flöte', right: 'in die Musikkiste', wrong: ['in die Küchenkiste', 'in die Bastelkiste'] },
    { q: 'In welche Kiste räumst du das?', f: 'around the house/spoon=Löffel', right: 'in die Küchenkiste', wrong: ['in die Bastelkiste', 'in die Musikkiste'] },
    { q: 'Wohin räumst du das?', f: 'accessories/scarf=Schal', right: 'an die Garderobe', wrong: ['in die Musikkiste', 'in die Bastelkiste'] },
    { q: 'In welche Kiste räumst du das?', f: 'classroom/glue=Kleber', right: 'in die Bastelkiste', wrong: ['in die Küchenkiste', 'in die Musikkiste'] },
    Y('Das Bild auf der Kiste zeigt, was hineingehört. Stimmt das?', true),
  ]);
  const TSV = (m, view) => ({ html: (px) => require('../../primitives/top-side-view.js').topSideView({ model: m, view, box: Math.max(px, 72) }).svg.replace(/width="[\d.]+" height="[\d.]+"/, `width="${px}" height="${px}"`), w: { bed: 'Bett', sofa: 'Sofa', bookshelf: 'Bücherregal', chair: 'Stuhl', roundTable: 'runder Tisch', lamp: 'Lampe' }[m] + (view === 'top' ? ' von oben' : '') });
  const ROOMQ = (m, a, b) => ({ q: `Wie sieht ${{ bed: 'das Bett', sofa: 'das Sofa', bookshelf: 'das Bücherregal', chair: 'der Stuhl', roundTable: 'der runde Tisch', lamp: 'die Lampe' }[m]} von oben aus?`, f: TSV(m, 'side'), pics: [TSV(m, 'top'), TSV(a, 'top'), TSV(b, 'top')] });
  // chair and lamp seen from above fall under the drawing floor at card size: the four large pieces only
  reg('K-563', [ROOMQ('bed', 'sofa', 'bookshelf'), ROOMQ('sofa', 'roundTable', 'bed'), ROOMQ('bookshelf', 'roundTable', 'sofa'), ROOMQ('roundTable', 'bed', 'bookshelf')]);
  const TOPW = { tasse: 'Tasse', ball: 'Ball', auto: 'Auto', tisch: 'Tisch', topf: 'Topf', bett: 'Bett' };
  const LA = () => require('./lit-de-c2-art.js');
  const TOPV = (k, of) => ({ html: (px) => LA().topView(k, px, of ? LA().TOP_COL[of] : undefined), w: TOPW[k] + ' von oben' });
  // the wrong top views are drawn in the colour of the right one (as on the page), so the colour tells nothing
  const TOPQ = (k, p, w, a, b) => ({ q: `Wie sieht ${w} von oben aus?`, f: p, pics: [TOPV(k), TOPV(a, k), TOPV(b, k)] });
  reg('K-783', [
    TOPQ('tasse', 'around the house/cup=Tasse', 'die Tasse', 'ball', 'auto'),
    TOPQ('ball', 'toys/ball=Ball', 'der Ball', 'tasse', 'topf'),
    TOPQ('topf', 'around the house/pot=Topf', 'der Topf', 'tasse', 'ball'),
    TOPQ('auto', 'vehicles/car=Auto', 'das Auto', 'ball', 'topf'),
    Y('Von oben sieht ein Ball rund aus. Stimmt das?', true),
  ]);
  const RAUM = (q, r, w) => ({ q, right: r, wrong: w });
  reg('K-981', [
    RAUM('Wo essen die Kinder in der Kita zu Mittag?', 'im Essraum', ['im Turnraum', 'im Büro']),
    RAUM('Wo turnen die Kinder?', 'im Turnraum', ['im Schlafraum', 'in der Bücherei']),
    RAUM('Wo schauen die Kinder Bücher an?', 'in der Bücherei', ['im Turnraum', 'im Essraum']),
    RAUM('Wo ruhen sich die Kinder nach dem Essen aus?', 'im Schlafraum', ['im Musikraum', 'im Turnraum']),
    RAUM('Wo machen die Kinder mit Trommeln und Glocken Musik?', 'im Musikraum', ['im Schlafraum', 'im Büro']),
    Y('Ein Plan zeigt die Kita so, wie ein Vogel sie von oben sieht. Stimmt das?', true),
  ]);

  // dek-meine-familie, lesson 6
  const PL = { kirche: { art: 'kirche', w: 'Kirche' }, moschee: { art: 'moske', w: 'Moschee' }, synagoge: { art: 'synagoge', w: 'Synagoge' } };
  reg('K-780', [
    { q: 'Wo beten Christen?', pics: [PL.kirche, PL.moschee, PL.synagoge] },
    { q: 'Wo beten Muslime?', pics: [PL.moschee, PL.synagoge, PL.kirche] },
    { q: 'Wo beten Juden?', pics: [PL.synagoge, PL.kirche, PL.moschee] },
    { q: 'Wo wird aus der Tora gelesen?', right: 'in der Synagoge', wrong: ['in der Kirche', 'in der Moschee'] },
    { q: 'Wo wird vom Minarett aus zum Gebet gerufen?', right: 'an der Moschee', wrong: ['an der Kirche', 'an der Synagoge'] },
    Y('In der Kirche, der Moschee und der Synagoge treffen sich Menschen und feiern Feste. Stimmt das?', true),
  ]);

  // dek-fair-teilen-wuenschen, lessons 3, 6, 7, 8, 9
  const JOB = (q, r, w) => ({ q, pics: ['occupations/' + r, ...w.map((x) => 'occupations/' + x)] });
  reg('K-979', [
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/mail_carrier=Postbote', right: 'Briefe bringen', wrong: ['Haare schneiden', 'Autos reparieren'] },
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/firefighter=Feuerwehrmann', right: 'Feuer löschen', wrong: ['Briefe bringen', 'Kleider nähen'] },
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/veterinarian=Tierärztin', right: 'kranken Tieren helfen', wrong: ['Feuer löschen', 'Haare schneiden'] },
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/mechanic=Mechaniker', right: 'Autos reparieren', wrong: ['Kleider nähen', 'Briefe bringen'] },
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/tailor=Schneiderin', right: 'Kleider nähen', wrong: ['Autos reparieren', 'Feuer löschen'] },
    { q: 'Was macht man in diesem Beruf?', f: 'occupations/barber=Friseur', right: 'Haare schneiden', wrong: ['kranken Tieren helfen', 'Briefe bringen'] },
  ]);
  reg('K-900', [
    { q: 'Zwanzig Kinder wollen im Garten spielen, aber es gibt nur einen Ball. Was ist das Problem?', right: 'nur ein Ball', wrong: ['ein Regentag im Garten', 'ein verlorener Schuh'] },
    { q: 'Das Wasser im Aquarium ist grün und trüb. Was ist das Problem?', right: 'ein schmutziges Aquarium', wrong: ['große Fische', 'kein Futter für die Fische'] },
    { q: 'Du willst ein Problem lösen. Was machst du zuerst?', right: 'das Problem benennen', wrong: ['eine Idee ausprobieren', 'prüfen, ob es geklappt hat'] },
    { q: 'Du hast eine Idee ausprobiert. Was machst du dann?', right: 'prüfen, ob es geklappt hat', wrong: ['das Problem benennen', 'mehr herausfinden'] },
    Y('Für ein Problem kann man viele Ideen sammeln. Stimmt das?', true),
  ]);
  reg('K-966', [
    { q: 'Ball spielen hat vier Stimmen, rutschen hat zwei Stimmen. Was spielt die Gruppe?', right: 'Ball spielen', wrong: ['rutschen'] },
    { q: 'Katze hat drei Stimmen, Kaninchen fünf Stimmen, Igel zwei Stimmen. Welches Tier malt die Gruppe?', right: 'Kaninchen', wrong: ['Katze', 'Igel'] },
    Y('In der Kinderkonferenz hat jedes Kind eine Stimme. Stimmt das?', true),
    Y('Wer bei der Abstimmung verliert, darf traurig sein. Stimmt das?', true),
    Y('In der Kinderkonferenz entscheidet das lauteste Kind allein für alle. Stimmt das?', false),
  ]);
  reg('K-786', [
    { q: 'Wer braucht Hilfe?', pics: [{ art: 'kind-hingefallen', w: 'das Kind, das hingefallen ist' }, { art: 'situation-freunde-spielen', w: 'Kinder, die zusammen spielen' }, 'activities/reading=ein Kind, das ein Buch liest'] },
    { q: 'Was braucht der Hund im Tierheim?', pics: [{ art: 'futtersack', w: 'Futter' }, 'christmas/candle=Kerze', 'accessories/sunglasses=Sonnenbrille'] },
    { q: 'Ein Spielzeug ist kaputt. Was hilft?', pics: ['classroom/glue=Kleber', 'fruits/pear=Birne', 'accessories/sock=Socke'] },
    Y('Ein kleines Kind kann seine Jacke nicht zumachen. Du hilfst ihm. Ist das eine Hilfe?', true),
    Y('Die Gruppe sammelt Futter für das Tierheim. So helft ihr den Tieren. Stimmt das?', true),
  ]);
  const RW = (s, r) => ({ q: 'Ist es ein Recht, das alle Kinder haben, oder ein Wunsch?', s, right: r, wrong: [r === 'ein Recht' ? 'ein Wunsch' : 'ein Recht'] });
  reg('K-751', [
    RW('gehört werden', 'ein Recht'), RW('ein Tablet haben', 'ein Wunsch'), RW('spielen dürfen', 'ein Recht'),
    RW('Süßigkeiten bekommen', 'ein Wunsch'), RW('Hilfe vom Arzt bekommen', 'ein Recht'), RW('genug zu essen bekommen', 'ein Recht'),
    Y('Ein Recht haben alle Kinder, egal wo sie wohnen. Stimmt das?', true),
  ]);

  // dek-wasser-und-boote, lesson 5
  reg('K-974', [
    { q: 'Boot A trug sechs Murmeln, Boot B trug neun. Welches Boot hat mehr getragen?', right: 'Boot B', wrong: ['Boot A'] },
    { q: 'Boot A trug acht Murmeln, Boot B trug fünf. Welches Boot hat mehr getragen?', right: 'Boot A', wrong: ['Boot B'] },
    Y('Wir legen die Murmeln einzeln ins Boot, bis es sinkt. Stimmt das?', true),
    Y('Murmeln nimmst du nicht in den Mund. Ist das richtig?', true),
    { q: 'Wann hörst du auf, Murmeln ins Boot zu legen?', right: 'wenn das Boot sinkt', wrong: ['nach der ersten Murmel'] },
  ]);

  // dek-sonne-steine-erde, lessons 3, 6, 7
  reg('K-829', [
    { q: 'Du fühlst kleine Huckel an einem Stein. Ist er glatt oder rau?', right: 'rau', wrong: ['glatt'] },
    { q: 'Ein Stein glänzt und fühlt sich ganz eben an. Ist er glatt oder rau?', right: 'glatt', wrong: ['rau'] },
    { q: 'Was kannst du dir an einem Stein genau anschauen?', right: 'seine Größe, Form und Farbe', wrong: ['wie er schmeckt', 'wie laut er singt'] },
    { q: 'Ein Stein ist dünn und eben wie ein Keks. Welche Form hat er?', right: 'flach', wrong: ['rund', 'spitz'] },
    { q: 'Womit kannst du einen Stein genauer anschauen?', right: 'mit einer Lupe', wrong: ['mit einem Löffel', 'mit einem Kissen'] },
  ]);
  const TON = (s, r) => ({ q: `Wohin kommt ${s}?`, right: r, wrong: ['in die Papiertonne', 'in die Biotonne', 'in die Gelbe Tonne', 'in den Glascontainer'].filter((x) => x !== r).slice(0, 2) });
  reg('K-367', [
    TON('eine alte Zeitung', 'in die Papiertonne'),
    TON('eine Bananenschale', 'in die Biotonne'),
    TON('ein leeres Marmeladenglas', 'in den Glascontainer'),
    TON('ein leerer Joghurtbecher aus Plastik', 'in die Gelbe Tonne'),
    TON('ein leerer Karton', 'in die Papiertonne'),
    TON('ein Apfelrest', 'in die Biotonne'),
  ]);
  const ER = (art, s, yn) => Y(`${s} Ist das gut für die Erde?`, yn, { art, w: s });
  reg('K-778', [
    ER('wasserhahn-zudrehen', 'Ein Kind dreht den Wasserhahn zu.', true),
    ER('solaranlage', 'Auf dem Dach macht die Sonne Strom.', true),
    ER('windrad', 'Das Windrad macht Strom aus Wind.', true),
    ER('muell-am-bach', 'Ein Kind wirft Müll in den Bach.', false),
    ER('oel-in-den-abfluss', 'Jemand kippt Öl in den Abfluss.', false),
    ER('strasse-mit-abgasen', 'Viele Autos machen dreckige Luft.', false),
  ]);

  // dek-bauen-und-erfinden, lessons 1, 2, 3, 4, 8
  reg('K-749', [
    { q: 'Welcher Turm fällt nicht so leicht um?', right: 'der Turm, der unten breit ist', wrong: ['der Turm, der unten ganz schmal ist'] },
    { q: 'Wohin legst du beim Bauen die schweren Klötze?', right: 'nach unten', wrong: ['ganz nach oben'] },
    { q: 'Was kann zwei Türme verbinden wie eine Brücke?', right: 'ein langer Klotz, der auf beiden Türmen liegt', wrong: ['ein kleiner Klotz auf einem Turm'] },
    Y('Scheren benutzt ihr nur am Tisch und mit einem Erwachsenen. Stimmt das?', true),
  ]);
  reg('K-781', [
    { q: 'Drei Kinder machen Picknick. Es gibt drei Becher. Bekommt jedes Kind einen Becher?', right: 'ja', wrong: ['nein'] },
    { q: 'Vier Kinder machen Picknick. Es gibt drei Becher. Bekommt jedes Kind einen Becher?', right: 'nein', wrong: ['ja'] },
    { q: 'Fünf Kinder, aber nur vier Teller. Wie viele Teller fehlen?', right: 'einer', wrong: ['zwei', 'keiner'] },
    { q: 'Welche Papierkette ist länger: eine mit fünf Ringen oder eine mit acht gleich großen Ringen?', right: 'die mit acht Ringen', wrong: ['die mit fünf Ringen'] },
    Y('Wir legen zu jedem Kind einen Becher. So sehen wir, ob die Becher reichen. Stimmt das?', true),
  ]);
  reg('K-748', [
    { q: 'Wofür ist das da?', f: 'classroom/scissors=Schere', right: 'zum Schneiden', wrong: ['zum Leuchten', 'zum Graben'] },
    { q: 'Wofür ist das da?', f: 'around the house/lamp=Lampe', right: 'zum Leuchten', wrong: ['zum Schneiden', 'zum Tragen'] },
    { q: 'Wofür ist das da?', f: 'toys/shovel=Schaufel', right: 'zum Graben', wrong: ['zum Leuchten', 'zum Schneiden'] },
    { q: 'Wofür ist das da?', f: 'accessories/backpack=Rucksack', right: 'zum Tragen von Sachen', wrong: ['zum Graben', 'zum Leuchten'] },
    { q: 'Wofür ist das da?', f: 'accessories/umbrella=Regenschirm', right: 'gegen den Regen', wrong: ['zum Schneiden', 'zum Graben'] },
    { q: 'Wofür ist das da?', f: 'around the house/faucet=Wasserhahn', right: 'es gibt Wasser', wrong: ['es leuchtet', 'es schneidet'] },
    { q: 'Was bewegt sich vorn auf dem Zifferblatt einer Uhr?', right: 'die Zeiger', wrong: ['die Zahlen', 'der Rand'] },
    { q: 'Was dreht sich an einem Spielzeugauto, wenn es fährt?', right: 'die Räder', wrong: ['die Fenster', 'das Dach'] },
  ]);
  reg('K-784', [
    { q: 'Worauf kannst du trommeln wie auf einer Trommel?', pics: ['around the house/pot=Topf', 'accessories/sock=Socke', 'around the house/cushion=Kissen'] },
    { q: 'Was kommt in die Dose, damit sie rasselt?', pics: ['At the Supermarket/rice=Reis', 'easter/feather=Feder', 'kitchen tools/sponge=Schwamm'] },
    { q: 'Was spannst du über eine Schachtel für eine Gitarre?', pics: [{ art: 'gummibaender', w: 'Gummibänder' }, 'around the house/spoon=Löffel', 'fruits/pear=Birne'] },
    { q: 'Was füllst du in die Flaschen, damit sie wie ein Xylophon klingen?', pics: ['At the Supermarket/water=Wasser', 'classroom/crayon=Wachsmalstift', 'fruits/lemon=Zitrone'] },
    Y('Ein dünnes Gummiband klingt höher als ein dickes. Stimmt das?', true),
  ]);
  const DA = (s, yn, f) => Y(`${s} Darfst du das allein?`, yn, f);
  reg('K-787', [
    DA('Du schaust dir ein Bilderbuch an.', true, 'classroom/book=Bilderbuch'),
    DA('Du willst ein Foto von dir verschicken.', false),
    DA('Du willst im Internet etwas kaufen.', false, 'classroom/computer=Computer'),
    DA('Du hörst ein Hörspiel.', true),
    DA('Du malst ein Bild mit Wachsmalstiften.', true),
    DA('Du hörst leise Musik mit Kopfhörern.', true),
  ]);
  // END G5b
};
