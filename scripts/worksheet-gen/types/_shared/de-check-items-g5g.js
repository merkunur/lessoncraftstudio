/**
 * de-check-items-g5g.js — the check cards of the German Klasse 1-3 units of Stage G5 (2026-12-17; engine and item
 * forms: de-checks-g5.js). Klasse 1: the teacher reads each question and its answers aloud; Klasse 2 and 3 read
 * themselves. Pages born in English: the facts their lesson teaches (the English check of the same page, said the
 * German way and fitted to German schools); German pages: their own bank.
 */
'use strict';

module.exports = function (api) {
  const { reg } = api;
  const F = (f) => (f.pic ? f.pic + '=' + f.de : Object.assign({ w: f.de }, f));
  const B1 = require('../../data/sach/su-de-1b.js');

  /* ================================================================ Klasse 1 Sachunterricht */
  // de1-su-gefuehle-und-hilfe
  reg('G1-835', [
    ['Ein Gefühl ist ganz groß. Was machst du zuerst?', 'Ich bleibe stehen und atme langsam.', 'Ich schreie laut.', 'Ich werfe etwas.'],
    ['Bald beginnt dein Geburtstag. Du bist ganz aufgeregt. Das ist …', 'guter Stress', 'schlimmer Stress', 'eine Krankheit'],
    ['Dein Haustier ist gestorben. Du bist traurig und kannst nicht schlafen. Das ist …', 'schlimmer Stress', 'guter Stress', 'ein Spiel'],
    ['Warum kannst du schlecht nachdenken, wenn du sehr wütend bist?', 'Das große Gefühl ist im Weg.', 'Dein Kopf schläft.', 'Du brauchst etwas zu essen.'],
    ['Was kann ein Zeichen für schlimmen Stress sein?', 'Bauchweh, das immer wiederkommt', 'ein breites Lächeln', 'eine Nacht mit gutem Schlaf'],
    ['Du bist jeden Tag traurig. Wem erzählst du es?', 'einem Erwachsenen, dem ich vertraue', 'niemandem', 'einem fremden Menschen'],
    ['Du bist wütend. Was kann dir helfen, ruhig zu werden?', 'langsam bis zehn zählen', 'die Tür zuknallen', 'ein Kind schubsen'],
  ]);
  reg('G1-836', [
    ['Was hilft einer Freundschaft?', 'sich abwechseln', 'den Ball die ganze Pause behalten', 'über ein Bild lachen'],
    ['Was schadet einer Freundschaft?', 'sagen: „Du darfst hier nicht sitzen.“', 'Stifte teilen', 'gut zuhören'],
    ['Zwei Freunde wollen denselben Stift. Was ist fair?', 'sich abwechseln', 'den Stift wegreißen', 'den Stift zerbrechen'],
    ['Zwei Freunde wollen verschiedene Spiele spielen. Was ist fair?', 'erst das eine, dann das andere spielen', 'beleidigt bleiben', 'den anderen wegschicken'],
    ['Ein Kind hat dich im Streit geschlagen. Was machst du?', 'Ich hole mir Hilfe bei einem Erwachsenen.', 'Ich schlage zurück.', 'Ich sage es niemandem.'],
    ['Wie kannst du einen neuen Freund finden?', 'Hallo sagen und fragen, ob wir zusammen spielen', 'ihm das Spielzeug wegnehmen', 'so tun, als ob er nicht da ist'],
  ]);
  reg('G1-838', [
    ['Zwei Freunde schneiden Grimassen, und beide lachen. Das ist …', 'Spaß', 'Mobbing', 'ein Streit'],
    ['Jeden Tag nimmt Tim Ana das Pausenbrot weg. Das ist …', 'Mobbing', 'Spaß', 'ein Spiel'],
    ['Mobbing passiert …', 'immer wieder und mit Absicht', 'einmal und aus Versehen', 'wenn beide lachen'],
    ['Wie kann sich ein Kind fühlen, das gemobbt wird?', 'traurig und ängstlich', 'stolz', 'lustig'],
    ['Wie kannst du helfen, Mobbing zu stoppen?', 'Ich sage es einem Erwachsenen, dem ich vertraue.', 'Ich mache mit.', 'Ich lache mit.'],
    ['Du merkst, dass dein Witz ein Kind verletzt hat. Was machst du?', 'Ich höre auf und entschuldige mich.', 'Ich sage den Witz noch einmal.', 'Ich sage „War nur Spaß“ und mache weiter.'],
  ]);
  reg('G1-840', [
    ['Welcher Ort ist sicher?', 'das Klassenzimmer mit der Lehrerin', 'ein Schwimmbecken ohne Erwachsenen', 'eine Straße mit vielen Autos'],
    ['Welcher Ort ist gefährlich?', 'ein Zimmer, in dem Tabletten herumliegen', 'die Bücherei mit der Bibliothekarin', 'der Spielplatz mit einem Erwachsenen'],
    ['Du findest ein Messer auf dem Schulhof. Was machst du?', 'Ich fasse es nicht an und sage es einer Lehrerin.', 'Ich hebe es auf.', 'Ich verstecke es.'],
    ['Du findest Streichhölzer. Was machst du zuerst?', 'Stopp! Ich fasse sie nicht an.', 'Ich zünde eins an.', 'Ich zeige sie einem Freund.'],
    ['Du bist von etwas Gefährlichem weggegangen. Was machst du dann?', 'Ich sage einem Erwachsenen Bescheid.', 'Ich behalte es als Geheimnis.', 'Ich gehe zurück und schaue nach.'],
    ['Auf dem Weg liegt eine Spritze. Was machst du?', 'Ich gehe weg und sage einem Erwachsenen Bescheid.', 'Ich hebe sie auf und werfe sie weg.', 'Ich spiele damit.'],
  ]);
  // de1-su-schule-und-umgebung
  reg('G1-852', [
    ['„Zwischen“ heißt …', 'in der Mitte von zwei Dingen', 'weit weg', 'oben drauf'],
    ['Die Tafel ist links neben dem Pult. Das Pult ist … neben der Tafel.', 'rechts', 'links', 'unter'],
    ['Ein Plan von unserem Klassenzimmer zeigt es von …', 'oben', 'unter dem Fußboden', 'draußen vor dem Fenster'],
    ['Die Tür ist „neben“ der Tafel. Die Tür ist …', 'direkt bei der Tafel', 'weit weg von der Tafel', 'auf der Tafel'],
    ['Welche Wörter sagen, wo etwas ist?', 'links, rechts, neben, zwischen', 'froh, traurig, müde', 'rot, blau, grün'],
    ['Der Teppich liegt rechts neben dem Waschbecken. Das Waschbecken ist … neben dem Teppich.', 'links', 'rechts', 'oben'],
  ]);
  reg('G1-379', [
    ['Was sagt dir die Legende einer Karte?', 'was jedes Kartenzeichen bedeutet', 'wie alt die Karte ist', 'wer die Karte gemalt hat'],
    ['In der Legende steht: Ein kleiner Baum bedeutet „Park“. Was zeigt der Baum auf der Karte?', 'einen Park', 'eine Schule', 'einen See'],
    ['Auf einer Karte zeigt Blau meistens …', 'Wasser', 'Straßen', 'Häuser'],
    ['Eine Karte zeigt einen Ort von …', 'oben', 'innen', 'unter der Erde'],
    ['Was ist ein Kartenzeichen?', 'ein kleines Bild für ein echtes Ding', 'ein echter Baum im Park', 'ein Mensch, der im Park spazieren geht'],
    ['Du suchst den Spielplatz auf der Karte. Wo schaust du zuerst nach?', 'in der Legende, um sein Zeichen zu finden', 'auf das Datum unten', 'auf die Rückseite vom Papier'],
    ['Eine Karte hat keine Legende. Was ist dann schwer?', 'zu wissen, was die Zeichen bedeuten', 'die Farben zu sehen', 'das Papier zu halten'],
  ]);
  reg('G1-660', [
    ['Wo arbeiten viele Menschen als Fischer?', 'an der Küste am Meer', 'in der Wüste', 'auf verschneiten Bergen'],
    ['Wo fällen Menschen Bäume für Holz?', 'im Wald', 'auf dem Meer', 'in der Wüste'],
    ['Wo bauen Bauern Weizen an?', 'auf flachen Feldern', 'an einer felsigen Küste', 'auf einem Gletscher'],
    ['Wo kann jemand als Skilehrerin arbeiten?', 'auf verschneiten Bergen', 'auf flachen Feldern', 'an der Küste'],
    ['Warum fischen Menschen an der Küste?', 'Im Meer gibt es viele Fische.', 'An der Küste wachsen hohe Bäume.', 'An der Küste liegt immer Schnee.'],
    ['Warum arbeiten in einem Ort am Strand viele Menschen in Hotels?', 'Gäste kommen, um Urlaub am Strand zu machen.', 'Am Strand gibt es viele Bauernhöfe.', 'Hotels wachsen auf Bäumen.'],
  ]);
  reg('G1-959', B1.ORTE.map((o, i) => { const x = B1.ORTE.filter((y) => y !== o); return [`„${o.tun}“ Welcher Ort ist das?`, o.f.de, x[(i * 3) % x.length].f.de, x[(i * 3 + 5) % x.length].f.de]; }));
  // de1-su-hoeren-und-schall
  reg('G1-867', [
    ['Du klopfst an Gläser mit Wasser, um Töne zu machen. Was schützt deine Augen?', 'eine Schutzbrille', 'ein Partyhut', 'Handschuhe'],
    ['Du spannst ein Gummiband. Was solltest du tragen?', 'eine Schutzbrille', 'einen Handschuh', 'eine Mütze'],
    ['Ein lautes Geräusch tut deinen Ohren weh. Was machst du?', 'Ich halte mir die Ohren zu und sage es der Lehrerin.', 'Ich mache es noch lauter.', 'Ich gehe mit dem Ohr näher hin.'],
    ['Wasser ist auf den Boden gelaufen. Was machst du?', 'Ich sage es der Lehrerin und wische es auf.', 'Ich renne hindurch.', 'Ich lasse es liegen.'],
    ['Wer trägt die Gläser?', 'die Lehrerin', 'die Kinder, im Rennen', 'die Kinder, mit einer Hand'],
    ['Was machst du, wenn der Versuch fertig ist?', 'Ich wasche mir die Hände.', 'Ich probiere das Wasser.', 'Ich werfe die Gläser weg.'],
  ]);
  reg('G1-626', [
    ['Was macht ein Gummiband, wenn es einen Ton macht?', 'Es zittert hin und her.', 'Es bleibt ganz still.', 'Es wird immer länger.'],
    ['Du klopfst auf eine Trommel mit Reis darauf. Was macht der Reis?', 'Er hüpft.', 'Er schmilzt.', 'Er bleibt liegen.'],
    ['Du summst und legst die Finger an deinen Hals. Was spürst du?', 'ein Kribbeln', 'gar nichts', 'kaltes Wasser'],
    ['Wie heißt das schnelle Zittern, das einen Ton macht?', 'Schwingung', 'Schatten', 'Spiegelbild'],
    ['Ein Lineal schnarrt an der Tischkante. Warum hörst du es?', 'Das Lineal schwingt hin und her.', 'Das Lineal ist aus Holz.', 'Das Lineal ist lang.'],
    ['Was hat an jeder Schall-Station den Ton gemacht?', 'etwas, das zittert', 'etwas, das kalt ist', 'etwas, das hell ist'],
    ['Wie kannst du eine klingende Glocke stoppen?', 'Ich halte sie fest, damit sie nicht mehr zittert.', 'Ich schlage fester mit dem Stab.', 'Ich leuchte sie mit einer Lampe an.'],
  ]);
  reg('G1-627', [
    ['Neben einer Trommel mit Reis wird auf einen Topf geschlagen. Warum hüpft der Reis?', 'Der Schall bringt die Trommel zum Zittern.', 'Jemand pustet auf den Reis.', 'Der Reis hat Hunger.'],
    ['Eine klingende Stimmgabel wird ins Wasser gehalten. Was macht das Wasser?', 'Es spritzt.', 'Es friert.', 'Es wird grün.'],
    ['Du legst die Hand auf einen Lautsprecher, aus dem Musik kommt. Was spürst du?', 'Der Lautsprecher zittert.', 'Der Lautsprecher ist nass.', 'Nichts bewegt sich.'],
    ['Was kann Schall mit Dingen in der Nähe machen?', 'sie zum Zittern bringen', 'sie wachsen lassen', 'sie leuchten lassen'],
    ['Die Musik wird lauter. Was macht der Reis auf der Trommel?', 'Er hüpft mehr.', 'Er hüpft weniger.', 'Er bleibt ganz still liegen.'],
    ['Wie kannst du zeigen, dass Schall Dinge bewegt?', 'Reis auf eine Trommel legen und laut rufen', 'Reis in eine geschlossene Schublade legen', 'Reis in die Sonne stellen'],
  ]);
  reg('G1-628', [
    ['Wie muss die Schnur beim Bechertelefon sein, damit man ein Flüstern hört?', 'straff gespannt', 'locker', 'durchgeschnitten'],
    ['Die Schnur berührt einen Stuhl. Was passiert mit dem Ton?', 'Er wird leiser oder ist weg.', 'Er wird lauter.', 'Er bleibt genauso.'],
    ['Was trägt den Ton von einem Becher zum anderen?', 'die schwingende Schnur', 'das Licht im Raum', 'der Tisch'],
    ['Die Schnur hängt locker durch. Was hört dein Freund?', 'kaum etwas, die Schnur muss straff sein', 'alles ganz laut', 'zwei Flüstern auf einmal'],
    ['Warum probieren wir die Schnur straff, locker und am Stuhl?', 'um herauszufinden, wann es am besten klappt', 'um die Becher kaputt zu machen', 'damit die Schnur länger wird'],
    ['Was machst du mit dem Becher, um deinen Freund zu hören?', 'Ich halte ihn an mein Ohr.', 'Ich halte ihn vor meine Augen.', 'Ich stelle ihn auf meinen Fuß.'],
  ]);
  // de1-su-licht-und-spiegel
  reg('G1-629', [
    ['Der Guckkasten ist ganz zu. Kannst du das Spielzeug darin sehen?', 'Nein, es ist zu dunkel.', 'Ja, ganz leicht.', 'Nur, wenn ich laut rufe.'],
    ['Wann kannst du das Spielzeug im Kasten sehen?', 'wenn die Klappe im Deckel offen ist', 'wenn der Kasten fest zu ist', 'wenn ich die Augen zumache'],
    ['Was brauchen wir, um Dinge zu sehen?', 'Licht', 'Geräusche', 'Wind'],
    ['Warum kannst du im Schrank bei geschlossener Tür nichts sehen?', 'Es ist zu dunkel.', 'Der Schrank ist zu klein.', 'Meine Augen sind müde.'],
    ['Woher kommt das Licht am Tag?', 'von der Sonne', 'vom Mond', 'von den Wolken'],
    ['Was gibt selbst Licht?', 'eine eingeschaltete Taschenlampe', 'ein glänzender Spiegel', 'ein silberner Löffel'],
    ['Warum öffnen wir am Morgen die Vorhänge?', 'damit Licht hereinkommt und wir sehen', 'damit es kälter wird', 'damit wir die Vögel hören'],
  ]);
  reg('G1-631', [
    ['Was macht ein Spiegel mit einem Lichtstrahl?', 'Er lenkt ihn in eine neue Richtung.', 'Er lässt ihn für immer verschwinden.', 'Er macht ein lautes Geräusch daraus.'],
    ['Wie bringst du den Strahl der Taschenlampe auf den Stern an der Wand?', 'mit einem Spiegel umlenken', 'die Lampe mit Pappe abdecken', 'die Lampe ausschalten'],
    ['Du kippst den Spiegel. Was macht der Lichtfleck an der Wand?', 'Er wandert.', 'Er geht aus.', 'Er wird laut.'],
    ['Licht trifft auf einen Spiegel. Was macht das Licht?', 'Es wird zurückgeworfen.', 'Es versinkt.', 'Es schmilzt.'],
    ['Warum benutzen wir einen Spiegel, der nicht zerbricht?', 'damit sich niemand schneidet', 'damit er schwerer ist', 'damit er dunkler ist'],
    ['Das Licht der Taschenlampe trifft den Spiegel. Wohin geht es dann?', 'vom Spiegel weg in eine neue Richtung', 'in den Spiegel hinein und bleibt dort', 'nur zurück in die Lampe'],
  ]);
  reg('G1-634', [
    ['Wann ist der Schatten eines Stabs am kürzesten?', 'mittags', 'früh am Morgen', 'am späten Nachmittag'],
    ['Warum wandert der Schatten im Laufe des Tages?', 'Die Sonne wandert scheinbar über den Himmel.', 'Der Stab bewegt sich von selbst.', 'Der Wind weht den Schatten weg.'],
    ['Wo geht die Sonne am Morgen auf?', 'im Osten', 'im Westen', 'genau über uns'],
    ['Wo geht die Sonne am Abend unter?', 'im Westen', 'im Osten', 'genau über uns'],
    ['Wann sind die Schatten lang?', 'am Morgen und am späten Nachmittag', 'nur mittags, wenn die Sonne hoch steht', 'nur in der Nacht, wenn es dunkel ist'],
    ['Warum zeichnen wir den Schatten dreimal am Tag nach?', 'um zu sehen, wie er sich verändert', 'damit der Stab wächst', 'damit es regnet'],
  ]);
  reg('G1-633', [
    ['Wie kannst du eine Nachricht durch einen dunklen Raum schicken, ohne zu sprechen?', 'mit Blinkzeichen der Taschenlampe', 'mit einem Flüstern', 'mit einem Zettel in meiner Tasche'],
    ['Dein Partner konnte dein Lichtzeichen nicht lesen. Was machst du?', 'Ich ändere die Zeichen und probiere sie noch einmal.', 'Ich gebe auf.', 'Ich rufe die Nachricht laut.'],
    ['Zweimal kurz blinken heißt „ja“. Was muss dein Partner wissen?', 'was jedes Zeichen bedeutet', 'welche Farbe mein T-Shirt hat', 'was ich gern esse'],
    ['Warum probieren wir das Zeichen oft aus?', 'damit es jedes Mal klappt', 'damit die Batterie leer wird', 'damit der Raum dunkel wird'],
    ['Was sendet Zeichen mit Licht?', 'ein Leuchtturm', 'eine Trommel', 'eine Trillerpfeife'],
    ['Warum sieht man Lichtzeichen im Dunkeln besonders gut?', 'Das Licht hebt sich vom Dunkeln ab.', 'Im Dunkeln ist es lauter.', 'Im Dunkeln wird die Lampe größer.'],
  ]);
  // de1-su-winterzeit
  reg('G1-956', [
    ...B1.BRAEUCHE.map((b, i) => { const x = B1.FESTE.filter((f) => f !== b.fest); return [`Zu welchem Fest gehört das: ${b.de}?`, b.fest, x[0], x[1]]; }),
    ['An welchem Tag ist Nikolaus?', 'am 6. Dezember', 'am 24. Dezember', 'am 31. Dezember'],
    ['An welchem Tag ist Heiligabend?', 'am 24. Dezember', 'am 6. Dezember', 'am 1. Dezember'],
    ['Was kommt zuerst?', 'der 1. Advent', 'der Nikolaustag', 'Heiligabend'],
  ]);
  reg('G1-957', [
    ...B1.FUTTERVOGEL.map((v, i) => { const x = B1.FUTTERVOGEL.filter((y) => y !== v); return { q: `„${v.merkmal}“ Welcher Vogel bin ich?`, pics: [F(v.f), F(x[i % 3].f), F(x[(i + 1) % 3].f)] }; }),
    ...B1.FUTTER.filter((f) => f.gut).map((g, i) => { const bad = B1.FUTTER.filter((f) => !f.gut); return { q: 'Was darfst du den Vögeln im Winter ins Futterhaus legen?', pics: [F(g.f), F(bad[i * 2].f), F(bad[i * 2 + 1].f)] }; }),
    ['Warum bekommen Vögel kein Brot?', 'Brot quillt im Magen auf und macht sie krank.', 'Brot ist zu teuer.', 'Vögel mögen keine Krümel.'],
    ['Warum füttern wir Vögel im Winter?', 'Bei Schnee und Frost finden sie wenig Futter.', 'Im Winter sind alle Vögel weggeflogen.', 'Vögel fressen nur im Winter.'],
  ]);
  reg('G1-362', [
    ['Der Wetterbericht sagt für Freitag Regen. Was nimmst du am Freitag mit?', 'eine Regenjacke', 'eine Sonnenbrille', 'einen Schlitten'],
    ['Welcher Tag ist am besten für die Pause draußen?', 'der sonnige Mittwoch', 'der verregnete Montag', 'der stürmische Dienstag'],
    ['Ein Wetterbericht sagt dir …', 'wie das Wetter wird', 'wie das Wetter letztes Jahr war', 'was es zum Mittagessen gibt'],
    ['Das Zeichen zeigt eine Sonne hinter einer Wolke. Welches Wetterwort passt?', 'heiter bis wolkig', 'Schnee und Frost', 'Gewitter'],
    ['Das Zeichen zeigt eine Wolke mit einem Blitz. Welches Wetterwort passt?', 'Gewitter', 'sonnig', 'windig'],
    ['Das Zeichen zeigt eine Wolke mit Tropfen. Welches Wetterwort passt?', 'Regen', 'sonnig', 'Schnee'],
    ['Das Zeichen zeigt Schneeflocken. Was ziehst du draußen an?', 'Stiefel und Handschuhe', 'kurze Hose und Sandalen', 'einen Badeanzug'],
  ]);
  // de1-su-sonne-mond-sterne
  reg('G1-636', [
    ['Sind die Sterne auch am Tag am Himmel?', 'Ja, aber die helle Sonne überstrahlt sie.', 'Nein, sie gehen jeden Morgen weg.', 'Nein, am Tag schlafen sie.'],
    ['Wann können wir die Sterne sehen?', 'in der Nacht', 'mittags', 'am Morgen'],
    ['Warum sehen wir am Tag keine Sterne?', 'Die Sonne ist zu hell.', 'Die Sterne schlafen.', 'Die Sterne fallen herunter.'],
    ['Welcher Stern ist am Tag zu sehen?', 'die Sonne', 'der Mond', 'eine Wolke'],
    ['Was kannst du am Nachthimmel sehen?', 'den Mond und die Sterne', 'die Sonne und Regenbögen', 'nur Wolken'],
    ['Was ist am Taghimmel am hellsten?', 'die Sonne', 'der Mond', 'ein ferner Stern'],
  ]);
  reg('G1-635', [
    ['Was malen wir in unser Mond-Tagebuch?', 'die Form des Mondes', 'wie weit der Mond weg ist', 'wie heiß die Sonne ist'],
    ['Wiederholen sich die Formen des Mondes?', 'Ja, immer in der gleichen Reihenfolge.', 'Nein, sie kommen zufällig.', 'Nein, der Mond hat nur eine Form.'],
    ['Wie lange braucht der Mond ungefähr für alle seine Formen?', 'ungefähr einen Monat', 'ungefähr einen Tag', 'ungefähr ein Jahr'],
    ['Warum schauen wir alle paar Tage nach dem Mond?', 'um zu sehen, wie sich seine Form verändert', 'damit er voll wird', 'um alle Sterne neben ihm zu zählen'],
    ['Verändert der Mond wirklich seine Form?', 'Nein, wir sehen nur verschieden viel von seiner hellen Seite.', 'Ja, er zerbricht in Stücke.', 'Ja, er wird jede Nacht kleiner gebaut.'],
    ['Letzte Woche war Vollmond. Kann man sagen, wann wieder Vollmond ist?', 'Ja, die Formen wiederholen sich.', 'Nein, das weiß niemand.', 'Nein, es gibt nur einmal Vollmond.'],
  ]);
  reg('G1-637', [
    ['In welchem Monat sind die Tage am kürzesten?', 'im Dezember', 'im Juni', 'im September'],
    ['Was passiert nach dem Dezember mit den Tagen?', 'Sie werden länger.', 'Sie werden kürzer.', 'Sie bleiben gleich.'],
    ['Was zeigt unser Streifen für jeden Monat?', 'wie viele Stunden es hell ist', 'wie viele Stunden Schule ist', 'wie viele Stunden es regnet'],
    ['Von September bis Dezember werden die Tage …', 'kürzer', 'länger', 'heißer'],
    ['In welcher Jahreszeit sind die Tage am längsten?', 'im Sommer', 'im Winter', 'im Herbst'],
    ['Der Streifen für März ist länger als der für Dezember. Was heißt das?', 'Im März ist es länger hell.', 'Im Dezember ist es länger hell.', 'Beide sind gleich lang hell.'],
  ]);
  reg('G1-378', [
    ['Wer gibt uns Licht und Wärme?', 'die Sonne', 'der Mond', 'die Erde'],
    ['Auf welchem Himmelskörper leben wir?', 'auf der Erde', 'auf der Sonne', 'auf dem Mond'],
    ['Wer kreist um die Erde?', 'der Mond', 'die Sonne', 'ein Stern'],
    ['Der Mond leuchtet, weil …', 'das Sonnenlicht auf ihn fällt', 'er brennt', 'er sein eigenes Licht macht'],
    ['Wer ist ein Stern?', 'die Sonne', 'der Mond', 'die Erde'],
    ['Bei welcher Mondform siehst du eine ganze runde Scheibe?', 'bei Vollmond', 'bei Neumond', 'bei Halbmond'],
    ['Nach Vollmond: Was passiert mit dem hellen Teil des Mondes?', 'Er wird jede Nacht kleiner.', 'Er wird jede Nacht größer.', 'Er bleibt für immer voll.'],
  ]);
  // de1-su-stoffe-untersuchen
  reg('G1-898', [
    ['Was ist rund?', 'eine Murmel', 'ein Buch', 'ein Holzklotz'],
    ['Was fühlt sich rau an?', 'ein Tannenzapfen', 'eine Glasmurmel', 'ein Kissen'],
    ['Was fühlt sich weich an?', 'eine Feder', 'ein Stein', 'ein Plastikknopf'],
    ['Was ist kleiner als ein Buntstift?', 'ein Knopf', 'ein Teddy', 'ein Buch'],
    ['Welche Seite der Balkenwaage geht nach unten?', 'die schwerere Seite', 'die leichtere Seite', 'immer die linke Seite'],
    ['Ein Ball, eine Murmel und eine Orange liegen in einer Gruppe. Wonach wurde sortiert?', 'nach der Form', 'nach der Oberfläche', 'nach dem Gewicht'],
  ]);
  reg('G1-874', [
    ['Welcher Boden hat große Körner und fühlt sich kratzig an?', 'Sand', 'Lehm', 'Gartenerde'],
    ['Welcher Boden ist klebrig, wenn er nass ist?', 'Lehm', 'Sand', 'Gartenerde'],
    ['Welcher Boden ist dunkel und hat Stückchen von Blättern und Wurzeln?', 'Gartenerde', 'Sand', 'Lehm'],
    ['Durch welchen Boden läuft Wasser am schnellsten?', 'durch Sand', 'durch Lehm', 'durch Gartenerde'],
    ['Womit siehst du winzige Bodenteilchen genau?', 'mit einer Lupe', 'mit einem Hammer', 'mit einem Lineal'],
    ['Worin können sich Böden unterscheiden?', 'in Farbe und Körnung', 'nur im Geruch', 'in gar nichts'],
  ]);
  reg('G1-875', [
    ['Womit bauen Menschen Häuser?', 'mit Steinen und Ziegeln', 'mit Eis', 'mit Papiertüchern'],
    ['Worin wachsen Pflanzen für unser Essen?', 'im Boden', 'im Glas', 'im Metall'],
    ['Was trinken Menschen?', 'Wasser', 'Sand', 'Lehm'],
    ['Wie kannst du Wasser sparen?', 'beim Zähneputzen den Hahn zudrehen', 'den Gartenschlauch laufen lassen', 'sehr lange baden'],
    ['Warum sparen wir Wasser?', 'damit auch später genug da ist', 'damit es aufgebraucht wird', 'weil Wasser schlecht ist'],
    ['Woraus legen Menschen einen Weg aus Trittsteinen?', 'aus Steinen', 'aus Seife', 'aus Federn'],
  ]);
  reg('G1-899', [
    ['Welches Gewässer ist am größten?', 'das Meer', 'ein großer See', 'eine Pfütze'],
    ['Wo ist das Wasser salzig?', 'im Meer', 'in einem Bergsee', 'in einem Teich'],
    ['Welches Gewässer ist lang und fließt?', 'ein Bach', 'eine Pfütze', 'ein Teich'],
    ['Welches Gewässer ist am kleinsten?', 'eine Pfütze', 'ein See', 'das Meer'],
    ['Welche Farbe hat eine matschige Pfütze?', 'braun', 'blau', 'grün'],
    ['Was für Wasser ist in einem See?', 'Süßwasser', 'Salzwasser', 'Meerwasser'],
  ]);
  // de1-su-tiere-pflanzen-wachsen
  reg('G1-203', [
    ['Was kommt im Leben eines Huhns zuerst?', 'ein Ei', 'ein Küken', 'eine Henne'],
    ['Was schlüpft aus einem Hühnerei?', 'ein Küken', 'eine Raupe', 'eine Kaulquappe'],
    ['Was wird aus einem Küken?', 'eine Henne oder ein Hahn', 'eine Ente', 'eine Gans'],
    ['Was schlüpft aus einem Schmetterlingsei?', 'eine Raupe', 'ein Schmetterling', 'eine Kaulquappe'],
    ['Was wird aus einer Kaulquappe?', 'ein Frosch', 'ein Fisch', 'ein Schmetterling'],
    ['Was kommt beim Schmetterling direkt nach der Raupe?', 'die Puppe', 'das Ei', 'die Kaulquappe'],
    ['Welches Jungtier sieht seinen Eltern am wenigsten ähnlich?', 'eine Kaulquappe', 'ein Hundewelpe', 'ein Kätzchen'],
  ]);
  reg('G1-900', [
    ['Wie beginnt das Leben eines Huhns?', 'als Ei', 'als Fohlen', 'als lebend geborenes Junges'],
    ['Wie heißt ein Pferdekind?', 'Fohlen', 'Küken', 'Kalb'],
    ['Welches Jungtier trinkt Milch bei seiner Mutter?', 'ein Fohlen', 'ein Küken', 'ein junger Fisch'],
    ['Was schlüpft aus einem Hühnerei?', 'ein Küken', 'ein Fohlen', 'ein Entenküken'],
    ['Welches Tier wird lebend geboren?', 'ein Pferd', 'ein Huhn', 'ein Fisch'],
    ['Wie kommen die meisten jungen Fische auf die Welt?', 'Sie schlüpfen aus Eiern.', 'Sie werden lebend geboren und trinken Milch.', 'Sie wachsen aus Samen.'],
  ]);
  reg('G1-638', [
    ['Was machen viele Vogeleltern für ihre Jungen?', 'Sie füttern sie.', 'Sie verlassen sie sofort.', 'Sie bringen ihnen das Schwimmen im Meer bei.'],
    ['Wie trägt eine Kängurumutter ihr Junges?', 'in ihrem Beutel', 'auf ihrem Schwanz', 'den ganzen Tag im Maul'],
    ['Welches Tier kümmert sich nicht um seine Jungen?', 'die Meeresschildkröte', 'die Katzenmutter', 'die Amsel'],
    ['Ein junger Vogel hat Hunger. Was macht er?', 'Er ruft nach seinen Eltern.', 'Er schläft eine Woche lang.', 'Er baut ein Nest.'],
    ['Wie bleiben Entenküken bei ihrer Mutter?', 'Sie laufen ihr hinterher.', 'Sie fliegen von ihr weg.', 'Sie verstecken sich im Sand.'],
    ['Was trinken junge Säugetiere bei ihrer Mutter?', 'Milch', 'Saft', 'Meerwasser'],
  ]);
  reg('G1-640', [
    ['Was hat ein Hundewelpe wie seine Eltern?', 'Fell und vier Beine', 'die gleiche Größe', 'Federn'],
    ['Was ist bei einem Kätzchen anders als bei der Katzenmutter?', 'Es ist kleiner.', 'Es hat kein Fell.', 'Es hat Flügel.'],
    ['Ein schwarzer Hund bekommt Welpen. Sehen alle Welpen genau gleich aus?', 'Nein, sie können etwas verschieden aussehen.', 'Ja, sie sind alle genau gleich.', 'Ja, alle sind schwarz und gleich groß.'],
    ['Was hat ein Entenküken wie seine Eltern?', 'Schwimmhäute an den Füßen', 'weiches Fell', 'trockene Schuppen'],
    ['Ein junger Schwan ist grau und flauschig, seine Eltern sind weiß. Was zeigt das?', 'Junge Tiere können anders aussehen als ihre Eltern.', 'Das Junge ist gar kein Schwan.', 'Schwäne werden nie weiß.'],
    ['Was hat ein Fohlen wie seine Mutter?', 'lange Beine und eine Mähne', 'einen harten Panzer', 'einen Schnabel'],
  ]);

  /* ================================================================ Klasse 2 Sachunterricht */
  // de2-su-zusammen-in-klasse-und-gemeinde
  reg('G2-614', [
    ['Deine Partnerin will eine andere Regel als du. Was machst du?', 'Ich höre mir ihren Grund an und wir vergleichen.', 'Ich sage, dass sie falsch liegt, und höre auf.', 'Ich rede nicht mehr mit ihr.'],
    ['Was ist eine Klassenvereinbarung?', 'Regeln, die alle zusammen machen und unterschreiben', 'Regeln, die ein Kind allein macht', 'eine Liste mit Hausaufgaben'],
    ['Warum unterschreiben alle die Klassenvereinbarung?', 'um zu zeigen, dass sie sich daran halten', 'um Schönschrift zu üben', 'um die Wand zu schmücken'],
    ['Was ist eine Meinung?', 'was ein Mensch über etwas denkt', 'eine Karte mit Legende', 'ein Klassendienst für eine Woche'],
    ['Wie zeigst du, dass du die Meinung eines Mitschülers verstanden hast?', 'Ich sage sie mit meinen eigenen Worten nach.', 'Ich verdrehe die Augen.', 'Ich rede schnell über etwas anderes.'],
    ['Warum schreiben wir die Klassenvereinbarung auf?', 'damit alle sie lesen und sich daran erinnern', 'damit wir sie später wegwerfen', 'damit sie geheim bleibt'],
    ['Wer macht bei der Klassenvereinbarung mit?', 'alle Kinder und die Lehrerin', 'nur die Schulleiterin', 'nur ein Kind'],
  ]);
  reg('G2-826', [
    ['Bei einer fairen Abstimmung in der Klasse hat jedes Kind …', 'eine Stimme', 'drei Stimmen', 'keine Stimme'],
    ['Welcher Vorschlag gewinnt eine Abstimmung?', 'der mit den meisten Stimmen', 'der mit den wenigsten Stimmen', 'der Liebling der Lehrerin'],
    ['Wie zeichnest du fünf Striche in einer Strichliste?', 'vier Striche und einen quer darüber', 'fünf Punkte', 'einen großen Kreis'],
    ['Dein Vorschlag gewinnt nicht. Was machst du?', 'Ich akzeptiere das Ergebnis.', 'Ich spiele nicht mehr mit.', 'Ich will immer wieder neu abstimmen.'],
    ['Warum stimmen Gruppen ab?', 'damit alle mitbestimmen können', 'damit einer allein bestimmt', 'damit niemand bestimmt'],
    ['Wie viele Stimmen zeigt die Strichliste: ein Fünferbündel und noch zwei Striche?', '7', '6', '5'],
    ['Wie viele Stimmen zeigt die Strichliste: zwei Fünferbündel und noch ein Strich?', '11', '10', '12'],
    ['Wie stimmt eine Klasse geheim ab?', 'Jedes Kind schreibt seine Wahl auf einen Zettel.', 'Alle rufen laut durcheinander.', 'Die Lehrerin entscheidet allein.'],
    ['Zwei Vorschläge haben gleich viele Stimmen. Was ist fair?', 'noch einmal abstimmen', 'der lauteste Vorschlag gewinnt', 'das größte Kind entscheidet'],
    ['Worüber kann eine Klasse abstimmen?', 'über ein Spiel für die Pause', 'über die Noten im Diktat', 'über das Wetter am Wochenende'],
    ['8 Kinder sind für Fußball, 12 Kinder sind für Fangen. Was spielt die Klasse?', 'Fangen', 'Fußball', 'beides zugleich'],
  ]);
  reg('G2-615', [
    ['Welches Problem verhindert die Regel „Hunde an die Leine“?', 'Hunde laufen frei herum und erschrecken Menschen.', 'Autos fahren zu schnell.', 'Müll liegt im Park.'],
    ['Welches Problem verhindert die Regel „Keinen Müll wegwerfen“?', 'Müll auf dem Boden', 'frei laufende Hunde', 'Fahrradunfälle'],
    ['Warum müssen Autos an einer roten Ampel halten?', 'damit Menschen und Autos nicht zusammenstoßen', 'um Benzin zu sparen', 'um das schöne Licht anzuschauen'],
    ['Was ist ein Gesetz?', 'eine Regel, an die sich alle im Land halten müssen', 'eine Regel nur für eine Familie', 'ein Spiel in der Pause'],
    ['Warum braucht ein Ort Regeln und Gesetze?', 'damit alle sicher sind und es gerecht zugeht', 'damit die Menschen unglücklich sind', 'damit niemand mehr Spaß hat'],
    ['Warum gibt es vor der Schule eine Regel, langsam zu fahren?', 'damit die Kinder auf dem Schulweg sicher sind', 'damit die Autos sauberer werden', 'damit mehr Autos verkauft werden'],
    ['Was kann passieren, wenn jemand ein Gesetz bricht?', 'Er muss vielleicht eine Strafe bezahlen.', 'Er bekommt einen Preis.', 'Es passiert nie etwas.'],
  ]);
  reg('G2-617', [
    ['Was bietet die Gemeinde für alle an?', 'eine Stadtbücherei', 'einen Spielzeugladen', 'eine Pizzeria'],
    ['Was ist ein Geschäft und kein Angebot der Gemeinde?', 'ein Spielzeugladen', 'die Feuerwehr', 'ein öffentlicher Park'],
    ['Wem hilft die Feuerwehr?', 'allen Menschen im Ort', 'nur den Feuerwehrleuten', 'nur einer Familie'],
    ['Wer bessert Löcher in der Straße aus?', 'die Straßenarbeiter der Gemeinde', 'eine Bäckerei', 'ein Spielzeugladen'],
    ['Was bietet die Gemeinde an, damit Kinder lernen können?', 'die Grundschule', 'einen Süßwarenladen', 'ein Kino'],
    ['Wer bezahlt das meiste, was die Gemeinde für uns tut?', 'die Menschen, mit ihren Steuern', 'niemand, es kostet nichts', 'eine einzige reiche Familie'],
    ['Wer sorgt dafür, dass zu Hause Wasser aus dem Hahn kommt?', 'die Wasserwerke', 'ein Schuhgeschäft', 'ein Spielzeugladen'],
  ]);
  // de2-su-gefuehle-und-schutz
  reg('G2-808', [
    ['„Niemand will mit mir spielen.“ Bei diesem Gedanken fühlst du dich vielleicht …', 'einsam', 'stolz', 'aufgeregt'],
    ['„Ich habe es geschafft!“ Bei diesem Gedanken fühlst du dich vielleicht …', 'stolz', 'einsam', 'ängstlich'],
    ['Wie kannst du Wut auf gute Art zeigen?', '„Ich bin wütend. Ich brauche eine Minute.“', 'Ich schreie meinen Bruder an.', 'Ich mache ein Spielzeug kaputt.'],
    ['Eine Ich-Botschaft beginnt mit …', '„Ich fühle mich …“', '„Du immer …“', '„Geh weg …“'],
    ['Du möchtest auch einmal dran sein. Was sagst du?', '„Darf ich als Nächstes?“', '„Gib her, sofort!“', 'nichts, und ich schmolle'],
    ['Was du denkst, verändert …', 'wie du dich fühlst', 'das Wetter', 'deine Schuhgröße'],
  ]);
  reg('G2-809', [
    ['Sie gähnt und reibt sich die Augen. Sie ist …', 'müde', 'wütend', 'aufgeregt'],
    ['Er verschränkt die Arme und stampft auf. Er ist …', 'wütend', 'fröhlich', 'schläfrig'],
    ['Sie macht große Augen und versteckt sich. Sie hat …', 'Angst', 'Langeweile', 'Stolz'],
    ['Er kratzt sich am Kopf: „Hä?“ Er ist …', 'verwirrt', 'wütend', 'müde'],
    ['Was verrät dir mehr über ein Gefühl?', 'eine zitternde Stimme und ein ängstliches Gesicht', 'die Farbe des T-Shirts', 'die Schuhe'],
    ['Eine Freundin schaut nach unten und weint. Was sagst du?', '„Geht es dir gut?“', '„Haha, lustig!“', '„Pass auf.“'],
  ]);
  reg('G2-810', [
    ['Was macht eine gute Freundin aus?', 'Sie hält ihre Versprechen.', 'Sie lügt über dich.', 'Sie muss immer gewinnen.'],
    ['Wer ist KEIN guter Freund?', 'einer, der dich vor anderen auslacht', 'einer, der zuhört, wenn du traurig bist', 'einer, der sich mit dir abwechselt'],
    ['Um eine Freundschaft wieder zu heilen, musst du zuerst …', 'dich beruhigen', 'schreien', 'für immer weggehen'],
    ['Du hast aus Versehen den Stift deines Freundes zerbrochen. Was machst du?', 'Ich entschuldige mich und biete ihm einen von meinen an.', 'Ich verstecke ihn.', 'Ich sage, ein anderer war es.'],
    ['Ihr wollt beide das Spiel aussuchen. Was macht ihr?', 'Wir wechseln uns beim Aussuchen ab.', 'Ich suche immer selbst aus.', 'Wir hören auf zu spielen.'],
    ['Ihr habt miteinander geredet und euch zugehört. Was kommt dann?', 'Wir einigen uns zusammen auf einen Plan.', 'Wir bleiben beleidigt.', 'Wir erzählen es allen.'],
  ]);
  reg('G2-817', [
    ['Du sagst einem Erwachsenen Bescheid, damit niemand verletzt wird. Das ist …', 'Hilfe holen', 'Petzen', 'Ärgern'],
    ['Du erzählst etwas Kleines, nur damit ein anderer Ärger bekommt. Das ist …', 'Petzen', 'Hilfe holen', 'Helfen'],
    ['Ein großes Kind schubst jeden Tag einen Erstklässler. Wenn du es erzählst, ist das …', 'Hilfe holen', 'Petzen', 'Ärgern'],
    ['Ben hat über den Rand gemalt. Wenn du es erzählst, ist das …', 'Petzen', 'Hilfe holen', 'Helfen'],
    ['Wie kann sich ein Kind fühlen, das gemobbt wird?', 'ängstlich und allein', 'stolz', 'aufgeregt'],
    ['Was kann einem Kind passieren, das andere mobbt?', 'Es verliert Freunde und bekommt Ärger.', 'Es gewinnt einen Preis.', 'Es bekommt mehr Freunde.'],
  ]);
  // de2-su-land-und-wasser
  reg('G2-590', [
    ['Beim Globus-Wurf: Wo lag der Daumen am häufigsten?', 'auf Wasser', 'auf Land', 'immer auf derselben Stelle'],
    ['Was zeigt der Globus-Wurf?', 'Der größte Teil der Erde ist mit Wasser bedeckt.', 'Der größte Teil der Erde ist Land.', 'Auf der Erde gibt es kein Wasser.'],
    ['Warum werfen wir den Globus viele Male?', 'damit wir genug Ergebnisse haben, um ihnen zu trauen', 'damit sich der Globus dreht', 'damit unsere Arme müde werden'],
    ['Unsere Strichliste zeigt viel öfter Wasser als Land. Was folgt daraus?', 'Es gibt mehr Wasser als Land.', 'Es gibt mehr Land als Wasser.', 'Es gibt gleich viel Wasser und Land.'],
    ['Was zeigt das meiste Blau auf einem Globus?', 'Meere', 'Wüsten', 'Straßen'],
    ['Warum zählen wir mit einer Strichliste mit?', 'damit wir keinen Wurf vergessen', 'damit der Globus schneller fliegt', 'damit wir mehr Land treffen'],
  ]);
  reg('G2-587', [
    ['Was ist ein Fluss?', 'Wasser, das durch das Land fließt', 'Land mit Wasser rundherum', 'ein sehr hoher Hügel'],
    ['Was ist eine Insel?', 'Land mit Wasser rundherum', 'Wasser mit Land rundherum', 'ein langer Fluss'],
    ['Was ist ein See?', 'Wasser mit Land rundherum', 'ein sehr hoher Hügel', 'Land mit Wasser rundherum'],
    ['Was zeigt eine blaue Wellenlinie auf einer Karte meistens?', 'einen Fluss', 'eine Straße', 'einen Berg'],
    ['Was ist eine Halbinsel?', 'Land, das an drei Seiten von Wasser umgeben ist', 'Wasser mit Land an allen Seiten', 'ein sehr hoher Berg'],
    ['Was ist ein Berg?', 'sehr hohes Land', 'flaches, niedriges Land', 'fließendes Wasser'],
    ['Was ist ein Teich?', 'ein kleines, stilles Gewässer', 'ein langer, fließender Fluss', 'ein hoher Hügel'],
  ]);
  reg('G2-588', [
    ['Was ist ein Tal?', 'tiefes Land zwischen Bergen', 'ein sehr hoher Berg', 'flaches Land am Meer'],
    ['Was ist eine Ebene?', 'eine weite, flache Landschaft', 'ein tiefes Loch mit Wasser', 'ein spitzer Berg'],
    ['Du gießt Wasser auf das Sandmodell. Wo sammelt es sich?', 'an den tiefen Stellen', 'oben auf dem Hügel', 'nirgends'],
    ['Was ist höher als das Land rundherum?', 'ein Hügel', 'ein Tal', 'ein See'],
    ['Eine Karte von unserem Modell zeigt es von …', 'oben', 'der Seite', 'unten'],
    ['Wohin fließt Wasser an einem Hügel?', 'nach unten', 'nach oben', 'es bleibt oben liegen'],
  ]);
  reg('G2-589', [
    ['Welches Wasser ist salzig?', 'Meerwasser', 'Flusswasser', 'Regenwasser'],
    ['Was ist gefrorenes, festes Wasser?', 'Eis', 'ein Fluss', 'Regen'],
    ['Wo ist das meiste Wasser der Erde?', 'in den Meeren', 'in Teichen', 'in Flüssen'],
    ['Wie ist das Wasser in einem Fluss meistens?', 'Süßwasser', 'Salzwasser', 'gefroren'],
    ['Schnee ist Wasser, das …', 'fest ist', 'flüssig ist', 'als Dampf zu sehen ist'],
    ['Wo ist flüssiges Wasser?', 'in einem Teich', 'in einem Gletscher', 'in einem Schneeball'],
    ['Wo findest du das ganze Jahr festes Wasser?', 'auf sehr hohen, kalten Bergen', 'in einem warmen Teich im Sommer', 'in einem Fluss in der heißen Wüste'],
  ]);
  // de2-su-warm-und-kalt
  reg('G2-595', [
    ['Welcher Eiswürfel ist am langsamsten geschmolzen?', 'der im Handschuh', 'der in der Sonne', 'der auf dem Metallblech'],
    ['Warum ist das Eis im Handschuh langsam geschmolzen?', 'Der Handschuh hat die Wärme abgehalten.', 'Der Handschuh hat das Eis kälter gemacht.', 'Im Handschuh ist Eis.'],
    ['Warum nehmen wir gleich große Eiswürfel?', 'damit der Versuch fair ist', 'damit wir weniger Eis brauchen', 'damit sie schneller schmelzen'],
    ['Was lässt Eis schmelzen?', 'Wärme', 'Kälte', 'Dunkelheit'],
    ['Wo schmilzt ein Eiswürfel am schnellsten?', 'auf einem sonnigen Fensterbrett', 'im Gefrierfach', 'in einer Kühlbox mit Eis'],
    ['Was blieb bei jedem Eiswürfel gleich?', 'seine Größe', 'sein Platz', 'wie warm sein Platz war'],
    ['Womit behalten wir die Zeit für jeden Eiswürfel im Blick?', 'mit einer Uhr', 'mit einem Lineal', 'mit einer Waage'],
  ]);
  reg('G2-596', [
    ['Du hältst ein Stück Schokolade in der warmen Hand. Was passiert?', 'Es schmilzt.', 'Es gefriert.', 'Es wird zu Pulver.'],
    ['Geschmolzene Butter kommt in den Kühlschrank. Was passiert?', 'Sie wird wieder fest.', 'Sie bleibt für immer flüssig.', 'Sie wird zu Milch.'],
    ['Geschmolzenes Eis kommt ins Gefrierfach. Was wird daraus?', 'wieder Eis', 'Dampf', 'Milch'],
    ['Schmelzen und Gefrieren sind Veränderungen, die …', 'man rückgängig machen kann', 'man nie rückgängig machen kann', 'neue Stoffe machen'],
    ['Was lässt einen festen Stoff schmelzen?', 'Erwärmen', 'Abkühlen', 'Schütteln'],
    ['Was lässt eine Flüssigkeit gefrieren?', 'Abkühlen', 'Erwärmen', 'Umrühren'],
  ]);
  reg('G2-597', [
    ['Ein Ei wird hart gekocht. Wird es beim Abkühlen wieder roh?', 'Nein, das bleibt so.', 'Ja, es wird wieder roh.', 'Ja, im Kühlschrank.'],
    ['Brot wird getoastet. Wird es wieder weiches Brot?', 'Nein, das getoastete Brot bleibt so.', 'Ja, wenn es abkühlt.', 'Ja, wenn man es schüttelt.'],
    ['Kuchenteig wird zu einem Muffin gebacken. Wird er wieder Teig?', 'Nein, Backen bleibt.', 'Ja, im Kühlschrank.', 'Ja, mit Wasser.'],
    ['Nasser Ton wird im Ofen gebrannt. Wird er wieder weich?', 'Nein, Brennen bleibt.', 'Ja, mit etwas Wasser.', 'Ja, in der Sonne.'],
    ['Welche Veränderung kann man rückgängig machen?', 'Eis schmelzen', 'ein Ei kochen', 'Brot toasten'],
    ['Welche Veränderung bleibt?', 'einen Kuchen backen', 'Wasser gefrieren', 'Butter schmelzen'],
  ]);
  // de2-su-gesund-bleiben
  reg('G2-605', [
    ['Was hilft deinem Körper?', 'genug schlafen', 'über eine Sorge reden', 'andere mitspielen lassen'],
    ['Was hilft deinen Gefühlen?', 'über eine Sorge reden', 'Gemüse essen', 'Zähne putzen'],
    ['Was hilft deinen Freundschaften?', 'andere mitspielen lassen', 'pünktlich ins Bett gehen', 'Wasser trinken'],
    ['Du atmest tief durch, um ruhig zu werden. Wobei hilft dir das?', 'bei meinen Gefühlen', 'bei meinen Freundschaften', 'nur bei meinen Muskeln'],
    ['Du spielst fair. Wobei hilft dir das?', 'bei meinen Freundschaften', 'nur bei meinem Körper', 'bei meinem Schlaf'],
    ['Du isst Obst und Gemüse. Wobei hilft dir das?', 'bei meinem Körper', 'bei meinen Freundschaften', 'nur bei meinen Gefühlen'],
  ]);
  reg('G2-608', [
    ['Was ist ein Gesundheitsziel?', 'jeden Tag zum Mittagessen Wasser trinken', 'jeden Abend mehr fernsehen', 'ganz lange aufbleiben'],
    ['Warum schreibst du Schritte zu deinem Ziel auf?', 'um zu planen, wie ich es erreiche', 'um es zu vergessen', 'damit es schwerer wird'],
    ['Wer kann dir bei deinem Gesundheitsziel helfen?', 'ein Erwachsener zu Hause', 'eine Figur aus einem Zeichentrickfilm', 'niemand'],
    ['Wie behältst du dein Ziel im Blick?', 'Ich mache jeden Tag ein Kreuz in einer Tabelle.', 'Ich rate am Ende.', 'Ich frage einen Fremden.'],
    ['Wie lange putzt du dir jedes Mal ungefähr die Zähne?', 'zwei Minuten', 'zwei Sekunden', 'zwei Stunden'],
    ['Du hast dein Ziel an einem Tag nicht geschafft. Was machst du?', 'Ich versuche es am nächsten Tag wieder.', 'Ich gebe das Ziel für immer auf.', 'Ich schimpfe mit mir.'],
  ]);
  reg('G2-800', [
    ['Wie verbreiten sich Keime?', 'durch Husten, Niesen und Anfassen', 'durch Bücherlesen', 'durch Wassertrinken'],
    ['Wohin hustest du?', 'in die Armbeuge', 'in die Hand', 'zu einem Freund hin'],
    ['Wie lange wäschst du die Hände mit Seife?', 'etwa 20 Sekunden', '1 Sekunde', '2 Stunden'],
    ['Was macht eine Impfung?', 'Sie hilft dem Körper, sich gegen manche Keime zu wehren.', 'Sie macht dich größer.', 'Sie wäscht deine Hände.'],
    ['Du hast Fieber. Was machst du?', 'Ich bleibe zu Hause.', 'Ich gehe auf eine Party.', 'Ich teile meinen Becher.'],
    ['Was hält Keime auf?', 'aus dem eigenen Becher trinken', 'einen Strohhalm teilen', 'sich die Augen reiben'],
  ]);
  // de2-su-was-im-essen-steckt
  reg('G1-831', [
    ['Milch, Käse und Joghurt geben dir Kalzium für …', 'starke Knochen', 'lange Haare', 'eine laute Stimme'],
    ['Orangen und Erdbeeren geben dir Vitamin C. Es hilft …', 'beim Gesundwerden', 'beim Müdewerden', 'beim Haarefärben'],
    ['Möhren geben dir Vitamin A für deine …', 'Augen', 'Schuhe', 'Nägel'],
    { q: 'Zu welcher Lebensmittelgruppe gehört das?', f: 'vegetables/broccoli', right: 'Gemüse', wrong: ['Obst', 'Milchprodukte'] },
    { q: 'Zu welcher Lebensmittelgruppe gehört das?', f: 'At the Supermarket/milk', right: 'Milchprodukte', wrong: ['Obst', 'Gemüse'] },
    ['Fisch, Eier und Bohnen geben dir Eiweiß für …', 'starke Muskeln', 'scharfe Augen', 'glänzende Zähne'],
  ]);
  reg('G2-803', [
    ['Welcher Nährstoff gibt dir Energie?', 'Kohlenhydrate', 'Wasser', 'Kalzium'],
    ['Welcher Nährstoff baut Muskeln auf?', 'Eiweiß', 'Zucker', 'Wasser'],
    { q: 'Was gibt dir dieses Lebensmittel vor allem?', f: 'At the Supermarket/rice', right: 'Kohlenhydrate', wrong: ['Eiweiß', 'Kalzium'] },
    ['Welches Brot ist die gesündere Wahl?', 'Vollkornbrot', 'ein Berliner mit Zuckerguss', 'ein Schokocroissant'],
    ['Was ist die gesündere Wahl?', 'ein Glas Milch', 'ein Schokoladenmilchshake', 'eine Limonade'],
    ['Welche Kartoffeln sind die gesündere Wahl?', 'Pellkartoffeln', 'Pommes frites', 'Kartoffelchips'],
  ]);
  reg('G1-834', [
    { q: 'Welches Lebensmittel löst oft eine Allergie aus?', pics: ['At the Supermarket/egg=Ei', 'fruits/pear=Birne', 'vegetables/lettuce=Salat'] },
    ['Welches Lebensmittel löst oft eine Allergie aus?', 'Erdnüsse', 'Äpfel', 'Möhren'],
    ['Lilly hat eine Allergie gegen Milch. Welcher Snack ist für sie nicht sicher?', 'Käse', 'Weintrauben', 'Möhren'],
    ['Warum tauschst du kein Essen mit einem Freund, der eine Allergie hat?', 'Schon ein kleines bisschen kann ihn sehr krank machen.', 'Sein Essen schmeckt nicht.', 'Tauschen ist immer verboten.'],
    ['Was ist nett zu einem Freund mit Allergie?', 'mit ihm zusammen essen', 'über sein Essen lachen', 'Nüsse in sein Pausenbrot schmuggeln'],
    ['Du hast ein Erdnussbutterbrot gegessen. Was machst du danach?', 'Ich wasche mir die Hände.', 'Ich fasse das Essen meines Freundes an.', 'Ich lecke meine Finger ab.'],
  ]);
  // de2-su-frueher-heute-morgen
  reg('G2-624', [
    ['Zwei Menschen erzählen vom selben Ereignis. Warum können ihre Berichte verschieden sein?', 'Sie haben auf verschiedene Dinge geachtet.', 'Einer von beiden muss lügen.', 'Das Ereignis gab es gar nicht.'],
    ['Wie heißt eine Erzählung von jemandem, der dabei war?', 'ein Bericht', 'eine Karte', 'ein Rezept'],
    ['Beide Berichte sagen, dass die Bücherei am Samstag eröffnet wurde. Was heißt das?', 'Es stimmt wahrscheinlich.', 'Es ist sicher falsch.', 'Es heißt gar nichts.'],
    ['Wie erfährst du am meisten über ein Ereignis?', 'Ich lese mehr als einen Bericht.', 'Ich lese nur einen Bericht.', 'Ich lese gar keinen Bericht.'],
    ['Eine Feuerwehrfrau und eine Nachbarin erzählen vom selben Brand. Wer weiß mehr darüber, wie das Feuer gelöscht wurde?', 'die Feuerwehrfrau', 'die Nachbarin', 'keine von beiden'],
    ['Zwei Berichte nennen eine andere Uhrzeit. Was kannst du tun?', 'nach einer weiteren Quelle suchen', 'den längeren nehmen', 'aufhören zu lesen'],
  ]);
  reg('G2-625', [
    ['Ein altes Foto zeigt eine Pferdekutsche auf der Hauptstraße. Was erfährst du daraus?', 'Früher fuhren die Menschen mit Pferd und Wagen.', 'Pferde fahren heute Auto.', 'Das Foto ist von gestern.'],
    ['Welche Frage passt gut zu einem alten Foto?', '„Wie hat sich diese Straße verändert?“', '„Was ist meine Lieblingsfarbe?“', '„Wie viele Zähne habe ich?“'],
    ['Was ist eine Straßenbahn?', 'eine Bahn, die auf Schienen durch die Straße fährt', 'ein Spielzeugauto aus Papier', 'ein Boot auf dem Fluss'],
    ['Was können dir Ladenschilder auf einem alten Foto verraten?', 'welche Geschäfte es im Ort gab', 'wie das Wetter morgen wird', 'was die Menschen geträumt haben'],
    ['Ein altes Foto zeigt einen Mann, der eine Gaslaterne anzündet. Was erfährst du daraus?', 'Straßenlaternen wurden früher von Hand angezündet.', 'Laternen wurden früher mit dem Handy eingeschaltet.', 'Autos fuhren früher von allein.'],
    ['Was kannst du vergleichen, um zu sehen, wie sich unser Ort verändert hat?', 'ein altes und ein neues Foto derselben Straße', 'zwei neue Fotos von meinem Haustier', 'eine Karte vom Mond und eine vom Mars'],
    ['Wo findest du alte Fotos von deinem Ort?', 'im Stadtarchiv oder im Museum', 'an der Tankstelle', 'im Spielzeugladen'],
  ]);
  reg('G2-626', [
    ['Ein Bahnhof wurde eröffnet, danach entstanden neue Geschäfte und Häuser. Warum ist der Ort wohl gewachsen?', 'Die Bahn brachte Menschen und Waren.', 'In dem Winter hat es viel geschneit.', 'Die Schule im Ort wurde geschlossen.'],
    ['Was hilft einem Ort am ehesten zu wachsen?', 'eine neue Fabrik mit vielen Arbeitsplätzen', 'eine gesperrte Straße', 'eine eingestürzte Brücke'],
    ['Warum ziehen Menschen in einen Ort mit neuen Arbeitsplätzen?', 'um Geld zu verdienen', 'um sich zu verlaufen', 'um nicht mehr zu arbeiten'],
    ['Das Bergwerk eines Ortes wurde geschlossen, und viele Menschen zogen weg. Warum ist der Ort geschrumpft?', 'Die Arbeitsplätze fielen weg.', 'Ein neuer Park wurde eröffnet.', 'Es gab mehr Geschäfte.'],
    ['Ein Ort baut eine neue Schule und einen neuen Park. Was passiert vielleicht?', 'Mehr Familien ziehen dorthin.', 'Alle ziehen weg.', 'Der Ort verschwindet.'],
    ['Warum sind früher viele Orte an Flüssen gewachsen?', 'Schiffe konnten Menschen und Waren bringen.', 'Flüsse hielten die Menschen fern.', 'Flüsse waren immer ausgetrocknet.'],
  ]);
  // de2-su-materialien
  reg('G2-348', [
    ['Was ist aus einem anderen Material: eine Getränkedose, ein Metalllöffel oder ein Pappbecher?', 'der Pappbecher', 'die Getränkedose', 'der Metalllöffel'],
    ['Was ist aus einem anderen Material: ein Holzklotz, ein Holzlöffel oder ein Glas?', 'das Glas', 'der Holzklotz', 'der Holzlöffel'],
    ['Was ist aus einem anderen Material: eine Zeitung, eine Papiertüte oder eine Plastikflasche?', 'die Plastikflasche', 'die Zeitung', 'die Papiertüte'],
    ['Was ist aus einem anderen Material: ein Plastikbecher, ein Plastikspielzeug oder ein Bleistift aus Holz?', 'der Bleistift', 'der Plastikbecher', 'das Plastikspielzeug'],
    ['Welches Material ist durchsichtig und zerbricht leicht?', 'Glas', 'Holz', 'Metall'],
    ['Welches Material kommt von Bäumen?', 'Holz', 'Glas', 'Metall'],
    ['Was ist aus einem anderen Material: ein Gummiball, ein Gummistiefel oder ein Schlüssel?', 'der Schlüssel', 'der Gummiball', 'der Gummistiefel'],
    ['Welches Material ist fest und glänzt, wie ein Nagel?', 'Metall', 'Papier', 'Baumwolle'],
  ]);
  reg('G2-850', [
    ['Wie riechst du sicher an einem Stoff?', 'Ich fächle mir die Luft zur Nase.', 'Ich halte die Nase direkt daran.', 'Ich probiere ihn.'],
    ['Wie trägst du eine Schere?', 'mit der Spitze nach unten', 'mit der Spitze auf einen Freund', 'im Rennen'],
    ['Was trägst du, wenn ein Material zerbrechen könnte?', 'eine Schutzbrille', 'eine Mütze', 'Sandalen'],
    ['Wasser ist verschüttet. Was machst du?', 'Ich sage es der Lehrerin und wische es auf.', 'Ich lasse es liegen.', 'Ich laufe hindurch.'],
    ['Wann darfst du ein Material beim Testen probieren?', 'nie', 'immer', 'wenn keiner hinschaut'],
    ['Was ist der erste Schritt bei einem sicheren Versuch?', 'die Schutzbrille aufsetzen', 'die Materialien wegwerfen', 'am Ende die Hände waschen'],
  ]);
  reg('G2-584', [
    ['Was saugt Wasser auf?', 'ein Schwamm', 'ein Metalllöffel', 'ein Plastikdeckel'],
    ['Was lässt sich biegen und dehnen?', 'ein Gummiband', 'ein Holzklotz', 'ein Metalllöffel'],
    ['Was ist am härtesten?', 'ein Metalllöffel', 'ein Schwamm', 'ein Papiertuch'],
    ['Welches Wort sagt, wie sich etwas anfühlt?', 'rau', 'blau', 'schwer'],
    ['Was ist weich und lässt sich zusammendrücken?', 'ein Schwamm', 'ein Holzklotz', 'ein Metalllöffel'],
    ['Was ist glatt?', 'eine Glasmurmel', 'ein Stück Schleifpapier', 'raue Baumrinde'],
    ['Wodurch kannst du hindurchsehen?', 'durch eine durchsichtige Plastiktüte', 'durch ein dickes Holzbrett', 'durch eine schwere Metallpfanne'],
  ]);
  reg('G2-585', [
    ['Welches Material ist das beste für einen Regenschirm?', 'eins, das fast kein Wasser durchlässt', 'eins, das das Wasser aufsaugt', 'eins, das im Regen leicht reißt'],
    ['Welches Material hat in unserem Versuch die wenigsten Tropfen durchgelassen?', 'Frischhaltefolie', 'ein Papiertuch', 'Papier'],
    ['Wie haben wir entschieden, welches Material am besten ist?', 'Wir haben die durchgelaufenen Tropfen gezählt.', 'Wir haben das schönste genommen.', 'Wir haben vor dem Versuch geraten.'],
    ['Welches Material hat Wasser aufgesaugt und getropft?', 'das Papiertuch', 'die Frischhaltefolie', 'die Alufolie'],
    ['Warum kam auf jedes Material gleich viel Wasser?', 'damit der Versuch fair ist', 'damit das Wasser alle wird', 'damit es schneller geht'],
    ['Stoff hat einige Tropfen durchgelassen. Was sagen unsere Ergebnisse über Stoff?', 'Er hält etwas Wasser ab, aber nicht alles.', 'Er hält alles Wasser ab.', 'Er lässt jeden Tropfen durch.'],
  ]);
  // de2-su-schwimmen-und-sinken
  reg('G1-204', [
    ['Ein großer Holzstamm ist schwer. Schwimmt er oder sinkt er?', 'Er schwimmt.', 'Er sinkt.', 'Er löst sich auf.'],
    ['Eine kleine Büroklammer ist leicht. Schwimmt sie oder sinkt sie?', 'Sie sinkt.', 'Sie schwimmt.', 'Sie löst sich auf.'],
    ['Was machen wir, bevor wir einen Gegenstand testen?', 'eine Vermutung aufschreiben', 'das Ergebnis aufschreiben', 'ihn wegwerfen'],
    ['Was bleibt oben auf dem Wasser?', 'ein Korken', 'eine Münze', 'ein Stein'],
    ['Was geht auf den Boden der Wanne?', 'ein Metalllöffel', 'ein Plastikball', 'ein Korken'],
    ['Was haben wir herausgefunden?', 'Manche schweren Dinge schwimmen, und manche leichten sinken.', 'Alles Schwere sinkt, und alles Leichte schwimmt.', 'Nichts schwimmt, und nichts sinkt.'],
    ['Was ist eine Vermutung?', 'was ich glaube, dass passieren wird', 'was wirklich passiert ist', 'eine Art Floß'],
  ]);
  reg('G1-642', [
    ['Was soll das Floß können?', 'die Münzen tragen und trocken halten', 'auf den Boden der Wanne sinken', 'Wasser in sich halten wie ein Becher'],
    ['Was machen wir, bevor wir das Floß bauen?', 'einen Plan zeichnen', 'es in der Wanne testen', 'die Ergebnisse zählen'],
    ['Welche Materialien wählen wir für das Floß?', 'welche, die schwimmen', 'welche, die sinken', 'welche, die schmelzen'],
    ['Warum braucht ein Floß vielleicht einen Rand?', 'damit kein Wasser an die Münzen kommt', 'damit es schneller sinkt', 'damit es schwerer wird'],
    ['Warum beschriften wir die Teile unseres Floßes?', 'um zu zeigen, wozu jedes Teil da ist', 'damit es höher schwimmt', 'damit es trocken bleibt'],
    ['Welche Form hält die Münzen am besten trocken?', 'ein breites, flaches Floß mit niedrigem Rand', 'ein dünner Stab ohne Rand', 'ein Becher mit einem Loch im Boden'],
  ]);
  reg('G2-382', [
    ['Eine Knetkugel sinkt. Dieselbe Knete wird zu einem Boot geformt. Was passiert?', 'Das Boot schwimmt.', 'Das Boot sinkt schneller.', 'Die Knete verschwindet.'],
    ['Was haben wir beim Knete-Versuch verändert?', 'nur die Form', 'die Menge der Knete', 'die Art des Wassers'],
    ['Kann eine andere Form verändern, ob etwas schwimmt?', 'Ja, die Form kann das verändern.', 'Nein, nur die Farbe verändert das.', 'Nein, das Wasser entscheidet allein.'],
    ['Warum schwimmt das Knetboot?', 'Seine breite Form verdrängt mehr Wasser.', 'Die Knete wurde im Wasser leichter.', 'Das Wasser wurde kälter.'],
    ['Ein Metalllöffel sinkt, aber ein leerer Metalltopf kann schwimmen. Was hilft dem Topf?', 'seine breite, hohle Form', 'seine glänzende Farbe', 'sein langer Griff'],
    ['Kann ein großes Schiff aus Metall schwimmen?', 'Ja, wegen seiner hohlen Form.', 'Nein, Metall sinkt immer.', 'Nur, wenn es leer ist und klein.'],
  ]);
  // de2-su-kaufen-und-verkaufen
  reg('G1-666', [
    ['Was davon ist eine Ware?', 'ein Brot', 'ein Haarschnitt', 'eine Untersuchung beim Arzt'],
    ['Was davon ist eine Dienstleistung?', 'ein Haarschnitt', 'ein Spielzeugauto', 'ein Apfel'],
    ['Was ist eine Ware?', 'etwas, das Menschen herstellen oder anbauen', 'eine Arbeit, die jemand für dich macht', 'eine Art Wetter'],
    ['Was ist eine Dienstleistung?', 'eine Arbeit, die jemand für dich macht', 'etwas, das Menschen anbauen', 'eine Art Laden'],
    ['Die Postbotin bringt deine Briefe. Ist das eine Ware oder eine Dienstleistung?', 'eine Dienstleistung', 'eine Ware', 'beides nicht'],
    ['Ein Bauer baut Mais an. Ist der Mais eine Ware oder eine Dienstleistung?', 'eine Ware', 'eine Dienstleistung', 'beides nicht'],
    ['Wer erbringt eine Dienstleistung und verkauft keine Ware?', 'eine Zahnärztin', 'ein Bauer, der Äpfel anbaut', 'ein Bäcker, der Kuchen verkauft'],
  ]);
  reg('G2-835', [
    ['Ein Hersteller …', 'stellt Waren her oder erbringt Dienstleistungen', 'kauft nur ein', 'arbeitet nie'],
    ['Ein Verbraucher …', 'kauft oder nutzt Waren und Dienstleistungen', 'stellt nur Dinge her', 'kauft nie etwas'],
    ['Eine Bäuerin baut Pfirsiche an, um sie zu verkaufen. Sie ist …', 'eine Herstellerin', 'eine Verbraucherin', 'beides nicht'],
    ['Mia kauft eine Tüte Pfirsiche. Mia ist …', 'eine Verbraucherin', 'eine Herstellerin', 'beides nicht'],
    ['Eine Bäckerin backt Brot und kauft sich Schuhe. Sie ist …', 'Herstellerin und Verbraucherin', 'nur Herstellerin', 'nur Verbraucherin'],
    ['Unsere Klasse verkauft beim Schulfest selbst gebackene Kekse. Die Klasse ist …', 'Hersteller', 'Verbraucher', 'beides nicht'],
  ]);
  const C2 = require('../../data/sach/su-de-2c.js');
  const M = (id) => C2.MARKT.find((m) => m.id === id);
  const euro = (n) => n + (n === 1 ? ' Euro' : ' Euro');
  const SHOP = [['Lena', 'aepfel', 2, 'moehren', 1], ['Tim', 'kaese', 4, 'salat', 2], ['Aylin', 'eier', 3, 'brot', 3], ['Jonas', 'erdbeeren', 3, 'tomaten', 2], ['Mila', 'kartoffeln', 4, 'moehren', 2], ['Emil', 'brot', 4, 'salat', 1]];
  reg('G2-905', [
    ...SHOP.map(([n, a, pa, b, pb]) => [`${n} kauft auf dem Wochenmarkt ${M(a).akk} für ${euro(pa)} und ${M(b).akk} für ${euro(pb)}. Wie viel muss ${C2.ER[n].toLowerCase()} bezahlen?`, euro(pa + pb), euro(pa + pb + 1), euro(Math.abs(pa - pb) || pa + pb - 1)]),
    ['Noah bezahlt 3 Euro mit einem 5-Euro-Schein. Wie viel Geld bekommt er zurück?', '2 Euro', '3 Euro', '8 Euro'],
    ['Sofia hat 10 Euro. Sie kauft einen Strauß Sonnenblumen für 5 Euro. Wie viel Geld hat sie noch?', '5 Euro', '15 Euro', '4 Euro'],
  ]);
  // de2-su-pflanzen
  reg('G2-601', [
    ['Was trägt eine Biene von Blüte zu Blüte?', 'Blütenstaub', 'Wasser', 'Blätter'],
    ['Warum brauchen Blüten Bestäuber?', 'damit sie Samen bilden können', 'damit sie Wasser bekommen', 'damit sie größer werden'],
    ['Wofür stand in unserem Modell das Kreidepulver?', 'für den Blütenstaub', 'für den Nektar', 'für die Erde'],
    ['Was hat unsere Pfeifenputzer-Biene gemacht?', 'Sie hat Staub von einer Blüte zu anderen getragen.', 'Sie hat die Blüte gefressen.', 'Sie hat die Blüte gegossen.'],
    ['Welches Tier ist ein Bestäuber?', 'ein Schmetterling', 'ein Goldfisch', 'eine Schnecke'],
    ['Was holen sich Bienen aus den Blüten?', 'Nektar als Nahrung', 'Samen zum Pflanzen', 'Wasser zum Schwimmen'],
  ]);
  reg('G2-604', [
    ['Welche Pflanze speichert Wasser in ihrem dicken Stamm?', 'ein Kaktus', 'ein Farn', 'eine Seerose'],
    ['Welche Pflanze wächst am besten an schattigen, feuchten Stellen?', 'ein Farn', 'ein Kaktus', 'eine Sonnenblume im Sand'],
    ['Welche Pflanze hat breite Blätter, die auf dem Teich schwimmen?', 'eine Seerose', 'ein Kaktus', 'ein Farn'],
    ['Warum hat ein Kaktus Stacheln statt großer Blätter?', 'um Wasser zu sparen und sich vor Tieren zu schützen', 'um Fische zu fangen', 'um nachts Regen aufzusaugen'],
    ['Wo wächst ein Kaktus am besten?', 'in einer trockenen Wüste', 'in einem Teich', 'in einer dunklen Höhle'],
    ['Eine Pflanze hat weiche Stängel und lebt im Wasser. Wo wächst sie am besten?', 'in einem Teich', 'in einer Wüste', 'auf einem trockenen Felsen'],
  ]);

  /* ================================================================ Klasse 3 Sachunterricht */
  // de3-su-streit-und-grenzen
  reg('G3-610', [
    ['Was ist der erste Schritt, um einen Streit zu lösen?', 'sich beruhigen', 'eine Lösung wählen', 'sagen, dass man gewonnen hat'],
    ['Wie erzählt jeder seine Sicht?', 'mit einer Ich-Botschaft', 'mit Schreien', 'gar nicht'],
    ['Was macht eine Lösung gut?', 'Sie ist für beide fair.', 'Einer bekommt alles.', 'Keiner ist zufrieden.'],
    ['Wann holt ihr lieber einen Erwachsenen?', 'wenn jemand verletzt werden könnte', 'wenn du das Spiel gewinnen willst', 'nie'],
    ['Was machst du, während der andere seine Sicht erzählt?', 'zuhören', 'dazwischenreden', 'weggehen'],
    ['Ihr habt eine Lösung gefunden. Was macht ihr zum Schluss?', 'Wir probieren sie aus und schauen, ob sie klappt.', 'Wir vergessen sie gleich wieder.', 'Wir streiten weiter.'],
  ]);
  reg('G3-877', [
    ['Woran erkennst du eine gute Freundschaft?', 'Wir wechseln uns beim Aussuchen ab.', 'Einer kommandiert immer.', 'Einer lügt oft.'],
    ['Was tut einer Freundschaft nicht gut?', 'Eifersucht, wenn du mit anderen spielst', 'Anfeuern beim Sport', 'die Wahrheit sagen'],
    ['Eine Freundin bittet dich, deine Eltern anzulügen. Was machst du?', 'Ich sage Nein.', 'Ich lüge einmal.', 'Ich lüge für sie.'],
    ['Eine Freundin macht dich schlecht. Was machst du?', 'Ich sage ihr, wie ich mich fühle, und rede mit einem Erwachsenen.', 'Ich mache sie auch schlecht.', 'Ich tue so, als wäre alles gut.'],
    ['In einer guten Freundschaft kannst du …', 'du selbst sein und freundlich widersprechen', 'nie andere Freunde haben', 'Geheimnisse haben, die dir Sorgen machen'],
    ['Was ist gut für eine Freundschaft?', 'sich freuen, wenn die Freundin mit anderen spielt', 'Geheimnisse der Freundin weitererzählen, damit andere lachen', 'die Freundin dumm nennen'],
  ]);
  reg('G3-969', [
    ['Jemand beschimpft dich jeden Tag. Was solltest du tun?', 'ruhig „Stopp!“ sagen, weggehen und einem Erwachsenen Bescheid sagen', 'noch gemeiner zurückschimpfen', 'schweigen und es niemandem erzählen'],
    ['Du bekommst im Internet eine gemeine Nachricht. Was solltest du tun?', 'nicht antworten, sie speichern und einem Erwachsenen zeigen', 'eine noch gemeinere Nachricht zurückschicken', 'sie allen Freunden zeigen, damit sie lachen'],
    ['Was ist Cybermobbing?', 'Mobbing über Handy, Spiele oder Computer', 'ein Computerspiel mit Freunden', 'ein kaputter, langsamer Computer'],
    ['Ein Kind wird absichtlich ausgeschlossen. Was hilft?', 'es zum Mitspielen einladen und einer Lehrerin Bescheid sagen', 'mitlachen, damit man dazugehört', 'weggehen und es vergessen'],
    ['Warum solltest du eine gemeine Nachricht speichern?', 'damit ein Erwachsener sie sehen kann', 'damit ich sie jeden Tag lesen kann', 'damit ich sie später weiterschicken kann'],
    ['Wer ist in der Schule ein Erwachsener, dem du vertrauen kannst?', 'eine Lehrerin oder die Schulsozialarbeiterin', 'ein Fremder aus einem Onlinespiel', 'ein älteres Kind, das du gerade kennengelernt hast'],
  ]);
  reg('G3-875', [
    ['Was ist richtiger Umgang mit Medikamenten?', 'Ein Elternteil gibt dir die Menge, die auf der Packung steht.', 'die Tabletten der Schwester nehmen', 'zwei Tabletten mehr nehmen'],
    ['Was ist falscher Umgang mit Medikamenten?', 'Medikamente nehmen, die du in einer Schublade gefunden hast', 'Mama gibt dir dein Asthmaspray, so wie es der Arzt gesagt hat', 'zuerst den Beipackzettel lesen lassen'],
    ['Rauchen über viele Jahre kann … verursachen.', 'Lungenkrankheiten und Krebs', 'stärkere Lungen', 'besseren Schlaf'],
    ['Alkohol über viele Jahre schadet …', 'der Leber', 'den Wimpern', 'den Zehennägeln'],
    ['Du gibst einer Freundin eine von deinen Tabletten. Das ist …', 'falscher Umgang', 'richtiger Umgang', 'nett und sicher'],
    ['Wer darf dir Medikamente geben?', 'deine Eltern oder ein Arzt', 'jedes ältere Kind', 'ein Fremder auf der Straße'],
  ]);
  // de3-su-medien-und-konsum
  reg('G3-605', [
    ['In einer Werbung trinkt ein berühmter Sportler ein süßes Getränk. Was will die Werbung?', 'dass du das Getränk kaufst', 'dir etwas über gesunde Getränke beibringen', 'dir einen Sport zeigen'],
    ['Dein Freund fährt ohne Helm Fahrrad. Wie kann dich das beeinflussen?', 'Ich möchte vielleicht auch keinen Helm tragen.', 'Mein Helm wird dadurch sicherer.', 'Es kann mich gar nicht beeinflussen.'],
    ['Deine Familie geht jeden Abend spazieren. Wie beeinflusst dich das?', 'Es hilft mir, mich viel zu bewegen.', 'Ich bewege mich dadurch weniger.', 'Es hat keine Wirkung auf mich.'],
    ['Wie triffst du deine eigene gesunde Entscheidung, wenn ein Freund drängelt?', 'anhalten, überlegen, was sicher ist, und dann entscheiden', 'immer machen, was der Freund macht', 'nie nachdenken'],
    ['Was beeinflusst deine Entscheidungen über deine Gesundheit?', 'Videos im Internet', 'die Farbe deiner Socken', 'der Wochentag'],
    ['Was beeinflusst dich, wenn du dir einen Snack aussuchst?', 'die Werbung, die ich gesehen habe', 'die Hausnummer', 'das Datum'],
  ]);
  reg('G3-790', [
    ['Was ist ein Nutzen?', 'etwas Gutes, das du durch eine Entscheidung bekommst', 'etwas, worauf du verzichtest', 'der Preis auf dem Schild'],
    ['Was sind die Kosten einer Entscheidung?', 'das, worauf du verzichtest', 'etwas Gutes, das du bekommst', 'Geld, das du auf der Straße findest'],
    { q: 'Was sind die Kosten seiner Entscheidung?', s: 'Leo kann am Samstag Fußball spielen oder schwimmen gehen. Er wählt Fußball.', right: 'Er geht nicht schwimmen.', wrong: ['Er spielt mit seiner Mannschaft Fußball.', 'Er hat Spaß am Kicken.'] },
    { q: 'Worauf verzichtet Mia, wenn sie den Drachen kauft?', s: 'Mia hat 5 Euro. Sie kann einen Drachen oder einen Ball kaufen. Beides kostet 5 Euro.', right: 'auf den Ball', wrong: ['auf den Drachen', 'auf nichts'] },
    ['Jede Entscheidung hat …', 'einen Nutzen und Kosten', 'nur Nutzen, nie Kosten', 'nur Kosten, nie Nutzen'],
    { q: 'Was sind die Kosten seiner Entscheidung?', s: 'Sam kann nach dem Abendessen einen Film schauen oder ein Buch lesen. Er liest das Buch.', right: 'Er verpasst den Film.', wrong: ['Er lernt eine neue Geschichte kennen.', 'Er hat Freude an dem Buch.'] },
    ['Warum müssen Menschen sich entscheiden?', 'Sie können nicht alles haben.', 'Alles im Laden ist umsonst.', 'Entscheidungen kosten nie etwas.'],
  ]);
  reg('G3-882', [
    ['Was darfst du jemandem im Internet sagen, den du nicht kennst?', 'meine Lieblingsfarbe', 'meine Adresse', 'mein Passwort'],
    ['Was solltest du für dich behalten?', 'den Namen meiner Schule', 'mein Lieblingstier', 'dass ich gern Fußball spiele'],
    ['Jemand im Internet will ein Foto von dir. Was machst du?', 'Ich schicke keins und sage es einem Erwachsenen.', 'Ich schicke eins.', 'Ich schicke eins, wenn er auch eins schickt.'],
    ['Ein gemeiner Beitrag wurde gelöscht. Warum kann er trotzdem schaden?', 'Jemand hat ihn vielleicht gespeichert.', 'Gelöschte Beiträge gab es nie.', 'Er kann nicht mehr schaden.'],
    ['Was ist sicher im Internet?', 'ein Videoanruf mit der Tante, während Papa dabei ist', 'ein Chat mit einem Fremden, der Geheimnisse will', 'sich allein mit einem Freund aus einem Onlinespiel treffen'],
    ['Was ist ein gutes Passwort?', 'eines, das nur ich und meine Eltern kennen', 'mein Vorname', 'eines, das alle in der Klasse kennen'],
  ]);
  // de3-su-wie-tiere-ueberleben
  reg('G3-598', [
    ['Welche Papierfalter wurden auf dem grünen Rasen am seltensten gefunden?', 'die grünen Falter', 'die roten Falter', 'die weißen Falter'],
    ['Welche Falter wurden auf der Zeitung am seltensten gefunden?', 'die, die aussehen wie die Zeitung', 'die leuchtend roten', 'die leuchtend gelben'],
    ['Was ist Tarnung?', 'Farben oder Muster, mit denen sich ein Tier versteckt', 'ein lauter Ruf eines Tieres', 'ein Futter, das Tiere mögen'],
    ['Warum überleben Falter eher, die wie ihr Untergrund aussehen?', 'Vögel finden sie schwerer.', 'Sie fliegen schneller.', 'Sie sind größer.'],
    ['Ein Schneehase lebt dort, wo es den ganzen Winter schneit. Wie hilft ihm sein weißes Winterfell?', 'Er ist im Schnee schwer zu sehen.', 'Es macht ihn schneller.', 'Er kann damit schwimmen.'],
    ['Wen haben wir in unserem Spiel gespielt?', 'Vögel, die Falter suchen', 'Falter, die Futter suchen', 'Bäume'],
  ]);
  reg('G3-924', [
    ['Kraniche fliegen im Herbst in den warmen Süden. Das nennt man …', 'Vogelzug', 'Winterschlaf', 'Winterruhe der Pflanzen'],
    ['Eine Fledermaus schläft den ganzen Winter in einer Höhle. Das nennt man …', 'Winterschlaf', 'Vogelzug', 'Winterruhe der Pflanzen'],
    ['Ein Ahornbaum wirft seine Blätter ab und ruht im Winter. Das nennt man …', 'Winterruhe der Pflanzen', 'Vogelzug', 'Winterschlaf'],
    ['Warum ziehen viele Vögel im Herbst weg?', 'Es wird kalt und sie finden wenig Futter.', 'Es wird warm und es gibt viel Futter.', 'Die Nachmittage sind sonnig.'],
    ['Wann wacht ein Igel aus dem Winterschlaf auf?', 'wenn es im Frühling wärmer wird', 'wenn der Winter beginnt', 'wenn Schnee fällt'],
    ['Wovon lebt ein Igel im Winterschlaf?', 'von seinem Fettvorrat', 'von Beeren, die er nachts sucht', 'von Schnee'],
  ]);
  reg('G3-601', [
    ['Eine Straße führt durch einen Wald. Wie hilft eine Grünbrücke?', 'Tiere können sicher über die Straße.', 'Es fahren mehr Autos.', 'Noch mehr Bäume werden gefällt.'],
    ['Ein Wehr versperrt einen Fluss. Wie hilft eine Fischtreppe?', 'Fische können am Wehr vorbeischwimmen.', 'Sie hält alle Fische auf.', 'Sie lässt den Fluss austrocknen.'],
    ['Was kann mit Tieren passieren, wenn sich ihr Lebensraum verändert?', 'Manche überleben, manche ziehen weg, manche sterben.', 'Es passiert ihnen nie etwas.', 'Alle werden größer.'],
    ['Wie entscheiden wir, welche Lösung besser ist?', 'Wir vergleichen, wie gut jede Lösung wirkt.', 'Wir nehmen die neueste.', 'Wir nehmen die billigste, ohne hinzuschauen.'],
    ['Eine neue Straße teilt einen Wald in zwei Teile. Welches Problem kann das machen?', 'Tiere kommen nicht mehr an das Futter auf der anderen Seite.', 'Tiere finden mehr Futter.', 'Der Wald wird größer.'],
    ['Eine Wiese wird zu einem Parkplatz. Was passiert mit den Bienen dort?', 'Sie finden weniger Blüten und müssen weiterziehen.', 'Sie finden mehr Blüten.', 'Sie bauen ihre Nester im Asphalt.'],
  ]);
  reg('G3-594', [
    ['Was wird aus einem Mehlwurm?', 'ein Mehlkäfer', 'ein Schmetterling', 'ein Regenwurm'],
    ['Was kommt nach der Mehlwurm-Larve?', 'die Puppe', 'das Ei', 'der Käfer, der Eier legt'],
    ['Welche vier Stufen hat das Leben eines Mehlkäfers?', 'Ei, Larve, Puppe, Käfer', 'Ei, Kaulquappe, Frosch, Käfer', 'Samen, Keim, Pflanze, Blüte'],
    ['Warum schreiben wir zu jeder Zeichnung das Datum?', 'um zu wissen, wann sich etwas verändert hat', 'damit die Zeichnung schöner wird', 'um die Haferflocken zu zählen'],
    ['Was bekommen die Mehlwürmer von der Möhrenscheibe?', 'Wasser und Futter', 'einen Platz zum Fliegen', 'Licht'],
    ['Warum messen wir die Mehlwürmer in Zentimetern?', 'um zu sehen, wie sie wachsen', 'damit sie wachsen', 'um ihre Farbe zu finden'],
  ]);
  // de3-su-menschen-und-waren
  reg('G3-865', [
    ['Wie ist es in den Tropen am Regenwald?', 'das ganze Jahr heiß und sehr nass', 'das ganze Jahr kalt und trocken', 'im Winter Schnee, im Sommer warm'],
    ['Wie ist es in den Polargebieten?', 'sehr kalt, mit Eis und Schnee', 'heiß und feucht', 'heiß und trocken'],
    ['Wie ist es in einer Wüste wie der Sahara?', 'heiß und sehr trocken', 'kalt und nass', 'mild und regnerisch'],
    ['In welcher Klimazone liegt Deutschland?', 'in der gemäßigten Zone mit vier Jahreszeiten', 'in den Tropen', 'im Polargebiet'],
    ['Wo wachsen Bananen und Kakao?', 'in warmen, feuchten Gebieten', 'im Polargebiet', 'in Deutschland im Winter'],
    ['Warum leben in der Wüste nur wenige Pflanzen?', 'Es regnet sehr selten.', 'Es ist dort zu kalt.', 'Es ist dort zu dunkel.'],
  ]);
  reg('G3-430', [
    ['Bei welchem Verkehrsmittel entstehen keine Abgase?', 'beim Fahrrad', 'beim Auto', 'beim Linienbus'],
    ['Warum macht ein voller Bus für jedes Kind weniger Abgase als ein Auto?', 'Viele Menschen teilen sich die Abgase.', 'Busse haben keinen Motor.', 'Busse fahren immer langsamer.'],
    ['Was stimmt über lange Strecken?', 'Zu Fuß ist man auf langen Strecken langsam.', 'Zu Fuß ist man auf langen Strecken am schnellsten.', 'Zu Fuß kommt man nie an.'],
    ['Worauf fährt eine Fähre?', 'auf dem Wasser', 'auf Schienen', 'auf der Autobahn'],
    ['Warum braucht das Auto in der Stadt oft länger als gedacht?', 'Man muss einen Parkplatz suchen.', 'Autos fahren nur nachts.', 'Autos dürfen nicht in die Stadt.'],
    ['Wie kommst du gesund und ohne Abgase zur Schule, wenn sie nah ist?', 'zu Fuß oder mit dem Fahrrad', 'mit dem Auto der Eltern', 'mit dem Taxi'],
  ]);
  reg('G3-431', [
    ['Was kann bei uns in der Region wachsen?', 'Äpfel', 'Bananen', 'Kakao'],
    ['Was muss von weit her zu uns kommen?', 'Bananen', 'Kartoffeln', 'Möhren'],
    ['Wie kommen Bananen aus Ecuador nach Deutschland?', 'mit einem Kühlschiff über den Atlantik', 'mit dem Fahrrad', 'sie wachsen im Supermarkt'],
    ['Warum werden Bananen grün geerntet?', 'damit sie auf dem langen Weg nicht verderben', 'weil grüne Bananen süßer sind', 'weil sie in Deutschland gelb gemalt werden'],
    ['Was zeigt ein Saisonkalender?', 'wann bei uns welches Obst und Gemüse reif ist', 'wann die Schule anfängt', 'wie das Wetter morgen wird'],
    ['Warum haben Erdbeeren aus der Region im Juni kurze Wege?', 'Sie wachsen ganz in der Nähe.', 'Sie fliegen mit dem Flugzeug.', 'Sie kommen mit dem Schiff.'],
  ]);
  // de3-su-wetter
  reg('G3-904', [
    ['Die Vorhersage zeigt für Samstag eine Wolke mit Blitz. Was planst du?', 'lieber drinnen spielen', 'einen Ausflug auf den Berg', 'baden im See'],
    ['Was sagt dir eine Wettervorhersage?', 'wie das Wetter in den nächsten Tagen wird', 'wie das Wetter letztes Jahr war', 'was es in der Schule zu essen gibt'],
    ['Die Vorhersage sagt 30 Grad und Sonne. Was nimmst du mit?', 'Sonnencreme, Hut und Wasser', 'Schal und Handschuhe', 'einen Schlitten'],
    ['Am Freitag sind 2 Grad und Schneeflocken angesagt. Was ziehst du an?', 'eine warme Jacke und Mütze', 'kurze Hosen', 'Sandalen'],
    ['Die Vorhersage sagt für Montag starken Wind. Wofür ist der Tag gut?', 'zum Drachensteigen', 'zum Baden', 'zum Sonnenbaden'],
    ['Ist eine Vorhersage für in zwei Wochen genau?', 'Nein, je weiter weg, desto unsicherer.', 'Ja, sie stimmt immer genau.', 'Ja, sie ist genauer als für morgen.'],
  ]);
  reg('G3-927', [
    ['In welcher Jahreszeit ist es bei uns meist am wärmsten?', 'im Sommer', 'im Winter', 'im Herbst'],
    ['In welcher Jahreszeit gibt es bei uns am ehesten Frost und Schnee?', 'im Winter', 'im Sommer', 'im Frühling'],
    ['Welches Wetter bringt der Herbst oft?', 'Wind, Regen und Nebel', 'Hitze und Gewitter jeden Tag', 'nur Schnee'],
    ['Im Frühling …', 'wird es langsam wärmer und die Tage werden länger', 'wird es immer kälter', 'werden die Tage immer kürzer'],
    ['Welches Wetter gibt es im Sommer oft am Nachmittag?', 'Gewitter nach großer Hitze', 'Schneesturm', 'Glatteis'],
    ['Warum ist es im Sommer wärmer als im Winter?', 'Die Sonne steht höher und scheint länger.', 'Die Sonne ist im Sommer näher am Mond.', 'Im Sommer gibt es keine Wolken.'],
  ]);
  reg('G3-841', [
    ['Wie viele Dinge veränderst du bei einem fairen Versuch auf einmal?', 'nur eins: das, was ich testen will', 'alles auf einmal', 'gar nichts'],
    ['Max hat das Dach geändert und den Ventilator näher gestellt. Ist der Versuch fair?', 'Nein, zwei Dinge wurden verändert.', 'Ja, weil das Dach neu ist.', 'Ja, weil es derselbe Ventilator ist.'],
    ['Was ist eine Schwachstelle am Modellhaus?', 'die Stelle, die zuerst kaputtgeht', 'der letzte Versuch', 'das stabilste Teil'],
    ['Beim Versuch ist das Dach weggeflogen. Was ist eine gute Änderung?', 'das Dach an den Wänden festkleben', 'den Ventilator viel näher stellen', 'das Haus neu anmalen'],
    ['Warum testest du das Modell nach einer Änderung noch einmal?', 'um zu sehen, ob die Änderung geholfen hat', 'damit der Ventilator mehr arbeitet', 'um das Klebeband aufzubrauchen'],
    ['Lucy stellt den Ventilator bei jedem Versuch 50 cm weit weg auf Stufe 2. Warum?', 'damit der Versuch fair ist', 'damit er schneller geht', 'damit sie weniger Klebeband braucht'],
  ]);
  // de3-su-feuer
  reg('G3-423', [
    ['Was braucht ein Feuer zum Brennen?', 'Brennstoff, Luft und Wärme', 'nur Wasser', 'nur Holz'],
    ['Ein Glas wird über eine brennende Kerze gestülpt. Die Flamme geht aus. Was fehlt ihr?', 'Luft', 'Brennstoff', 'Wärme'],
    ['Das ganze Holz im Lagerfeuer ist verbrannt. Das Feuer geht aus. Was fehlt?', 'Brennstoff', 'Luft', 'Wärme'],
    ['Wasser wird auf die Glut gegossen und kühlt sie ab. Was fehlt dem Feuer jetzt?', 'Wärme', 'Luft', 'Brennstoff'],
    ['Der Gashahn am Herd wird zugedreht. Was fehlt der Flamme?', 'Brennstoff', 'Wärme', 'Luft'],
    ['Wer macht in der Schule Versuche mit Feuer?', 'nur die Lehrkraft', 'jedes Kind allein', 'das schnellste Kind'],
  ]);
  reg('G3-424', [
    ['Fett brennt in der Pfanne. Was ist richtig?', 'Deckel drauf, Herd aus, nie Wasser!', 'Wasser darüberschütten', 'die Pfanne nach draußen tragen'],
    ['Ein Elektrogerät brennt. Was ist richtig?', 'kein Wasser! Erwachsene holen und 112 rufen', 'Wasser darüberschütten', 'den Stecker mit nassen Händen ziehen'],
    ['Was nimmt der Deckel auf der Pfanne dem Feuer weg?', 'die Luft', 'die Wärme', 'den Brennstoff'],
    ['Was nimmt Wasser einem brennenden Papierkorb weg?', 'die Wärme', 'die Luft', 'den Brennstoff'],
    ['Die Kleidung eines Menschen brennt. Was hilft?', 'eine Löschdecke umlegen oder am Boden wälzen', 'schnell weglaufen', 'kräftig pusten'],
    ['Was machen Kinder, wenn es brennt?', 'sich in Sicherheit bringen, Erwachsene holen und 112 rufen', 'das Feuer selbst löschen', 'sich verstecken'],
  ]);
  reg('G3-607', [
    ['Wie viele Fluchtwege sollte es im Fluchtplan aus jedem Raum geben?', 'zwei', 'einen', 'keinen'],
    ['Wo trifft sich deine Familie, wenn alle draußen sind?', 'an einem Treffpunkt draußen, den wir ausgemacht haben', 'drinnen in der Küche', 'oben im Schrank'],
    ['Im Flur ist Rauch. Wie bewegst du dich?', 'tief unten, unter dem Rauch', 'aufrecht stehen und rennen', 'unter dem Bett verstecken'],
    ['Warum üben wir den Fluchtplan mit der Familie?', 'damit alle wissen, was zu tun ist', 'damit wir ihn später weglassen können', 'weil es ein Spiel ist'],
    ['Eine Tür ist heiß. Was machst du?', 'den zweiten Fluchtweg nehmen', 'sie schnell aufmachen', 'mich im Zimmer verstecken'],
    ['Was warnt dich nachts, wenn es brennt?', 'der Rauchmelder', 'der Wecker', 'die Türklingel'],
  ]);
  reg('G3-425', [
    ['Welche vier Aufgaben hat die Feuerwehr?', 'Retten, Löschen, Bergen, Schützen', 'Kochen, Backen, Waschen, Putzen', 'Malen, Singen, Tanzen, Turnen'],
    ['Wie ist die Notrufnummer der Feuerwehr?', '112', '110', '123'],
    ['Wozu braucht die Feuerwehr ein Atemschutzgerät?', 'damit sie im Rauch atmen kann', 'damit sie schneller fährt', 'damit sie Wasser spart'],
    ['Wozu braucht die Feuerwehr die Drehleiter?', 'um bis in hohe Stockwerke zu kommen', 'um Wasser zu kochen', 'um Autos zu waschen'],
    ['Wer löscht in vielen Orten in Deutschland Brände?', 'Freiwillige, die noch einen anderen Beruf haben', 'nur Polizisten', 'nur Kinder'],
    ['Womit löscht die Feuerwehr ein Feuer meistens?', 'mit Wasser', 'mit Sand aus dem Sandkasten', 'mit Milch'],
    ['Was schützt Feuerwehrleute vor Hitze und Flammen?', 'Schutzanzug, Helm und Handschuhe', 'T-Shirt und kurze Hose', 'Schlafanzug und Hausschuhe'],
    ['Welche Aufgabe heißt bei der Feuerwehr „Bergen“?', 'ein Unfallauto aus dem Graben ziehen', 'ein brennendes Haus löschen', 'vor einem Sturm warnen'],
    ['Wo stehen die Feuerwehrautos, wenn kein Einsatz ist?', 'im Feuerwehrhaus', 'im Rathaus', 'in der Schule'],
    ['Kommt die Feuerwehr nur, wenn es brennt?', 'Nein, sie hilft auch bei Unfällen und Unwettern.', 'Ja, nur bei Feuer.', 'Ja, nur in der Nacht.'],
  ]);
  // de3-su-kraefte-und-bewegung
  reg('G3-581', [
    ['Zwei Mannschaften ziehen gleich stark an einem Seil in entgegengesetzte Richtungen. Was passiert?', 'Das Seil bewegt sich nicht.', 'Das Seil bewegt sich zur stärkeren Mannschaft.', 'Das Seil reißt sofort.'],
    ['Eine Mannschaft zieht stärker als die andere. Was passiert?', 'Das Seil bewegt sich zu der Mannschaft, die stärker zieht.', 'Das Seil bleibt stehen.', 'Das Seil bewegt sich zur schwächeren Mannschaft.'],
    ['Wie nennt man gleich starke Kräfte von beiden Seiten?', 'Kräfte im Gleichgewicht', 'Kräfte nicht im Gleichgewicht', 'Reibung'],
    ['Welche Kräfte bringen einen ruhenden Gegenstand in Bewegung?', 'Kräfte, die nicht im Gleichgewicht sind', 'Kräfte im Gleichgewicht', 'gar keine Kräfte'],
    ['Was zeigt ein Kraftpfeil?', 'Richtung und Stärke eines Schubs', 'die Farbe des Gegenstands', 'nur das Gewicht'],
    ['Was ist eine Kraft?', 'ein Drücken oder Ziehen', 'eine Bewegung, die nie aufhört', 'die Geschwindigkeit'],
  ]);
  reg('G3-582', [
    ['Wir zählen immer wieder die Schwingungen in zehn Sekunden und ändern die Schnur nicht. Was passiert mit der Zahl?', 'Sie bleibt ungefähr gleich.', 'Sie verdoppelt sich jedes Mal.', 'Sie ändert sich zufällig.'],
    ['Mit einer kürzeren Schnur: Was passiert mit der Zahl der Schwingungen in zehn Sekunden?', 'Sie wird größer.', 'Sie wird kleiner.', 'Sie bleibt gleich.'],
    ['Warum kann man die Schwingungen eines Pendels vorhersagen?', 'Seine Bewegung folgt einem Muster.', 'Es bewegt sich nie.', 'Es schwingt nur durch Glück.'],
    ['Woraus haben wir unser Pendel gebaut?', 'aus einer Schnur und einer Unterlegscheibe', 'aus einem Magneten und einem Nagel', 'aus einer Rampe und einem Auto'],
    ['Warum zählen wir die Schwingungen mehrmals?', 'damit wir sicher sind, dass das Ergebnis stimmt', 'damit die Schnur länger wird', 'damit das Pendel anhält'],
    ['Ein Pendel schwingt immer wieder hin und her. Was für eine Bewegung ist das?', 'eine Bewegung, die sich wiederholt', 'eine Bewegung, die sich nie wiederholt', 'gar keine Bewegung'],
  ]);
  reg('G3-583', [
    ['Auf welchem Boden ist das Spielzeugauto am weitesten gerollt?', 'auf Fliesen', 'auf dem Teppich', 'auf Schleifpapier'],
    ['Was ist Reibung?', 'eine Kraft, die einen bewegten Gegenstand bremst', 'eine Kraft, die Dinge schwimmen lässt', 'eine Art Magnet'],
    ['Warum hielt das Auto auf Schleifpapier früher an?', 'Die raue Fläche machte mehr Reibung.', 'Das Schleifpapier schob das Auto an.', 'Das Auto wurde leichter.'],
    ['Warum haben wir für jeden Boden dieselbe Rampe benutzt?', 'damit der Versuch fair ist', 'damit das Auto schneller ist', 'um Zeit zu sparen'],
    ['Welcher Boden hat die wenigste Reibung?', 'glatte Fliesen', 'raues Schleifpapier', 'dicker Teppich'],
    ['Womit haben wir gemessen, wie weit das Auto gerollt ist?', 'mit einem Maßband', 'mit einem Thermometer', 'mit einer Waage'],
  ]);
  reg('G3-915', [
    ['Ein Spielzeugauto rollt von einer höheren Rampe. Unten ist es …', 'schneller', 'langsamer', 'gleich schnell'],
    ['Je schneller sich ein Gegenstand bewegt, desto … Bewegungsenergie hat er.', 'mehr', 'weniger', 'gleich viel'],
    ['Von 1 Buch rollte das Auto 40 cm weit, von 4 Büchern 85 cm. Wie viel weiter rollte es von 4 Büchern?', '45 cm', '125 cm', '35 cm'],
    ['Bei welcher Höhe rollte das Auto am weitesten?', 'bei der höchsten', 'bei der niedrigsten', 'Bei allen gleich weit.'],
    ['Was veränderst du bei einem fairen Rampenversuch?', 'nur die Höhe der Rampe', 'jedes Mal das Auto', 'die Rampe und das Auto'],
    ['Eine Bowlingkugel rollt schnell gegen die Kegel. Im Vergleich zu einem langsamen Wurf …', 'fallen mehr Kegel um', 'fallen weniger Kegel um', 'fällt kein Kegel um'],
  ]);
  // de3-su-bruecken-und-balance
  reg('G3-420', [
    ['Bei welcher Brücke hängt die Fahrbahn an Seilen?', 'bei der Hängebrücke', 'bei der Balkenbrücke', 'bei der Bogenbrücke'],
    ['Was macht ein Fachwerk stabil?', 'Dreiecke aus Stäben', 'Vierecke aus Stäben', 'Kreise aus Papier'],
    ['Wohin leitet eine Bogenbrücke die Last?', 'schräg zu den beiden Ufern', 'nach oben in die Luft', 'in den Fluss'],
    ['Welche Brücke ist ein Balken, der auf Pfeilern liegt?', 'die Balkenbrücke', 'die Hängebrücke', 'die Fachwerkbrücke'],
    ['Welche Brücke kann die längsten Strecken überspannen?', 'die Hängebrücke', 'ein einfacher Balken', 'ein Holzbrett'],
    ['Was ist stabiler?', 'ein Dreieck aus Stäben', 'ein Viereck aus Stäben', 'beide sind gleich wackelig'],
  ]);
  reg('G3-422', [
    ['Auf der Wippe sitzt links ein schweres Kind, rechts ein leichtes, beide gleich weit außen. Was passiert?', 'Die Seite mit dem schweren Kind geht nach unten.', 'Die Seite mit dem leichten Kind geht nach unten.', 'Die Wippe bleibt waagerecht.'],
    ['Wie bekommt man die Wippe mit einem schweren und einem leichten Kind ins Gleichgewicht?', 'Das schwere Kind rückt näher zur Mitte.', 'Das leichte Kind rückt näher zur Mitte.', 'Beide springen gleichzeitig.'],
    ['Die Balkenwaage ist waagerecht. Was heißt das?', 'Beide Seiten sind gleich schwer.', 'Die linke Seite ist schwerer.', 'Die Waage ist kaputt.'],
    ['Auf der linken Waagschale liegen 3 gleiche Würfel, rechts 1. Wie viele musst du rechts dazulegen, damit sie im Gleichgewicht ist?', '2', '3', '4'],
    ['Welche Seite der Balkenwaage geht nach oben?', 'die leichtere Seite', 'die schwerere Seite', 'immer die rechte Seite'],
    ['Zwei gleich schwere Kinder sitzen gleich weit von der Mitte. Was macht die Wippe?', 'Sie ist im Gleichgewicht.', 'Sie kippt nach links.', 'Sie kippt nach rechts.'],
    ['Auf der linken Waagschale liegen 4 gleiche Murmeln, rechts 2. Wie viele musst du rechts dazulegen, damit sie im Gleichgewicht ist?', '2', '1', '3'],
    ['Auf der linken Waagschale liegen 5 gleiche Würfel, rechts 3. Wie viele musst du rechts dazulegen, damit sie im Gleichgewicht ist?', '2', '3', '4'],
  ]);
  reg('G3-921', [
    ['Welches Material ist der beste Sockel für einen Turm?', 'schwere Bauklötze', 'Wattebäusche', 'Taschentücher'],
    ['Was macht einen Sandziegel fester?', 'Lehm dazugeben', 'mehr trockenen Sand dazugeben', 'Federn dazugeben'],
    ['Warum ist ein Fenster aus Glas?', 'Glas ist durchsichtig.', 'Glas ist weich.', 'Glas saugt Wasser auf.'],
    ['Warum ist ein Handtuch aus Baumwolle?', 'Baumwolle saugt Wasser auf.', 'Baumwolle ist durchsichtig.', 'Baumwolle ist wasserdicht.'],
    ['Wenn du Papier im Zickzack faltest, wird es …', 'stabiler', 'schwächer', 'nasser'],
    ['Warum verbinden wir verschiedene Materialien?', 'um die beste Eigenschaft von jedem zu nutzen', 'um Dinge schwächer zu machen', 'um sie zu verschwenden'],
  ]);
  // de3-su-arbeit-und-technik
  reg('G3-426', [
    ['Wie wurde früher Wäsche im Waschhaus gewaschen?', 'im Zuber auf dem Waschbrett geschrubbt', 'in der Spülmaschine', 'im Vollautomaten'],
    ['Was macht ein moderner Waschvollautomat?', 'waschen, spülen und schleudern ganz allein', 'nur trocknen', 'nur bügeln'],
    ['Wie lange dauerte früher der Waschtag für eine Familie?', 'einen ganzen Tag', 'zehn Minuten', 'eine Stunde'],
    ['Wozu diente die Wringmaschine mit zwei Walzen?', 'zum Auspressen des Wassers aus der Wäsche', 'zum Bügeln', 'zum Nähen'],
    ['Was kam zuerst?', 'Wäsche am Fluss auf Steinen schlagen', 'der Waschvollautomat', 'die elektrische Waschmaschine'],
    ['Was hat die Waschmaschine für die Familien verändert?', 'Sie sparte viel Zeit und Kraft.', 'Die Wäsche wurde schmutziger.', 'Niemand musste mehr Kleidung tragen.'],
  ]);
  reg('G3-427', [
    ['Was passiert bei der Herstellung eines Hemdes zuerst?', 'Baumwolle wird zu Garn gesponnen.', 'Die Knöpfe werden angenäht.', 'Das Hemd wird gebügelt.'],
    ['Was kommt nach dem Weben des Stoffes?', 'Der Stoff wird nach einem Muster zugeschnitten.', 'Die Baumwolle wird gesponnen.', 'Das Hemd wird verpackt.'],
    ['Wie ist die Arbeit in einer Fabrik meistens aufgeteilt?', 'Jede Person macht immer wieder denselben Schritt.', 'Eine Person macht alles allein.', 'Niemand arbeitet, alles geht von selbst.'],
    ['Warum ist Kleidung aus der Fabrik oft billiger?', 'Es werden viel mehr Stücke am Tag gemacht.', 'Fabriken nehmen schlechteren Stoff.', 'Fabriken zahlen keinen Strom.'],
    ['Wie arbeitete früher eine Schneiderin?', 'Sie nähte ein Kleidungsstück von Anfang bis Ende selbst.', 'Sie machte nur einen einzigen Schritt.', 'Sie kaufte alles fertig.'],
    ['Was wird mit dem Hemd ganz zum Schluss gemacht?', 'Es wird gebügelt und verpackt.', 'Es wird gewebt.', 'Es wird zugeschnitten.'],
  ]);
  reg('G3-428', [
    ['Was gibt bei der Taschenlampe den Strom?', 'die Batterie', 'der Spiegel', 'die Feder'],
    ['Was macht der Schalter der Taschenlampe?', 'Er schließt und öffnet den Stromkreis.', 'Er macht das Licht bunt.', 'Er lädt die Batterie.'],
    ['Wozu ist der Spiegel in der Taschenlampe?', 'Er wirft das Licht nach vorn.', 'Er gibt Strom.', 'Er hält die Batterie fest.'],
    ['Was schlägt bei der Fahrradklingel gegen die Glocke?', 'die Klöppel', 'der Hebel', 'die Feder'],
    ['Was zieht den Hebel der Fahrradklingel zurück, wenn du loslässt?', 'die Feder', 'das Zahnrad', 'die Glocke'],
    ['Wann leuchtet das Lämpchen?', 'wenn der Stromkreis geschlossen ist', 'wenn der Stromkreis offen ist', 'wenn die Batterie fehlt'],
  ]);
  reg('G3-429', [
    ['Können Mädchen Feuerwehrfrau werden?', 'Ja, jeder Beruf steht Mädchen und Jungen offen.', 'Nein, das ist nur etwas für Jungen.', 'Nur, wenn sie besonders groß sind.'],
    ['Wer kann in einer Kita als Erzieher arbeiten?', 'Frauen und Männer', 'nur Frauen', 'nur Männer'],
    ['Wann passt ein Beruf gut zu dir?', 'wenn du die Arbeit gern und gut machst', 'wenn ihn nur Jungen machen', 'wenn ihn nur Mädchen machen'],
    ['Was macht eine Kfz-Mechatronikerin?', 'Sie repariert Autos.', 'Sie fliegt Flugzeuge.', 'Sie backt Brot.'],
    ['Was macht ein Krankenpfleger?', 'Er versorgt Patientinnen und Patienten.', 'Er repariert Autos.', 'Er löscht Brände.'],
    ['Ist Autos reparieren nur etwas für Jungen?', 'Nein, Mädchen können das genauso.', 'Ja, nur für Jungen.', 'Ja, nur für Erwachsene mit Bart.'],
  ]);
  // de3-su-unser-koerper
  reg('G3-954', [
    ['Zu welchem System gehören das Herz und die Blutgefäße?', 'zum Blutkreislauf', 'zum Skelett', 'zur Atmung'],
    ['Zu welchem System gehören die Lunge und die Luftröhre?', 'zur Atmung', 'zu den Muskeln', 'zum Blutkreislauf'],
    ['Was ist die Aufgabe des Skeletts?', 'den Körper stützen und schützen', 'das Blut durch den Körper pumpen', 'Luft ein- und ausatmen'],
    ['Wie bewegen Muskeln den Körper?', 'Sie ziehen an den Knochen.', 'Sie pumpen Luft in die Lunge.', 'Sie tragen das Blut.'],
    ['Wo ist deine Lunge?', 'in der Brust, hinter den Rippen', 'im Bauch, unter der Hüfte', 'im Kopf, hinter den Augen'],
    ['Was schützt dein Gehirn?', 'der Schädel', 'die Luftröhre', 'die Lunge'],
  ]);
  reg('G3-883', [
    ['Welcher Nährstoff gibt dem Körper Energie?', 'Kohlenhydrate', 'Kalzium', 'Vitamin C'],
    ['Welcher Nährstoff baut Muskeln auf und repariert sie?', 'Eiweiß', 'Wasser', 'Zucker'],
    ['Was macht Wasser im Körper?', 'Es transportiert Nährstoffe und kühlt den Körper.', 'Es baut Knochen.', 'Es heilt Wunden.'],
    { q: 'Welche Art von Fett steckt vor allem in diesem Lebensmittel?', f: 'At the Supermarket/butter', right: 'gesättigtes Fett', wrong: ['ungesättigtes Fett'] },
    { q: 'Welche Art von Fett steckt vor allem in diesem Lebensmittel?', f: 'fruits/avocado', right: 'ungesättigtes Fett', wrong: ['gesättigtes Fett'] },
    ['Gesättigte Fette sind meistens …', 'fest und stammen von Tieren', 'flüssig und stammen von Pflanzen', 'im Wasser zu finden'],
  ]);
  reg('G3-804', [
    ['Maya hat eine Erdnussallergie. Was macht sie, bevor sie einen Snack isst?', 'die Zutatenliste lesen', 'mit einer Freundin tauschen', 'ihn schnell essen'],
    ['Ein Freund sagt, ein Bissen Erdnusskeks schadet Maya nicht. Stimmt das?', 'Nein, schon wenig kann sie krank machen.', 'Ja, ein kleiner Bissen schadet nicht.', 'Ja, wenn sie danach viel Wasser trinkt.'],
    ['Maya juckt es nach dem Mittagessen. Was soll sie tun?', 'sofort einem Erwachsenen Bescheid sagen', 'bis zum Ende des Tages warten', 'still sein, damit sich niemand sorgt'],
    ['Leo hat Asthma. Was kann einen Anfall auslösen?', 'Rauch und Staub', 'ein Glas Wasser', 'ein gutes Buch'],
    ['Mit seinem Asthmaplan und seinem Spray kann Leo …', 'mit Freunden rennen und spielen', 'in der Pause nie rennen', 'nur zuschauen'],
    ['Leo bekommt in der Pause keine Luft. Was macht ein Freund?', 'schnell einen Erwachsenen holen', 'weiterspielen', 'lachen und weglaufen'],
  ]);
  reg('G3-419', [
    ['Welche Zutat steht auf der Zutatenliste ganz vorne?', 'die, von der am meisten drin ist', 'die, von der am wenigsten drin ist', 'die teuerste'],
    ['Wie erkennst du Allergene auf der Zutatenliste?', 'Sie sind hervorgehoben, meist fett gedruckt.', 'Sie stehen gar nicht drauf.', 'Sie sind durchgestrichen.'],
    ['Wo steht, wie viel Zucker in 100 g steckt?', 'bei den Nährwerten', 'beim Preis', 'beim Haltbarkeitsdatum'],
    ['Welche Zutat ist für ein Kind mit Nussallergie gefährlich?', 'Haselnüsse', 'Haferflocken', 'Rosinen'],
    ['Auf einem Müsli steht Zucker ganz vorne in der Zutatenliste. Was heißt das?', 'Es ist sehr viel Zucker drin.', 'Es ist kaum Zucker drin.', 'Es ist gar kein Zucker drin.'],
    ['Welches Getreide enthält Gluten?', 'Weizen', 'Reis', 'Mais'],
  ]);
  // de3-su-unser-landkreis
  reg('G3-627', [
    ['Was ist in der Bäckerei etwas aus der Natur?', 'der Weizen', 'der Backofen', 'das Können des Bäckers'],
    ['Was ist in der Bäckerei etwas, das Menschen können und leisten?', 'das Können des Bäckers', 'das Wasser', 'der Lieferwagen'],
    ['Was ist in der Bäckerei ein Hilfsmittel?', 'der Backofen', 'der Weizen', 'das Können des Bäckers'],
    ['Was ist ein Hilfsmittel?', 'ein Werkzeug oder eine Maschine, mit der man etwas herstellt', 'etwas aus der Natur', 'das Können eines Menschen'],
    ['Was ist auf dem Bauernhof etwas aus der Natur?', 'der Boden', 'der Traktor', 'das Können der Bäuerin'],
    ['Was ist auf dem Bauernhof ein Hilfsmittel?', 'der Traktor', 'der Boden', 'das Können der Bäuerin'],
  ]);
  reg('G3-965', [
    ['Warum haben Häuser in den Bergen oft steile Dächer?', 'damit schwerer Schnee abrutscht', 'damit Regen auf dem Dach bleibt', 'damit Vögel dort nisten'],
    ['Warum haben Häuser in heißen Wüsten oft dicke Lehmwände?', 'damit es drinnen kühl bleibt', 'damit es drinnen heiß wird', 'damit der Wind hineinweht'],
    ['Warum stehen manche Häuser an der Küste hinter einem Deich?', 'um sie vor dem Meer und Sturmfluten zu schützen', 'um besser aufs Meer zu sehen', 'damit die Kühe nicht weglaufen'],
    ['Warum stehen manche Häuser am Wasser auf Pfählen?', 'damit sie über dem Wasser bleiben', 'damit man über die Berge sieht', 'damit das Haus warm bleibt'],
    ['Menschen graben Kanäle, um Wasser auf trockene Felder zu bringen. Was tun sie?', 'Sie verändern die Landschaft.', 'Sie passen sich nur an.', 'Sie verschmutzen die Landschaft.'],
    ['Warum leben in einer flachen Ebene oft viele Bauern?', 'Der Boden ist gut für Felder.', 'Dort liegt immer Schnee.', 'Dort gibt es keinen Boden.'],
  ]);
  reg('G3-414', [
    ['Gibt es auf der Autobahn Ampeln?', 'Nein, keine Ampeln.', 'Ja, an jeder Kreuzung.', 'Ja, alle hundert Meter.'],
    ['Darf man auf der Autobahn Fahrrad fahren?', 'Nein, das ist verboten.', 'Ja, auf der rechten Spur.', 'Ja, am Sonntag.'],
    ['Was bringt Waren auf Schienen von Ort zu Ort?', 'ein Güterzug', 'ein Fahrrad', 'eine Fähre'],
    ['Wofür sind Wasserstraßen mit Häfen besonders gut?', 'für schwere Lasten', 'für eilige Briefe', 'für Spaziergänge'],
    ['Wo fährt man auf die Autobahn auf?', 'an einer Anschlussstelle', 'an jeder Haustür', 'an einer Bushaltestelle'],
    ['Was verbindet Verkehrswege und Orte?', 'Straßen, Schienen, Flüsse und Kanäle', 'nur Wanderwege', 'nur Flugzeuge'],
  ]);
  // de3-su-unsere-gemeinde
  reg('G3-415', [
    ['Wer leitet die Gemeinde und die Sitzungen?', 'die Bürgermeisterin', 'die Schulleiterin', 'der Bäcker'],
    ['Wer stimmt über wichtige Fragen im Ort ab?', 'der Gemeinderat', 'die Polizei', 'die Kinder der Grundschule'],
    ['Wer wählt den Gemeinderat?', 'die Bürgerinnen und Bürger', 'der Bürgermeister allein', 'die Lehrerinnen'],
    ['Worüber entscheidet die Gemeinde?', 'über Spielplätze, Bücherei und Freibad', 'über die Schulferien', 'über die Regeln auf der Autobahn'],
    ['Die Kinder wünschen sich einen Spielplatz. Was machen sie zuerst?', 'Sie schreiben einen Brief an die Bürgermeisterin.', 'Sie bauen ihn selbst.', 'Sie stimmen im Gemeinderat ab.'],
    ['Wer bestimmt die Schulferien?', 'das Bundesland', 'die Gemeinde', 'jede Schule selbst'],
  ]);
  reg('G3-623', [
    ['Am Park gibt es keine sichere Stelle, um über die Straße zu gehen. Was könnte helfen?', 'ein Zebrastreifen oder eine Fußgängerampel', 'mehr Autos auf der Straße', 'den Park für immer schließen'],
    ['Warum wägen wir Kosten und Nutzen ab?', 'um die beste Lösung zu wählen', 'um das Problem größer zu machen', 'um das Problem zu überspringen'],
    ['An wen können wir wegen eines Problems im Ort schreiben?', 'an die Bürgermeisterin oder den Gemeinderat', 'an eine Comicfigur', 'an den Mond'],
    ['Was sind die Kosten, wenn eine Fußgängerbrücke über die Straße gebaut wird?', 'Sie kostet viel Geld und Zeit.', 'Die Kinder sind sicherer.', 'Sie kostet gar nichts.'],
    ['Was ist der erste Schritt, um ein Problem im Ort zu lösen?', 'genau herausfinden, was nicht stimmt', 'die teuerste Lösung wählen', 'sofort aufgeben'],
    ['Auf dem Spielplatz sind Schaukeln kaputt. Was ist eine gute Lösung?', 'die Gemeinde bitten, sie zu reparieren', 'auf den kaputten Teilen klettern', 'sie neu anmalen'],
  ]);
  reg('G3-789', [
    { q: 'Was ist dem Busfahrer wichtig?', s: 'Ein Busfahrer: „Bitte repariert zuerst die Löcher in der Hauptstraße.“', right: 'auf glatten, sicheren Straßen fahren', wrong: ['einen ruhigen Platz zum Schlafen haben', 'seinen Lieblingssport spielen'] },
    { q: 'Was ist der Bäuerin wichtig?', s: 'Eine Bäuerin: „Baut keine Häuser auf die Felder, auf denen wir Essen anbauen.“', right: 'Land behalten, um Essen anzubauen', wrong: ['mehr Häuser im Ort haben', 'einen neuen Skaterplatz'] },
    ['Warum sehen Menschen eine Frage im Ort verschieden?', 'Ihnen sind verschiedene Dinge wichtig.', 'Nur einer hat die Frage gelesen.', 'Alle wollen genau dasselbe.'],
    { q: 'Was ist der Mutter wichtig?', s: 'Eine Mutter: „Bitte baut einen Zebrastreifen vor der Schule. Die Autos fahren dort schnell.“', right: 'die Sicherheit der Kinder', wrong: ['Geld für die Gemeinde sparen', 'ihren Lieblingssport spielen'] },
    ['Zwei Menschen streiten über einen neuen Park. Wie verstehst du die andere Seite gut?', 'fragen, was ihr wichtig ist', 'sofort sagen, dass sie falsch liegt', 'nicht mehr zuhören'],
    ['Jemand ist anderer Meinung als du. Das heißt …', 'ihm sind vielleicht andere Dinge wichtig', 'er liegt immer falsch', 'ihm ist der Ort egal'],
  ]);
  reg('G3-898', [
    ['Ein Verein, der anderen hilft, benutzt sein Geld, um …', 'Menschen zu helfen', 'den Besitzern Gewinn zu bringen', 'sich selbst Spielzeug zu kaufen'],
    ['Wem hilft das Deutsche Rote Kreuz?', 'Menschen in Not, zum Beispiel nach Unfällen und Katastrophen', 'nur Menschen mit Geburtstag', 'nur Fußballvereinen'],
    ['Was macht die Tafel?', 'Sie gibt Lebensmittel an Menschen, die wenig Geld haben.', 'Sie verkauft Autos.', 'Sie verleiht Bücher.'],
    ['Wer rettet Menschen an Badeseen und im Meer?', 'die DLRG', 'die Bücherei', 'die Post'],
    ['Was ist das Gemeinwohl?', 'was für alle gut ist', 'was nur für einen Menschen gut ist', 'eine Art Essen'],
    ['Was ist ein Geschäft, das Gewinn machen will?', 'ein Spielzeugladen', 'die Tafel', 'ein Tierheim'],
  ]);
  // de3-su-spuren-der-vergangenheit
  const DIARY = 'Tagebuch von Paul, 10 Jahre, 2. Juli 1910: „Heute war Schützenfest. Die Trommeln fand ich toll, aber die Sonne war so heiß!“ Zeitung vom 3. Juli 1910: „Etwa 2000 Menschen sahen den Festumzug. Zwölf Kapellen zogen durch die Hauptstraße.“';
  const LETTER = 'Brief von Anna, 1925: „Heute wurde unsere neue Schule eröffnet. Sie hat große Fenster, und ich war so froh!“ Zeitung, 1925: „Die neue Backsteinschule wurde am Montag eröffnet. Sie hat acht Klassenzimmer.“';
  const PHOTO_TALK = 'Foto von 1955: Kinder spielen Fangen auf einer Straße, kein Auto ist zu sehen. Oma erzählt heute von ihrer Kindheit: „Nach der Schule haben wir immer auf der Straße gespielt.“';
  const BILL_TALK = 'Rechnung der Bäckerei, 1960: „1 Brot: 1 Mark“. Opa erzählt heute von seiner Kindheit: „Ich habe jeden Morgen das Brot geholt und durfte unterwegs ein Brötchen essen.“';
  reg('G3-798', [
    { q: 'Welche Quelle sagt, wie viele Menschen kamen?', s: DIARY, right: 'nur die Zeitung', wrong: ['nur das Tagebuch', 'beide'] },
    { q: 'Welche Quelle sagt, wie sich der Schreiber gefühlt hat?', s: DIARY, right: 'nur das Tagebuch', wrong: ['nur die Zeitung', 'beide'] },
    { q: 'Welche Quelle sagt, dass es einen Umzug oder ein Fest gab?', s: DIARY, right: 'beide', wrong: ['nur das Tagebuch', 'nur die Zeitung'] },
    { q: 'Welche Quelle erzählt von einem Gefühl?', s: LETTER, right: 'nur der Brief', wrong: ['nur die Zeitung', 'beide'] },
    { q: 'Welche Quelle sagt, dass eine neue Schule eröffnet wurde?', s: LETTER, right: 'beide', wrong: ['nur der Brief', 'nur die Zeitung'] },
    { q: 'Welche Quelle erzählt, was Oma selbst erlebt hat?', s: PHOTO_TALK, right: 'nur Omas Bericht', wrong: ['nur das Foto', 'keine von beiden'] },
    { q: 'Welche Quelle zeigt, ob damals viele Autos auf der Straße fuhren?', s: PHOTO_TALK, right: 'nur das Foto', wrong: ['nur Omas Bericht', 'keine von beiden'] },
    { q: 'Welche Quelle sagt, was ein Brot gekostet hat?', s: BILL_TALK, right: 'nur die Rechnung', wrong: ['nur Opas Erzählung', 'keine von beiden'] },
    { q: 'Welche Quelle erzählt, was Opa jeden Morgen gemacht hat?', s: BILL_TALK, right: 'nur Opas Erzählung', wrong: ['nur die Rechnung', 'keine von beiden'] },
    ['Warum erzählen ein Tagebuch und eine Zeitung dasselbe Ereignis verschieden?', 'Die Schreiber hatten verschiedene Gründe zum Schreiben.', 'Eines davon muss erfunden sein.', 'Zeitungen erzählen nie, was wirklich passiert ist.'],
  ]);
  reg('G3-628', [
    ['Eine Eisenbahn kam in den Ort. Was war die Folge?', 'Die Bauern konnten ihre Ernte verschicken.', 'Der Ort wurde sofort kleiner.', 'Es hörte auf zu regnen.'],
    ['Eine Fabrik wurde geschlossen. Was war wahrscheinlich die Folge?', 'Familien zogen weg, um Arbeit zu finden.', 'Mehr Familien zogen her.', 'Die Schulen wurden größer.'],
    ['Was ist eine Ursache?', 'das, was etwas geschehen lässt', 'das, was wegen etwas passiert', 'das Ende einer Geschichte'],
    ['Was ist eine Folge?', 'das, was wegen einer Ursache passiert', 'der Grund, warum etwas passiert', 'eine Art Karte'],
    ['Eine neue Brücke wurde über den Fluss gebaut. Was war wahrscheinlich die Folge?', 'Die Menschen kamen leichter auf die andere Seite.', 'Weniger Menschen besuchten den Ort.', 'Der Fluss trocknete aus.'],
    ['Mehr Familien zogen in den Ort. Was war wahrscheinlich die Folge?', 'Der Ort baute eine neue Schule.', 'Der Ort schloss seine Schulen.', 'Der Ort bekam weniger Häuser.'],
  ]);
  reg('G3-417', [
    ['Was macht ein Museum?', 'Es sammelt alte Gegenstände und stellt sie aus.', 'Es verkauft neue Spielsachen.', 'Es wirft alte Dinge weg.'],
    ['Was wird in einem Archiv aufbewahrt?', 'alte Urkunden, Briefe und Zeitungen', 'frisches Obst', 'Fahrräder zum Ausleihen'],
    ['Darf man im Museum alles anfassen?', 'Nein, viele Dinge sind zerbrechlich und wertvoll.', 'Ja, alles.', 'Ja, wenn niemand hinschaut.'],
    ['Was ist eine Quelle?', 'ein Ding oder Text aus der Vergangenheit, der uns von ihr erzählt', 'ein Spiel von heute', 'eine erfundene Geschichte'],
    ['Warum liegen alte Dinge im Museum oft hinter Glas?', 'damit sie lange erhalten bleiben', 'damit man sie nicht sieht', 'damit sie warm werden'],
    ['Wofür bewahren Museen alte Dinge auf?', 'damit auch Menschen später etwas über früher lernen', 'damit sie Platz verbrauchen', 'damit sie sie weiterverkaufen'],
  ]);
  // de3-su-sonne-erde-planeten
  reg('G3-916', [
    ['Um was kreist die Erde?', 'um die Sonne', 'um den Mond', 'um den Mars'],
    ['Um was kreist der Mond?', 'um die Erde', 'um den Mars', 'um den Jupiter'],
    ['Wie lange braucht die Erde ungefähr für eine Runde um die Sonne?', 'ein Jahr', 'einen Tag', 'eine Woche'],
    ['Wie lange braucht der Mond ungefähr für eine Runde um die Erde?', 'einen Monat', 'einen Tag', 'ein Jahr'],
    ['Was kann ein Globus als Modell nicht zeigen?', 'wie groß die Erde wirklich ist', 'die Form der Erde', 'wo die Meere sind'],
    ['Ein Modell zeigt Sonne und Erde gleich groß. Was ist falsch?', 'Die echte Sonne ist viel größer.', 'Die echte Sonne ist kleiner.', 'Nichts ist falsch.'],
  ]);
  reg('G2-860', [
    ['Die Sonne ist ein …', 'Stern', 'Planet', 'Mond'],
    ['Was gibt die Sonne der Erde?', 'Licht und Wärme', 'Regen und Schnee', 'Wind und Wolken'],
    ['Warum sieht der Mond hell aus?', 'Er wirft das Licht der Sonne zurück.', 'Er macht sein eigenes Licht.', 'Er ist ein brennender Stern.'],
    ['Ein Fernrohr lässt ferne Dinge …', 'größer und näher aussehen', 'kleiner aussehen', 'heißer werden'],
    ['Darf man mit einem Fernrohr in die Sonne schauen?', 'Nein, niemals.', 'Ja, immer.', 'Ja, aber nur lange.'],
    ['Was kannst du mit einem Fernrohr auf dem Mond besser sehen?', 'seine Krater', 'Menschen', 'wie er Licht macht'],
  ]);
  reg('G3-432', [
    ['Wohin zeigt die Kompassnadel?', 'nach Norden', 'nach Süden', 'nach Westen'],
    ['Wo geht die Sonne bei uns auf?', 'im Osten', 'im Westen', 'im Norden'],
    ['Wo steht die Sonne bei uns mittags?', 'im Süden', 'im Norden', 'im Osten'],
    ['Wo geht die Sonne unter?', 'im Westen', 'im Osten', 'im Süden'],
    ['Welche Richtung ist auf den meisten Karten oben?', 'Norden', 'Süden', 'Osten'],
    ['Welche Himmelsrichtung liegt gegenüber von Osten?', 'Westen', 'Norden', 'Süden'],
  ]);
  // de3-su-teich-und-bach
  reg('G3-929', [
    ['Welche Pflanze hat schwimmende Blätter auf dem Teich?', 'die Seerose', 'der Rohrkolben', 'die Brennnessel'],
    ['Wo wächst Schilf?', 'am flachen Ufer im Wasser', 'mitten im tiefen Wasser ohne Wurzeln', 'auf trockenen Felsen'],
    ['Wozu brauchen Seerosen lange Stängel?', 'damit die Blätter von unten bis an die Wasseroberfläche reichen', 'damit sie fliegen können', 'damit Fische darauf sitzen'],
    ['Was geben Wasserpflanzen ins Wasser ab?', 'Sauerstoff für die Tiere', 'Salz', 'Sand'],
    ['Warum verstecken sich kleine Fische gern zwischen Wasserpflanzen?', 'Dort sind sie vor Räubern geschützt.', 'Dort ist es trockener.', 'Dort gibt es keine Nahrung.'],
    ['Welche Pflanze wächst im sumpfigen Uferbereich?', 'der Rohrkolben', 'der Kaktus', 'die Sonnenblume'],
  ]);
  reg('G3-412', [
    ['Womit atmen Fische im Wasser?', 'mit Kiemen', 'mit einer Lunge an der Luft', 'mit den Flossen'],
    ['Womit atmet eine Kaulquappe?', 'mit Kiemen', 'mit einer Lunge', 'gar nicht'],
    ['Womit atmet ein erwachsener Frosch vor allem?', 'mit der Lunge und über die Haut', 'nur mit Kiemen', 'mit den Flossen'],
    ['Wo lebt die Larve einer Libelle?', 'im Wasser', 'in der Luft', 'unter der Erde im Wald'],
    ['Was legt ein Frosch ins Wasser?', 'Laich, viele kleine Eier', 'ein einziges großes Ei', 'lebende Junge'],
    ['Was wird aus einer Libellenlarve?', 'eine Libelle', 'ein Fisch', 'ein Frosch'],
  ]);
  reg('G2-592', [
    ['Wir gießen immer wieder Wasser über einen Sandhügel. Was passiert mit dem Sand?', 'Er wird nach unten gespült und verteilt sich.', 'Er wird immer höher.', 'Er wird zu hartem Stein.'],
    ['Wie formt fließendes Wasser das Land?', 'Es trägt Steinchen und Erde fort.', 'Es macht Steine schwerer.', 'Es baut an einem Tag Berge.'],
    ['Wie schnell gräbt ein Fluss ein tiefes Tal?', 'sehr langsam, über sehr lange Zeit', 'an einem Tag', 'in einer Stunde'],
    ['Wo landet der weggespülte Sand in unserer Wanne?', 'unten am Hügel', 'oben auf dem Hügel', 'in der Luft'],
    ['Was zeigt unser Sandhügel im Kleinen?', 'wie Flüsse Täler formen', 'wie Vulkane ausbrechen', 'wie Schnee entsteht'],
    ['Was passiert, wenn wir mehr Wasser auf einmal gießen?', 'Es spült mehr Sand weg.', 'Es spült weniger Sand weg.', 'Der Hügel wächst.'],
  ]);

  /* ================================================================ Deutsch Klasse 1-3 */
  const L2 = require('../../data/literacy/lit-de-c2-2.js');
  const C3 = require('../../data/literacy/lit-de-c2-3.js');
  const LB = require('../../data/literacy/lit-de-litb.js');
  const rot = (a, k) => a.slice(k).concat(a.slice(0, k));
  // de1-lesen-ueben: question words; beginning, middle and end of a story
  reg('G1-374', [
    ['Welches Fragewort passt? „… wohnt in dem Haus? – Oma Lotte.“', 'Wer', 'Wo', 'Was'],
    ['Welches Fragewort passt? „… liegt auf dem Tisch? – Ein Buch.“', 'Was', 'Wer', 'Wo'],
    ['Welches Fragewort passt? „… ist die Katze? – Unter dem Bett.“', 'Wo', 'Wer', 'Was'],
    ['Welches Fragewort passt? „… spielt mit dem Ball? – Tom.“', 'Wer', 'Wo', 'Was'],
    ['Welches Fragewort passt? „… isst du gern? – Nudeln.“', 'Was', 'Wo', 'Wer'],
    ['Welches Fragewort passt? „… schwimmt die Ente? – Auf dem Teich.“', 'Wo', 'Was', 'Wer'],
    ['Welches Fragewort passt? „… hat heute Geburtstag? – Lina.“', 'Wer', 'Was', 'Wo'],
    ['Welches Fragewort passt? „… schläft der Hund? – In seinem Korb.“', 'Wo', 'Wer', 'Was'],
    ['Die Frage heißt: „Wo ist mein Ball?“ Welche Antwort passt?', 'Im Garten.', 'Mein Bruder.', 'Ein Apfel.'],
    ['Die Frage heißt: „Wer hat das Bild gemalt?“ Welche Antwort passt?', 'Mia.', 'An der Wand.', 'Ein Haus.'],
  ]);
  const STORY = [
    ['Ben pflanzt einen Samen in einen Topf.', 'Jeden Tag gießt er die Erde.', 'Bald wächst eine kleine Blume.'],
    ['Lea findet eine kleine Katze im Regen.', 'Sie trägt sie ins Haus und gibt ihr Milch.', 'Die Katze schläft warm auf dem Sofa.'],
    ['Opa und Tim backen einen Kuchen.', 'Der Kuchen backt im Ofen.', 'Am Nachmittag essen alle Kuchen.'],
    ['Mia baut einen großen Turm aus Klötzen.', 'Der Hund rennt gegen den Turm.', 'Alle Klötze fallen um.'],
    ['Es schneit die ganze Nacht.', 'Am Morgen rollen die Kinder große Kugeln.', 'Im Garten steht ein Schneemann.'],
    ['Ali verliert im Park seinen Ball.', 'Er sucht unter jedem Busch.', 'Hinter der Bank findet er den Ball wieder.'],
  ];
  reg('G1-401', STORY.flatMap((s, i) => {
    const t = rot(s, 1).join(' ');
    return [[`Lies die Sätze: „${t}“ Was passiert am Anfang?`, s[0], s[1], s[2]], [`Lies die Sätze: „${rot(s, 2).join(' ')}“ Was passiert am Ende?`, s[2], s[0], s[1]]];
  }));
  // de2-richtig-schreiben: -el, -er, -en; the r you hardly hear; the dictionary
  const ENDS = [['Löff', 'el'], ['Es', 'el'], ['Vog', 'el'], ['Apf', 'el'], ['Nad', 'el'], ['Taf', 'el'], ['Schüss', 'el'], ['Eim', 'er'], ['Fenst', 'er'], ['Koff', 'er'], ['Kuch', 'en'], ['Wag', 'en'], ['Bes', 'en'], ['Kiss', 'en'], ['Gart', 'en']];
  reg('G2-891', ENDS.map(([w, e]) => ({ q: 'Welche Endung fehlt? Sprich das Wort deutlich.', s: w + ' …', right: '-' + e, wrong: ['el', 'er', 'en'].filter((x) => x !== e).map((x) => '-' + x) })));
  reg('G2-984', [
    ...L2.ER_A.map(([w, e, pic]) => ({ q: 'Sprich das Wort. Wie wird es am Ende geschrieben?', f: pic, right: w + e, wrong: [w + (e === 'er' ? 'a' : 'er')] })),
    ...L2.MID_R.map(([w, pic]) => ({ q: 'Hörst du das r? Welches Wort ist richtig geschrieben?', f: pic, right: w, wrong: [w.replace('r', ''), w.replace('r', 'a')] })),
  ]);
  const ORDER3 = [['Apfel', 'Birne', 'Kirsche'], ['Hund', 'Maus', 'Pferd'], ['Ball', 'Drachen', 'Puppe'], ['Eis', 'Kuchen', 'Torte'], ['Garten', 'Haus', 'Wald'], ['Bus', 'Fahrrad', 'Zug'], ['Affe', 'Löwe', 'Zebra'], ['Rose', 'Tulpe', 'Veilchen']];
  const BASE = [['läuft', 'laufen', ['läufen', 'lauft']], ['Hunde', 'Hund', ['Hunden', 'Hundes']], ['Bäume', 'Baum', ['Bäum', 'Baume']], ['schläft', 'schlafen', ['schläfen', 'schlaft']], ['Häuser', 'Haus', ['Häus', 'Hauser']], ['gibt', 'geben', ['giben', 'gebt']], ['Mäuse', 'Maus', ['Mäus', 'Mause']]];
  reg('G2-890', [
    ...ORDER3.map((o, i) => ({ q: 'Welches Wort steht im Wörterbuch zuerst?', s: rot(o, (i % 2) + 1).join(' – '), right: o[0], wrong: [o[1], o[2]] })),
    ...BASE.map(([w, b, wr]) => [`Unter welchem Wort findest du „${w}“ im Wörterbuch?`, b, wr[0], wr[1]]),
  ]);
  // de3-rechtschreibung-trainieren
  reg('G3-448', C3.LENGTHEN.filter((x) => !(x[0] === 'Ta_' && x[3] === 'D') && !C3.REAL_ERR.includes(x[0].replace('_', x[4] || C3.PAIR[x[1]]))).map((x) => ({ q: 'Welcher Buchstabe gehört in die Lücke? Verlängere das Wort.', s: x[0].replace('_', ' … '), right: x[1], wrong: [x[4] || C3.PAIR[x[1]]] })));
  reg('G3-447', [
    ...C3.DOUBLE_GAP.map((x) => ({ q: 'Kurzer oder langer Vokal? Was gehört in die Lücke?', s: x[0].replace('_', ' … '), right: x[1], wrong: [x[2]] })),
    ...C3.IE_GAP.map((x) => ({ q: 'Hörst du ein langes i oder ein kurzes i? Was gehört in die Lücke?', s: x[0].replace('_', ' … '), right: x[1], wrong: [x[2]] })),
    ...C3.VOWEL_PAIRS.flatMap((v) => v.s.map(([t, k]) => ({ q: 'Welches Wort passt in den Satz?', s: t.replace('___', '…'), right: v.p[k], wrong: [v.p[1 - k]] }))),
  ]);
  reg('G3-446', [
    ...C3.FAMILIES.map((f, i) => [`Welches Wort gehört NICHT zur Wortfamilie „${f.stem}“?`, f.odd, f.fam[i % 4], f.fam[(i + 2) % 4]]),
    ...C3.UMLAUT.map((x) => ({ q: `Denk an das verwandte Wort „${x[2]}“. Was gehört in die Lücke?`, s: x[0].replace('_', ' … '), right: x[1], wrong: [x[1] === 'ä' ? 'e' : 'eu'] })),
  ]);
  const hyph = (w) => {
    const i = w.indexOf('-'), p = w.replace('-', ''), alt = [i - 1, i + 1].filter((k) => k > 0 && k < p.length - 0).map((k) => p.slice(0, k) + '-' + p.slice(k));
    return { q: 'Wie trennst du das Wort richtig am Zeilenende?', s: p, right: w, wrong: alt.filter((a) => a !== w).slice(0, 2) };
  };
  reg('G3-445', [...C3.HYPH2, ...C3.HYPH_CK].map(hyph).filter((x) => x.wrong.length === 2));
  reg('G3-444', [
    ...C3.COPY_STEPS.slice(1).map((s, i) => [`Beim Abschreiben: Was machst du nach „${C3.COPY_STEPS[i]}“?`, s, ...C3.COPY_STEPS.filter((x, j) => j !== i + 1 && j !== i).slice(-2)]),
    ...Object.entries(C3.COPY_ERR).filter(([r, w]) => r !== 'frische' && w.toLowerCase() !== r.toLowerCase().slice(0, -1)).map(([r, w]) => ({ q: 'Ein Kind schreibt den Satz ab. Welches Wort ist richtig abgeschrieben?', s: C3.COPY_SENT.find((t) => t.split(/[ .,]/).includes(r)), right: r, wrong: [w] })).filter((x, j, all) => x.s && all.findIndex((y) => y.s === x.s) === j).slice(0, 8),
    ...C3.STRATEGY_WORDS3.filter((_, i) => i % 3 === 0).map(([w, k]) => [`Mit welcher Strategie prüfst du das Wort „${w}“?`, C3.STRATEGIES[k], ...Object.keys(C3.STRATEGIES).filter((x) => x !== k).slice(0, 2).map((x) => C3.STRATEGIES[x])]),
  ]);
  // de3-medien-und-quellen
  reg('G2-975', [
    ...L2.WEB.flatMap((p) => p.qs.map((x) => ({ q: x.q, s: `Kinderseite „${p.title}“: ${p.paras.map((a) => a.map((y) => (typeof y === 'string' ? y : y.link)).join('')).join(' ')}`, right: x.r, wrong: x.w }))),
    ...L2.WEB_SAFE.map((x) => ({ q: 'Was machst du?', s: x.q, right: x.r, wrong: x.w })),
  ]);
  reg('G3-469', [
    ...C3.SEARCH_WORDS.map((x) => [`Du willst wissen: „${x.q}“ Welche Suchwörter gibst du in die Kindersuchmaschine ein?`, x.r, x.w[0], x.w[1]]),
    ...C3.HITS.map((h) => [`Du suchst: „${h.q}“ Welcher Treffer hilft dir?`, `${h.ok.t} (${h.ok.site})`, `${h.ad.t} (${h.ad.site})`].concat(h.off ? [`${h.off.t} (${h.off.site})`] : [])).filter((x) => x.length === 4),
  ]);
  reg('G3-468', C3.SOURCES.flatMap((s) => [
    { q: 'Welcher Text ist eine Information, der du trauen kannst?', s: `Frage: ${s.q}`, right: s.info, wrong: [s.ad, s.op] },
    { q: 'Welcher Text ist Werbung?', s: `Frage: ${s.q}`, right: s.ad, wrong: [s.info, s.op] },
  ]));
  reg('G3-467', C3.DEVICES.map((d) => [`${d.q} Was brauchst du dafür?`, C3.DEV_NAME[d.r], C3.DEV_NAME[d.w[0]], C3.DEV_NAME[d.w[1]]]));
  // de3-lernen-und-praesentieren
  const goodL = L2.LEARN.filter((x) => x[1]), badL = L2.LEARN.filter((x) => !x[1]);
  reg('G2-977', [
    ...goodL.map((g, i) => ['Was hilft dir beim Lernen?', g[0], badL[i % badL.length][0], badL[(i + 2) % badL.length][0]]),
    ...L2.TALK.map((x) => [x.q, x.r, x.w[0], x.w[1]]),
  ]);
  const goodF = L2.FEEDBACK.filter((x) => x[1]), badF = L2.FEEDBACK.filter((x) => !x[1]);
  reg('G2-978', [
    ...goodF.map((g, i) => ['Welche Rückmeldung ist fair und hilft?', g[0], badF[i % badF.length][0], badF[(i + 3) % badF.length][0]]),
    ...L2.FB_RULE.map((x) => [x.q, x.r, x.w[0], x.w[1]]),
    ...L2.TEXTS_FB.map((x) => ({ q: 'Welcher Tipp hilft beim Verbessern?', s: x.t, right: x.r, wrong: x.w })),
  ]);
  const goodP = C3.POSTURE.filter((x) => x[1]), badP = C3.POSTURE.filter((x) => !x[1]);
  reg('G3-460', [
    ...goodP.map((g, i) => ['Was hilft dir beim Vortrag?', g[0], badP[i % badP.length][0], badP[(i + 1) % badP.length][0]]),
    ...C3.CUECARDS.map((c) => [`Welche Stichwortkarte passt am besten zum Vortrag über „${c.topic}“?`, c.r, c.w[0], c.w[1]]),
  ]);
  reg('G3-461', [
    ['Bei einer Umfrage fragst du jedes Kind …', 'einmal', 'dreimal', 'gar nicht'],
    ['Wie zeichnest du in der Strichliste die fünfte Stimme?', 'als Querstrich durch die vier Striche', 'als Kreis', 'als großes Kreuz daneben'],
    ['In der Strichliste stehen bei „Comics“ ein Fünferbündel und drei Striche. Wie viele Kinder lesen gern Comics?', '8', '5', '3'],
    ['„Tierbücher“ hat 7 Stimmen, „Comics“ 9, „Märchen“ 4. Was lesen die meisten Kinder gern?', 'Comics', 'Tierbücher', 'Märchen'],
    ['„Abenteuer“ hat 6 Stimmen, „Gedichte“ 2. Wie viele Stimmen hat „Abenteuer“ mehr?', '4', '8', '2'],
    ['Wozu machen wir eine Umfrage zu Leseinteressen?', 'um zu erfahren, was die Klasse gern liest', 'um die Bücher zu zählen', 'um zu bestimmen, wer am besten liest'],
    ['Was zeigt ein Säulendiagramm zur Umfrage?', 'wie viele Stimmen jede Antwort hat', 'wie die Kinder heißen', 'wie alt die Bücher sind'],
  ]);
  // de3-maerchen-fabeln-sagen
  reg('G3-978', LB.FABELN.map((f, i) => {
    const o = LB.FABELN.filter((x) => x !== f && !(LB.FABEL_CLASH[f.id] || []).includes(x.id) && !(LB.FABEL_CLASH[x.id] || []).includes(f.id));
    return [`Welche Lehre hat die Fabel „${f.title}“?`, f.lehre, o[i % o.length].lehre, o[(i + 3) % o.length].lehre];
  }).concat(LB.FABELN.filter((f) => f.fig.length).slice(0, 6).map((f) => [`Wie ist ${/Ameise|maus|Ziege/.test(f.fig[0][0]) ? 'die' : 'der'} ${f.fig[0][0]} in der Fabel „${f.title}“?`, f.fig[0][1], f.fig[0][2][0], f.fig[0][2][1]])));
  reg('G3-979', [
    ...LB.TEXTSORTEN.map((t) => { const o = ['m', 'f', 's'].filter((k) => k !== t.k); return [`Ist „${t.src.replace(/ \(.*\)$/, '')}“ ein Märchen, eine Fabel oder eine Sage?`, LB.SORTE[t.k], LB.SORTE[o[0]], LB.SORTE[o[1]]]; }),
    ...LB.SORTE_MERKMAL.map(([m, k]) => { const o = ['m', 'f', 's'].filter((x) => x !== k); return [`Woran erkennst du diese Textsorte? „${m}“`, LB.SORTE[k], LB.SORTE[o[0]], LB.SORTE[o[1]]]; }),
  ]);
  reg('G3-980', LB.ORT_SATZ.map(([t, o], i) => { const x = LB.ORTE.filter((y) => y !== o); return [`An welchem Ort spielt dieser Satz? „${t}“`, o, x[i % 4], x[(i + 1) % 4]]; }));
  reg('G3-981', [
    ['Was ist ein Autor oder eine Autorin?', 'ein Mensch, der Bücher schreibt', 'ein Mensch, der Bücher verkauft', 'eine Figur im Buch'],
    ['Wer hat „Pippi Langstrumpf“ geschrieben?', 'Astrid Lindgren', 'Paul Maar', 'Otfried Preußler'],
    ['Wer hat „Die kleine Hexe“ geschrieben?', 'Otfried Preußler', 'Kirsten Boie', 'Cornelia Funke'],
    ['Wer hat „Eine Woche voller Samstage“ geschrieben?', 'Paul Maar', 'Astrid Lindgren', 'Ingo Siegner'],
    ['Wer hat „Die Kinder aus dem Möwenweg“ geschrieben?', 'Kirsten Boie', 'Otfried Preußler', 'Paul Maar'],
    ['Wer hat „Kein Keks für Kobolde“ geschrieben?', 'Cornelia Funke', 'Astrid Lindgren', 'Kirsten Boie'],
    ['Welche zwei Bücher sind von derselben Autorin?', '„Pippi Langstrumpf“ und „Wir Kinder aus Bullerbü“', '„Pippi Langstrumpf“ und „Die kleine Hexe“', '„Das kleine Gespenst“ und „Wir Kinder aus Bullerbü“'],
    ['Wie findest du heraus, was typisch für eine Autorin ist?', 'Ich vergleiche zwei ihrer Bücher.', 'Ich lese nur den Titel.', 'Ich zähle die Seiten.'],
  ]);

  /* ================================================================ Mathe Klasse 2 und 3 */
  // de2-zeit-geld-umwandeln
  reg('G2-968', [
    ['Lena und ihr Papa messen denselben Tisch mit ihren Spannen. Wer braucht mehr Spannen?', 'Lena, weil ihre Hand kleiner ist', 'Papa, weil seine Hand größer ist', 'beide gleich viele'],
    ['Tim misst den Teppich mit Fußlängen und kommt auf 8, seine Mama auf 6. Warum?', 'Mamas Fuß ist länger.', 'Der Teppich ist gewachsen.', 'Tim hat sich verzählt, das geht nicht.'],
    ['Warum messen wir mit Zentimetern und Metern statt mit Spannen?', 'Ein Zentimeter ist für alle gleich lang.', 'Spannen gibt es nicht mehr.', 'Zentimeter sind immer kürzer.'],
    ['Zwei Kinder messen den Flur mit Schritten. Wer braucht weniger Schritte?', 'das Kind mit den größeren Schritten', 'das Kind mit den kleineren Schritten', 'beide brauchen gleich viele'],
    ['Womit misst du am besten die Länge eines Heftes?', 'mit dem Lineal', 'mit Schritten', 'mit Fußlängen'],
    ['Womit misst du am besten die Länge des Schulhofs?', 'mit dem Maßband oder mit Schritten', 'mit dem Daumen', 'mit einer Büroklammer'],
    ['Ein Tisch ist 4 Spannen von Mia lang. Wie viele Spannen braucht ein Erwachsener mit größerer Hand ungefähr?', 'weniger als 4', 'mehr als 4', 'genau 4'],
    ['Opa und Lukas messen das Beet mit Schritten. Opa braucht 5 Schritte. Wie viele braucht Lukas mit kleineren Schritten?', 'mehr als 5', 'weniger als 5', 'genau 5'],
    ['Zwei Kinder messen dieselbe Bank mit Stiften. Ein Stift ist lang, einer kurz. Wer braucht mehr Stifte?', 'das Kind mit dem kurzen Stift', 'das Kind mit dem langen Stift', 'beide brauchen gleich viele'],
    ['Beim Messen mit Büroklammern legst du sie …', 'ohne Lücken hintereinander', 'mit großen Lücken', 'übereinander'],
    ['Womit misst du am besten, wie lang ein Radiergummi ist?', 'mit dem Lineal', 'mit dem Maßband für den Schulhof', 'mit Schritten'],
    ['Ein Schrank ist 6 Spannen von Papa breit. Wie viele Spannen braucht Ben mit seiner kleineren Hand ungefähr?', 'mehr als 6', 'weniger als 6', 'genau 6'],
    ['Mama misst das Sofa mit Spannen: 7 Spannen. Wie viele Spannen braucht Emma mit ihrer kleineren Hand ungefähr?', 'mehr als 7', 'weniger als 7', 'genau 7'],
    ['Das Bett ist 9 Fußlängen von Oma lang. Wie viele Fußlängen braucht Paul mit seinen kleineren Füßen ungefähr?', 'mehr als 9', 'weniger als 9', 'genau 9'],
    ['Jonas misst die Tafel mit Spannen: 10 Spannen. Seine Lehrerin hat eine größere Hand. Wie viele Spannen braucht sie ungefähr?', 'weniger als 10', 'mehr als 10', 'genau 10'],
    ['Zwei Kinder messen dasselbe Regal: eins mit Stiften, eins mit Radiergummis. Ein Radiergummi ist kürzer als ein Stift. Wer braucht mehr?', 'das Kind mit den Radiergummis', 'das Kind mit den Stiften', 'beide brauchen gleich viele'],
    ['Zwei Kinder messen denselben Tisch mit dem Maßband. Warum kommen beide auf dieselbe Zahl?', 'Ein Zentimeter ist auf jedem Maßband gleich lang.', 'Die Kinder sind gleich groß.', 'Der Tisch ist ganz neu.'],
  ]);
  reg('G2-969', [
    ['Kann das stimmen? „Eine Tür ist etwa 2 m hoch.“', 'Ja, das kann stimmen.', 'Nein, sie ist etwa 2 cm hoch.', 'Nein, sie ist etwa 20 m hoch.'],
    ['Kann das stimmen? „Ein Bleistift ist etwa 2 m lang.“', 'Nein, eher etwa 17 cm.', 'Ja, das kann stimmen.', 'Nein, eher etwa 20 m.'],
    ['Zähne putzen dauert etwa …', '3 Minuten', '3 Sekunden', '3 Stunden'],
    ['Eine Nacht schlafen dauert etwa …', '10 Stunden', '10 Minuten', '10 Tage'],
    ['Eine Brezel kostet etwa …', '80 ct', '80 €', '8 ct'],
    ['Ein Kinderfahrrad kostet etwa …', '200 €', '2 €', '20 ct'],
    ['Eine Schulstunde dauert …', '45 Minuten', '45 Sekunden', '45 Stunden'],
    ['Ein Klassenzimmer ist etwa … lang.', '8 m', '80 cm', '800 m'],
    ['Ein Lineal ist oft …', '30 cm lang', '30 m lang', '3 mm lang'],
    ['Ein Lied singen dauert etwa …', '3 Minuten', '3 Sekunden', '3 Stunden'],
    ['Ein Ei hart kochen dauert etwa …', '10 Minuten', '10 Sekunden', '10 Stunden'],
    ['Ein Kinderfilm im Kino dauert etwa …', '90 Minuten', '90 Sekunden', '9 Stunden'],
    ['Frühstücken dauert etwa …', '20 Minuten', '20 Sekunden', '20 Tage'],
    ['Ein Kinderbuch kostet etwa …', '10 €', '10 ct', '1000 €'],
    ['Ein Schultisch ist etwa … hoch.', '70 cm', '70 m', '7 mm'],
    ['Die Sommerferien dauern etwa …', '6 Wochen', '6 Minuten', '6 Stunden'],
    ['Eine Kugel Eis kostet etwa …', '1 € 50 ct', '150 €', '15 ct'],
    ['Eine Fahrt mit dem Bus zur Schule dauert etwa …', '15 Minuten', '15 Sekunden', '15 Tage'],
  ]);
  reg('G2-970', [
    ['Wie viele Cent sind ein Euro?', '100 ct', '10 ct', '1000 ct'],
    ['Wie viele Minuten hat eine Stunde?', '60 Minuten', '100 Minuten', '30 Minuten'],
    ['Wie viel sind 2 € 50 ct in Cent?', '250 ct', '25 ct', '2050 ct'],
    ['Wie viel sind 300 ct in Euro?', '3 €', '30 €', '300 €'],
    ['Wie viele Minuten sind eine halbe Stunde?', '30 Minuten', '50 Minuten', '15 Minuten'],
    ['Wie viele Minuten sind 2 Stunden?', '120 Minuten', '200 Minuten', '60 Minuten'],
    ['Wie viel sind 1 € 5 ct in Cent?', '105 ct', '150 ct', '15 ct'],
    ['Wie viele Minuten sind eine Viertelstunde?', '15 Minuten', '25 Minuten', '4 Minuten'],
    ['Wie viel sind 450 ct in Euro und Cent?', '4 € 50 ct', '45 € 0 ct', '40 € 5 ct'],
    ['Wie viel sind 3 € 20 ct in Cent?', '320 ct', '32 ct', '3020 ct'],
    ['Wie viel sind 500 ct in Euro?', '5 €', '50 €', '500 €'],
    ['Wie viele Minuten sind 3 Stunden?', '180 Minuten', '300 Minuten', '90 Minuten'],
    ['Wie viel sind 1 € 70 ct in Cent?', '170 ct', '107 ct', '17 ct'],
    ['Wie viel sind 650 ct in Euro und Cent?', '6 € 50 ct', '65 € 0 ct', '60 € 5 ct'],
    ['Wie viele Minuten sind eine Dreiviertelstunde?', '45 Minuten', '34 Minuten', '75 Minuten'],
    ['Wie viele Minuten sind eineinhalb Stunden?', '90 Minuten', '130 Minuten', '60 Minuten'],
    ['Wie viel sind 2 € 5 ct in Cent?', '205 ct', '250 ct', '25 ct'],
  ]);
  // g3-raum-und-form
  reg('G3-997', [
    ['Eine Figur wird verschoben. Was verändert sich?', 'nur ihr Platz', 'ihre Größe', 'ihre Form'],
    ['Eine Figur wird an einer Linie gespiegelt. Wie sieht das Spiegelbild aus?', 'gleich groß, aber seitenverkehrt', 'doppelt so groß', 'kleiner und gedreht'],
    ['Ein Pfeil zeigt nach rechts. Du drehst ihn eine Vierteldrehung im Uhrzeigersinn. Wohin zeigt er jetzt?', 'nach unten', 'nach oben', 'nach links'],
    ['Ein Pfeil zeigt nach oben. Du drehst ihn eine halbe Drehung. Wohin zeigt er jetzt?', 'nach unten', 'nach rechts', 'nach oben'],
    ['Ein Fries entsteht, wenn ein Muster …', 'immer wieder verschoben wird', 'nur einmal gezeichnet wird', 'zerschnitten wird'],
    ['Mit welchen Formen kannst du eine Fläche ohne Lücken auslegen?', 'mit gleichen Quadraten', 'mit gleichen Kreisen', 'mit gleichen Sternen'],
    ['Ein Pfeil zeigt nach links. Du spiegelst ihn an einer senkrechten Linie. Wohin zeigt das Spiegelbild?', 'nach rechts', 'nach links', 'nach unten'],
    ['Ein Pfeil zeigt nach oben. Du drehst ihn eine Vierteldrehung im Uhrzeigersinn. Wohin zeigt er jetzt?', 'nach rechts', 'nach links', 'nach unten'],
    ['Ein Pfeil zeigt nach unten. Du spiegelst ihn an einer waagerechten Linie. Wohin zeigt das Spiegelbild?', 'nach oben', 'nach unten', 'nach rechts'],
    ['Eine Figur wird gedreht. Was bleibt gleich?', 'ihre Größe und ihre Form', 'die Richtung, in die sie zeigt', 'nichts'],
    ['Welcher Buchstabe sieht im Spiegel an einer senkrechten Linie genauso aus?', 'A', 'F', 'R'],
  ]);
  reg('G3-994', [
    ['Aus wie vielen Quadraten besteht ein Würfelnetz?', '6', '4', '8'],
    ['Auf einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7. Welche Zahl liegt gegenüber der 2?', '5', '4', '6'],
    ['Welche Zahl liegt auf dem Spielwürfel gegenüber der 1?', '6', '2', '5'],
    ['Welche Zahl liegt auf dem Spielwürfel gegenüber der 3?', '4', '6', '1'],
    ['Wie viele Ecken hat ein Würfel?', '8', '6', '12'],
    ['Wie viele Kanten hat ein Würfel?', '12', '8', '6'],
    ['Vier Quadrate liegen in einer Reihe, darüber und darunter je eins an verschiedenen Stellen. Kann das ein Würfelnetz sein?', 'Ja, das kann ein Würfelnetz sein.', 'Nein, ein Würfelnetz hat nur 4 Quadrate.', 'Nein, ein Würfelnetz hat 8 Quadrate.'],
    ['Wie viele Flächen hat ein Würfel?', '6', '4', '8'],
    ['Welche Form haben die Flächen eines Würfels?', 'Quadrate', 'Dreiecke', 'Kreise'],
    ['Welcher Körper kann gut rollen?', 'die Kugel', 'der Würfel', 'der Quader'],
    ['Welche Zahl liegt auf dem Spielwürfel gegenüber der 5?', '2', '3', '6'],
  ]);
  reg('G3-995', [
    ['Ein Rechteck ist 2 Kästchen breit und 3 Kästchen hoch. Du zeichnest es doppelt so groß. Wie breit wird es?', '4 Kästchen', '3 Kästchen', '5 Kästchen'],
    ['Ein Rechteck ist 2 Kästchen breit und 3 Kästchen hoch. Du zeichnest es doppelt so groß. Wie hoch wird es?', '6 Kästchen', '5 Kästchen', '4 Kästchen'],
    ['Ein Quadrat hat 4 Kästchen lange Seiten. Du verkleinerst es auf die Hälfte. Wie lang sind die Seiten jetzt?', '2 Kästchen', '8 Kästchen', '3 Kästchen'],
    ['Beim Vergrößern bleibt die Figur …', 'gleich in der Form', 'gleich groß', 'gleich im Platz'],
    ['Ein Strich ist 3 Kästchen lang. Du zeichnest ihn dreimal so groß. Wie lang wird er?', '9 Kästchen', '6 Kästchen', '12 Kästchen'],
    ['Ein Rechteck ist 6 Kästchen breit und 4 Kästchen hoch. Du verkleinerst es auf die Hälfte. Wie groß wird es?', '3 Kästchen breit und 2 hoch', '3 Kästchen breit und 4 hoch', '6 Kästchen breit und 2 hoch'],
    ['Warum hilft ein Gitter beim Vergrößern?', 'Ich kann jedes Kästchen genau übertragen.', 'Das Bild wird bunter.', 'Ich muss nicht zählen.'],
    ['Ein Quadrat hat 2 Kästchen lange Seiten. Du zeichnest es doppelt so groß. Wie lang sind die Seiten jetzt?', '4 Kästchen', '2 Kästchen', '6 Kästchen'],
    ['Ein Rechteck ist 8 Kästchen breit und 2 Kästchen hoch. Du verkleinerst es auf die Hälfte. Wie breit wird es?', '4 Kästchen', '6 Kästchen', '2 Kästchen'],
    ['Beim Verkleinern auf die Hälfte wird jede Seite …', 'halb so lang', 'doppelt so lang', 'gleich lang'],
    ['Ein Dreieck wird doppelt so groß gezeichnet. Was bleibt gleich?', 'die Form', 'die Länge der Seiten', 'die Größe'],
  ]);
  reg('G3-998', [
    ['Ein Lageplan zeigt einen Ort von …', 'oben', 'der Seite', 'unten'],
    ['Auf dem Plan ist Norden oben. Auf dem Plan ist die Schule über dem Rathaus eingezeichnet. Wo liegt die Schule vom Rathaus aus?', 'im Norden', 'im Süden', 'im Westen'],
    ['Auf dem Plan ist Norden oben. Der Park liegt rechts vom Bahnhof. Wo liegt der Park vom Bahnhof aus?', 'im Osten', 'im Westen', 'im Norden'],
    ['Was erklärt die Legende eines Plans?', 'was die Zeichen bedeuten', 'wie alt der Plan ist', 'wer den Plan gemalt hat'],
    ['Ein Wegeplan sagt: „Geh 2 Kästchen nach oben, dann 3 nach rechts.“ Wie viele Kästchen gehst du insgesamt?', '5', '6', '1'],
    ['Warum ist auf einem Plan alles kleiner gezeichnet als in echt?', 'Damit der ganze Ort auf das Papier passt.', 'Weil die Häuser so klein sind.', 'Damit niemand den Plan lesen kann.'],
    ['Du gehst auf dem Plan vom Rathaus nach links. In welche Himmelsrichtung gehst du, wenn Norden oben ist?', 'nach Westen', 'nach Osten', 'nach Süden'],
    ['Auf dem Plan ist Norden oben. Die Kirche ist unter dem Markt eingezeichnet. Wo liegt die Kirche vom Markt aus?', 'im Süden', 'im Norden', 'im Osten'],
    ['Ein Wegeplan sagt: „Geh 4 Kästchen nach rechts, dann 2 nach unten.“ Wie viele Kästchen gehst du insgesamt?', '6', '8', '2'],
    ['Ein Wegeplan sagt: „Geh 1 Kästchen nach unten, dann 4 nach rechts.“ Wie viele Kästchen gehst du insgesamt?', '5', '3', '4'],
    ['Ein Wegeplan sagt: „Geh 3 Kästchen nach oben, dann 3 nach links.“ Wie viele Kästchen gehst du insgesamt?', '6', '9', '3'],
    ['Was zeigt dir die Windrose auf einem Plan?', 'die Himmelsrichtungen', 'wie warm es ist', 'wie spät es ist'],
    ['Auf dem Plan ist Norden oben. Der See liegt links von der Schule. Wo liegt der See von der Schule aus?', 'im Westen', 'im Osten', 'im Süden'],
  ]);

  /* ================================================================ G5b (2026-12-20): the types the first pass left without cards */
  // de1-su-gefuehle-und-hilfe (lessons 5-9)
  reg('G1-841', [
    ['Für manche Medikamente schreibt die Ärztin etwas auf. Wie heißt das?', 'ein Rezept', 'ein Zeugnis', 'eine Postkarte'],
    ['Wo bekommt man ein Medikament mit Rezept?', 'in der Apotheke', 'im Spielzeugladen', 'am Kiosk'],
    ['Von wem nimmst du ein Medikament?', 'von meinen Eltern', 'von einem Freund', 'von einem fremden Menschen'],
    ['Unter der Spüle steht eine Flasche mit Putzmittel. Was machst du?', 'Ich lasse sie stehen und sage es einem Erwachsenen.', 'Ich rieche daran.', 'Ich probiere einen Schluck.'],
    ['Auf dem Tisch liegen bunte Tabletten. Sie sehen aus wie Bonbons. Was machst du?', 'Ich esse keine und sage es einem Erwachsenen.', 'Ich esse eine.', 'Ich teile sie mit meiner Schwester.'],
    ['Was schadet deinem Körper?', 'Zigaretten und Alkohol', 'Wasser und Obst', 'Schlaf und Bewegung'],
    ['Deine Freundin will dir eine von ihren Halstabletten geben. Was sagst du?', 'Nein danke, ich nehme nur meine eigenen Medikamente.', 'Ja, gern, gib mir eine.', 'Gib mir lieber zwei.'],
  ]);
  reg('G1-950', [
    ['Was lernst du auswendig, damit du Hilfe bekommst?', 'die Telefonnummer meiner Eltern', 'die Farbe unseres Autos', 'den Geburtstag meiner Lehrerin'],
    ['Eine Telefonnummer hat zwei Teile. Welche?', 'die Vorwahl und die Rufnummer', 'die Straße und die Hausnummer', 'den Tag und den Monat'],
    ['Welches ist eine Telefonnummer?', '030 23125 456', 'Lindenstraße 12', '5. Mai 2019'],
    ['Du hast dich im Kaufhaus verlaufen. Wem sagst du die Nummer deiner Eltern?', 'der Verkäuferin an der Kasse', 'einem Kind, das vorbeiläuft', 'niemandem'],
    ['Ein fremder Mann auf der Straße fragt nach der Telefonnummer deiner Eltern. Was machst du?', 'Ich sage sie ihm nicht und gehe weg.', 'Ich sage sie ihm laut.', 'Ich schreibe sie ihm auf einen Zettel.'],
    ['Wie lernst du die Nummer gut?', 'Ich übe sie jeden Tag.', 'Ich höre sie einmal.', 'Ich sage sie nur am Geburtstag.'],
  ]);
  reg('G1-652', [
    ['Dein Freund will vor dem Mittagessen die Hände nicht waschen. Was sagst du freundlich?', 'Komm, wir waschen vor dem Essen die Hände!', 'Iih, deine Hände sind schmutzig!', 'Egal, wasch sie nicht.'],
    ['Ein Kind sitzt in der Pause allein. Wie hilfst du ihm, sich zu bewegen?', 'Ich frage: „Willst du mit uns Ball spielen?“', 'Ich lasse es allein sitzen.', 'Ich sage den anderen, dass es nicht mitspielen darf.'],
    ['Es ist heiß, und deine Freundin steht in der prallen Sonne. Wie erinnerst du sie freundlich?', '„Setz dich doch zu mir in den Schatten!“', '„Komm sofort raus aus der Sonne!“', '„Lauf noch ein bisschen in der Sonne!“'],
    ['Dein Freund ist hingefallen und hat sich wehgetan. Was machst du?', 'Ich hole einen Erwachsenen.', 'Ich lache.', 'Ich spiele weiter.'],
    ['Wie klingt eine gute Erinnerung an einen Freund?', 'freundlich', 'laut und herrisch', 'gemein'],
    ['Dein Freund hat nach dem Rennen Durst. Woran erinnerst du ihn?', 'Wasser zu trinken', 'noch mehr zu rennen', 'Süßigkeiten zu essen'],
  ]);
  reg('G1-958', [
    { q: 'Wie benutzt du dieses Medium?', f: 'classroom/book=Buch', right: 'zum Lesen auf Papier', wrong: ['zum Hören', 'mit Bildschirm'] },
    { q: 'Wie benutzt du dieses Medium?', f: 'around the house/television=Fernseher', right: 'mit Bildschirm', wrong: ['zum Hören', 'zum Lesen auf Papier'] },
    { q: 'Wie benutzt du dieses Medium?', f: 'post office/letter=Brief', right: 'zum Lesen auf Papier', wrong: ['zum Hören', 'mit Bildschirm'] },
    { q: 'Wie benutzt du dieses Medium?', f: { art: 'radio', w: 'Radio' }, right: 'zum Hören', wrong: ['zum Lesen auf Papier', 'mit Bildschirm'] },
    { q: 'Welches Medium ist zum Hören?', pics: [{ art: 'hoerspiel', w: 'Hörspiel' }, 'classroom/book=Buch', 'post office/letter=Brief'] },
    { q: 'Welches Medium hat einen Bildschirm?', pics: ['classroom/tablet=Tablet', 'classroom/book=Buch', 'post office/letter=Brief'] },
    ['Was bringen uns Medien?', 'Geschichten, Musik und Nachrichten', 'Essen und Trinken', 'Wärme und Licht'],
  ]);
  reg('G1-896', [
    ['Eine Nachricht im Spiel macht dir Angst. Was tust du zuerst?', 'Ich höre auf und antworte nicht.', 'Ich antworte sofort.', 'Ich spiele weiter.'],
    ['Etwas im Internet macht dir Angst. Zu wem gehst du?', 'zu einem Erwachsenen, dem ich vertraue', 'zu einem Fremden im Chat', 'zu niemandem'],
    ['Du holst dir Hilfe bei einem Erwachsenen. Was zeigst du ihm?', 'den Bildschirm', 'meine Brotdose', 'meine Schuhe'],
    ['Jemand im Internet schreibt: „Sag es niemandem.“ Was machst du?', 'Ich sage es einem Erwachsenen, dem ich vertraue.', 'Ich behalte es als Geheimnis.', 'Ich schicke ihm ein Foto von mir.'],
    ['Kinder in einem Chat beschimpfen dich. Was machst du?', 'Ich höre auf, zeige es einem Erwachsenen und erzähle es.', 'Ich schimpfe zurück.', 'Ich lese jede gemeine Nachricht weiter.'],
    ['Ein Spieler, den du nicht kennst, fragt nach deiner Adresse. Was machst du?', 'Ich sage es einem Erwachsenen.', 'Ich schreibe sie ihm.', 'Ich frage einen Freund, ob er sie schreibt.'],
  ]);
  // de1-su-schule-und-umgebung (lessons 3, 6)
  reg('G1-778', [
    ['Ihr macht einen Rundgang um die Schule. Wo geht ihr?', 'auf dem Gehweg', 'mitten auf der Straße', 'auf dem Radweg'],
    ['Wo geht ihr auf dem Rundgang über die Straße?', 'am Zebrastreifen oder an der Ampel', 'zwischen zwei parkenden Autos', 'gleich hinter einer Kurve'],
    ['Was ist auf dem Rundgang wichtig?', 'bei der Gruppe bleiben', 'allein vorauslaufen', 'fremde Hunde streicheln'],
    ['Ihr dürft auf dem Rundgang fotografieren. Was fotografierst du nicht?', 'fremde Menschen', 'die Brücke', 'den Spielplatz'],
    ['Ihr seht auf dem Rundgang einen Bach. Wie kommt ihr trocken auf die andere Seite?', 'über die Brücke', 'mit der Schaukel', 'quer über das Feld'],
    ['Was ist ein Feld?', 'Land, auf dem Bauern etwas anbauen', 'ein Platz mit Schaukel und Rutsche', 'ein Weg über einen Fluss'],
  ]);
  reg('G1-854', [
    ['Ist ein Berg eine Landschaft, ein Gewässer oder Wetter?', 'eine Landschaft', 'ein Gewässer', 'Wetter'],
    ['Ist ein Fluss eine Landschaft, ein Gewässer oder Wetter?', 'ein Gewässer', 'eine Landschaft', 'Wetter'],
    ['Ist ein Gewitter eine Landschaft, ein Gewässer oder Wetter?', 'Wetter', 'eine Landschaft', 'ein Gewässer'],
    ['Ist ein Tal eine Landschaft, ein Gewässer oder Wetter?', 'eine Landschaft', 'ein Gewässer', 'Wetter'],
    ['Menschen fällen Bäume und bauen aus dem Holz Häuser. Was ist das Holz?', 'etwas aus der Natur, das wir nutzen', 'eine Landschaft', 'Wetter'],
    ['Eine Insel ist Land, …', 'um das überall Wasser ist', 'um das überall Berge sind', 'auf dem immer Schnee liegt'],
    ['Was ist Wetter?', 'wie die Luft draußen heute ist', 'wie hoch ein Berg ist', 'wie tief ein See ist'],
  ]);
  // de1-su-hoeren-und-schall (lesson 5)
  reg('G2-859', [
    ['Welches Geräusch ist laut?', 'ein Feueralarm', 'Flüstern', 'eine schnurrende Katze'],
    ['Welches Geräusch ist leise?', 'Flüstern', 'eine Autohupe', 'die Schulklingel'],
    ['Warum ist ein Feueralarm laut?', 'damit alle ihn hören und schnell hinausgehen', 'damit alle weiterschlafen', 'damit er niemanden stört'],
    ['Warum flüstern wir in der Bücherei?', 'damit wir andere nicht stören', 'damit die Bücher trocken bleiben', 'damit uns alle hören'],
    ['Warum hat ein Krankenwagen ein lautes Martinshorn?', 'damit die Autos ihm Platz machen', 'damit er langsamer fahren kann', 'damit die Menschen einschlafen'],
    ['Ein leises Schlaflied hilft …', 'einem Baby beim Einschlafen', 'einem Hund, von weit weg zu kommen', 'einem Baby beim Aufwachen'],
  ]);
  // de1-su-licht-und-spiegel (lesson 5)
  reg('G1-870', [
    ['Was hilft Schiffen, nachts die Küste zu sehen?', 'ein Leuchtturm', 'eine Türklingel', 'ein Briefkasten'],
    ['Eine Leselampe hilft dir, …', 'die Seite zu sehen', 'Musik zu hören', 'trocken zu bleiben'],
    ['Ein Rückstrahler am Fahrrad hilft den Autofahrern, …', 'das Fahrrad im Dunkeln zu sehen', 'schneller zu fahren', 'einen Parkplatz zu finden'],
    ['Eine Ampel zeigt den Autos, …', 'wann sie halten und wann sie fahren', 'wo es Benzin gibt', 'wann sie schlafen sollen'],
    ['Warum hat ein Feuerwehrauto ein Blaulicht?', 'damit die anderen Autos Platz machen', 'damit es schön aussieht', 'damit es im Auto warm ist'],
    ['Früher hatten die Menschen Kerzen als Licht. Wie hat das elektrische Licht geholfen?', 'Die Menschen konnten nachts gut sehen.', 'Die Menschen brauchten mehr Kerzen.', 'Die Nächte wurden viel kürzer.'],
  ]);
  // de1-su-winterzeit (lessons 3, 4)
  reg('G1-772', [
    ['Welches Tier hat Hufe aus zwei Teilen?', 'das Reh', 'der Fuchs', 'das Eichhörnchen'],
    ['Bei welchem Tier landen die großen Hinterpfoten vor den kleinen Vorderpfoten?', 'beim Hasen', 'beim Reh', 'bei der Krähe'],
    ['Welches Tier hat drei Zehen nach vorn und eine nach hinten?', 'die Krähe', 'der Hund', 'der Hase'],
    ['Die Pfotenabdrücke liegen in einer geraden Reihe wie an einer Schnur. Wer war das?', 'der Fuchs', 'der Hase', 'die Krähe'],
    ['Was verrät dir eine Spur im Schnee?', 'welches Tier hier gelaufen ist', 'wie das Tier heißt', 'was das Tier gestern gefressen hat'],
    ['Warum siehst du Tierspuren im Schnee so gut?', 'Die Pfoten drücken sich in den weichen Schnee.', 'Die Tiere malen sie mit Farbe.', 'Der Schnee leuchtet im Dunkeln.'],
  ]);
  reg('G1-363', [
    { q: 'An welchem Tag brauchst du einen Regenschirm?', s: 'Wetterbericht: Montag Sonne, Dienstag Regen, Mittwoch Wind.', right: 'am Dienstag', wrong: ['am Montag', 'am Mittwoch'] },
    { q: 'An welchem Tag ist es windig?', s: 'Wetterbericht: Montag Regen, Dienstag Schnee, Mittwoch Wind.', right: 'am Mittwoch', wrong: ['am Montag', 'am Dienstag'] },
    { q: 'An welchem Tag fällt Schnee?', s: 'Wetterbericht: Donnerstag Schnee, Freitag Sonne, Samstag Regen.', right: 'am Donnerstag', wrong: ['am Freitag', 'am Samstag'] },
    { q: 'An welchem Tag brauchst du eine Sonnenbrille?', s: 'Wetterbericht: Montag Regen, Dienstag Gewitter, Mittwoch Sonne.', right: 'am Mittwoch', wrong: ['am Montag', 'am Dienstag'] },
    { q: 'An welchem Tag bleibt ihr wegen des Gewitters lieber drinnen?', s: 'Wetterbericht: Donnerstag Wind, Freitag Gewitter, Samstag Sonne.', right: 'am Freitag', wrong: ['am Donnerstag', 'am Samstag'] },
    { q: 'An wie vielen Tagen regnet es?', s: 'Wetterbericht: Montag Regen, Dienstag Sonne, Mittwoch Regen, Donnerstag Wind.', right: 'an 2 Tagen', wrong: ['an 1 Tag', 'an 3 Tagen'] },
  ]);
  // de1-su-sonne-mond-sterne (lessons 1, 5)
  reg('G1-391', [
    ['Nach dem Neumond wird der helle Teil des Mondes jeden Abend …', 'größer', 'kleiner', 'gar nicht anders'],
    ['Was kommt zwischen Neumond und Vollmond?', 'das erste Viertel', 'das letzte Viertel', 'noch ein Neumond'],
    ['Was kommt zwischen Vollmond und Neumond?', 'das letzte Viertel', 'das erste Viertel', 'noch ein Vollmond'],
    ['Der Mond nimmt zu. Welche dieser Formen kommt bald?', 'der Vollmond', 'der Neumond', 'das letzte Viertel'],
    ['Der Mond nimmt ab. Welche dieser Formen kommt bald?', 'der Neumond', 'der Vollmond', 'das erste Viertel'],
    ['Welche Reihe ist richtig?', 'Neumond, erstes Viertel, Vollmond, letztes Viertel', 'Neumond, Vollmond, erstes Viertel, letztes Viertel', 'Vollmond, Neumond, letztes Viertel, erstes Viertel'],
  ]);
  reg('G1-868', [
    ['Ein Modell von Sonne und Erde ist …', 'viel kleiner als das Echte', 'genauso groß wie das Echte', 'heißer als die echte Sonne'],
    ['Was ist gut an einem Modell vom Himmel?', 'Man sieht alles auf einmal.', 'Es ist so groß wie der Himmel.', 'Es ist so heiß wie die Sonne.'],
    ['Im Modell ist ein Ball die Erde und eine Lampe die Sonne. Die Lampe ist …', 'nicht so heiß wie die Sonne', 'heißer als die Sonne', 'die echte Sonne'],
    ['Ein Modell zeigt etwas Echtes …', 'kleiner oder einfacher', 'genau in echter Größe', 'lauter'],
    ['Warum benutzen wir ein Modell von Sonne, Erde und Mond?', 'Die echten sind zu groß und zu weit weg.', 'Die echten sind sehr klein.', 'Die echten sind im Klassenzimmer.'],
    ['Ein Globus ist ein Modell der Erde. Was kann er zeigen?', 'wo Land und Meere sind', 'wie heiß die Sonne heute ist', 'wie das Wetter morgen wird'],
  ]);
  // de1-su-tiere-pflanzen-wachsen (lessons 1, 2, 6)
  reg('G1-377', [
    ['Wohin legt ein Schmetterling seine Eier?', 'auf ein Blatt', 'ins Wasser', 'in ein Vogelnest'],
    ['Was frisst die Raupe?', 'Blätter', 'Fleisch', 'Steine'],
    ['Die Raupe wird immer dicker. Warum?', 'Sie frisst sehr viel.', 'Sie schläft den ganzen Tag.', 'Sie trinkt viel Regenwasser.'],
    ['Was kommt aus der Puppe heraus?', 'ein Schmetterling', 'eine Raupe', 'ein Ei'],
    ['Was kommt im Leben eines Schmetterlings zuerst?', 'das Ei', 'die Raupe', 'die Puppe'],
    ['Welche Reihe ist richtig?', 'Ei, Raupe, Puppe, Schmetterling', 'Raupe, Ei, Schmetterling, Puppe', 'Ei, Puppe, Raupe, Schmetterling'],
  ]);
  reg('G1-389', [
    ['Wohin legt die Froschmutter ihre Eier?', 'ins Wasser', 'auf einen Baum', 'in den Sand'],
    ['Was schlüpft aus einem Froschei?', 'eine Kaulquappe', 'ein kleiner Frosch', 'eine Raupe'],
    ['Was wächst einer Kaulquappe zuerst?', 'die Hinterbeine', 'die Vorderbeine', 'Flügel'],
    ['Was verschwindet, wenn aus der Kaulquappe ein Frosch wird?', 'der Schwanz', 'die Beine', 'die Augen'],
    ['Wo lebt eine Kaulquappe?', 'im Wasser', 'auf einer Wiese', 'in einem Baum'],
    ['Welche Reihe ist richtig?', 'Ei, Kaulquappe, Kaulquappe mit Beinen, Frosch', 'Kaulquappe, Ei, Frosch, Kaulquappe mit Beinen', 'Ei, Frosch, Kaulquappe, Kaulquappe mit Beinen'],
  ]);
  reg('G1-641', [
    ['Was haben die Bohnenkeimlinge wie die große Bohnenpflanze?', 'die gleiche Blattform', 'die gleiche Größe', 'schon Bohnen'],
    ['Sind alle Bohnenkeimlinge genau gleich?', 'Nein, manche sind größer oder haben mehr Blätter.', 'Ja, jeder Keimling ist genau gleich.', 'Nein, aus manchen wird eine Erbse.'],
    ['Ein Keimling ist …', 'eine junge Pflanze', 'ein großer Baum', 'eine Samentüte'],
    ['Was ist bei einem Keimling anders als bei der großen Pflanze?', 'Er ist kleiner.', 'Er ist eine andere Pflanzenart.', 'Er hat eine andere Blattform.'],
    ['Was wird aus einem Bohnenkeimling?', 'eine Bohnenpflanze', 'eine Erbsenpflanze', 'eine Eiche'],
    ['Junge Pflanzen sehen aus wie ihre Elternpflanze, …', 'aber nicht genau gleich', 'und zwar genau gleich', 'aber nie ähnlich'],
  ]);
  /* ---------------------------------------------------------------- Klasse 2 Sachunterricht */
  const Yg = (q, yn) => ({ q, yn });
  // de2-su-schwimmen-und-sinken (lessons 1, 2, 3, 5)
  reg('G1-399', [
    { q: 'Was schwimmt oben?', pics: ['camping/pinecone=Tannenzapfen', 'tools/nail=Nagel', 'camping/rock=Stein'] },
    { q: 'Was geht unter?', pics: ['tools/hammer=Hammer', 'fruits/apple=Apfel', 'easter/feather=Feder'] },
    { q: 'Was schwimmt oben?', pics: ['fruits/lemon=Zitrone', 'vegetables/potato=Kartoffel', 'tools/bolt=Schraube'] },
    { q: 'Was geht unter?', pics: ['classroom/scissors=Schere', 'classroom/pencil=Bleistift', 'miscellaneous/leaf=Blatt'] },
    ['Du vermutest: „Die Schraube schwimmt.“ Im Versuch geht sie unter. Was schreibst du auf?', 'Meine Vermutung war falsch.', 'Der Versuch war falsch.', 'Die Schraube schwimmt doch.'],
    ['Warum testen wir nach der Vermutung im Wasser?', 'um zu sehen, ob die Vermutung stimmt', 'damit die Dinge nass werden', 'weil Vermutungen immer stimmen'],
  ]);
  reg('G1-408', [
    ['Der Holzklotz ist schwerer als die Schere. Was passiert im Wasser?', 'Der Holzklotz schwimmt, die Schere geht unter.', 'Der Holzklotz geht unter, die Schere schwimmt.', 'Beide gehen unter.'],
    ['Die Feder ist leichter als die Schraube. Was passiert im Wasser?', 'Die Feder schwimmt, die Schraube geht unter.', 'Die Feder geht unter, die Schraube schwimmt.', 'Beide schwimmen.'],
    ['Auf der Balkenwaage geht die Seite mit dem Hammer nach unten. Was heißt das?', 'Der Hammer ist schwerer.', 'Der Hammer ist leichter.', 'Der Hammer schwimmt.'],
    ['Ein Apfel und eine Kartoffel sind fast gleich schwer. Was passiert im Wasser?', 'Der Apfel schwimmt, die Kartoffel geht unter.', 'Beide schwimmen.', 'Beide gehen unter.'],
    ['Der Ball ist größer als die Schraube. Was passiert im Wasser?', 'Der Ball schwimmt, die Schraube geht unter.', 'Der Ball geht unter, die Schraube schwimmt.', 'Beide gehen unter.'],
    ['Was zeigt dir die Balkenwaage?', 'welches Ding schwerer ist', 'welches Ding schwimmt', 'welches Ding nass ist'],
  ]);
  reg('G2-383', [
    Yg('Ein schwerer Kürbis schwimmt. Stimmt das?', true),
    Yg('Ein kleiner Nagel geht unter. Stimmt das?', true),
    Yg('Manche leichten Dinge gehen unter. Stimmt das?', true),
    Yg('Eine Kartoffel schwimmt. Stimmt das?', false),
    Yg('Ein Ball voller Luft geht unter. Stimmt das?', false),
    Yg('Alle schweren Dinge gehen unter. Stimmt das?', false),
    Yg('Große Dinge gehen immer unter. Stimmt das?', false),
  ]);
  const FL = C2.FLOSS_TF;
  reg('G2-909', [
    Yg(FL[0][0] + ' Ist der Test so fair?', FL[0][1]),
    Yg(FL[1][0] + ' Ist der Test so fair?', FL[1][1]),
    Yg(FL[3][0] + ' Ist der Test so fair?', FL[3][1]),
    { q: 'Welches Floß trägt die meisten Münzen?', s: 'Gruppe Rot: 12 Münzen. Gruppe Blau: 18 Münzen. Gruppe Grün: 9 Münzen.', right: 'das Floß der Gruppe Blau', wrong: ['das Floß der Gruppe Rot', 'das Floß der Gruppe Grün'] },
    { q: 'Wie viele Münzen trägt das Floß der Gruppe Rot mehr als das Floß der Gruppe Grün?', s: 'Gruppe Rot: 12 Münzen. Gruppe Blau: 18 Münzen. Gruppe Grün: 9 Münzen.', right: '3', wrong: ['21', '12'] },
    ['Wann ist ein Floß-Test fair?', 'wenn nur das Floß anders ist und alles andere gleich bleibt', 'wenn jede Gruppe andere Münzen nimmt', 'wenn jede Gruppe in einem anderen Wasser testet'],
  ]);
  // de2-su-warm-und-kalt (lessons 1, 5)
  const TT = C2.TEMP_TF;
  reg('G2-902', [
    Yg(TT[0][0] + ' Stimmt das?', TT[0][1]),
    Yg(TT[1][0] + ' Stimmt das?', TT[1][1]),
    Yg(TT[2][0] + ' Stimmt das?', TT[2][1]),
    Yg(TT[3][0] + ' Stimmt das?', TT[3][1]),
    ['Wie warm ist es ungefähr in unserem Klassenzimmer?', '20 °C', '0 °C', '100 °C'],
    ['Bei wie viel Grad kocht Wasser?', '100 °C', '37 °C', '20 °C'],
    ['Welche Temperatur ist am kältesten?', '−5 °C', '0 °C', '5 °C'],
  ]);
  reg('G1-873', [
    ['Welches Gerät nutzt Wärme?', 'der Toaster', 'der Kühlschrank', 'der Ventilator'],
    ['Wobei hilft die Wärme im Wäschetrockner?', 'Sie trocknet die Wäsche.', 'Sie kühlt die Wäsche.', 'Sie macht die Wäsche bunt.'],
    ['Wobei hilft die Wärme der Heizung?', 'Sie wärmt im Winter die Wohnung.', 'Sie kocht die Nudeln.', 'Sie glättet die Kleidung.'],
    ['Wozu benutzen Erwachsene ein Bügeleisen?', 'um Kleidung zu glätten', 'um Wasser zu kochen', 'um Essen zu kühlen'],
    ['Welches Gerät bringt Wasser zum Kochen?', 'der Wasserkocher', 'der Kühlschrank', 'der Mixer'],
    ['Wie benutzen Kinder Geräte, die heiß werden?', 'nur zusammen mit einem Erwachsenen', 'ganz allein, wann sie wollen', 'heimlich, wenn keiner zusieht'],
  ]);
  // de2-su-gesund-bleiben (lessons 3, 5)
  reg('G2-904', [
    ['Ali hat beim Kauen Zahnschmerzen. Wer hilft ihm am besten?', 'der Zahnarzt', 'der Kinderarzt', 'die Eltern zu Hause'],
    ['Tom muss geimpft werden. Wer hilft ihm am besten?', 'der Kinderarzt', 'der Zahnarzt', 'die Eltern zu Hause'],
    ['Paul ist hingefallen. An seinem Schneidezahn fehlt eine Ecke. Wer hilft ihm am besten?', 'der Zahnarzt', 'der Kinderarzt', 'die Eltern zu Hause'],
    ['Nora hat sich am Knie ein bisschen geschürft. Wer hilft ihr am besten?', 'die Eltern zu Hause', 'der Kinderarzt', 'der Zahnarzt'],
    ['Mia hat seit zwei Tagen Ohrenschmerzen. Wer hilft ihr am besten?', 'der Kinderarzt', 'der Zahnarzt', 'die Eltern zu Hause'],
    ['Was nimmst du zum Kinderarzt mit?', 'die Versichertenkarte', 'den Fahrradhelm', 'die Schwimmbrille'],
    ['Was passiert in der Arztpraxis zuerst?', 'An der Anmeldung gibt man die Versichertenkarte ab.', 'Die Ärztin untersucht das Kind.', 'Man geht mit dem Rezept in die Apotheke.'],
  ]);
  reg('G2-802', [
    ['Welches ist ein Warnzeichen nach einem Zeckenstich?', 'ein roter Ring, der jeden Tag größer wird', 'ein kleiner Punkt, der einen Tag juckt', 'ein rosa Fleck, der am nächsten Tag weg ist'],
    ['Eine Woche nach einem Zeckenstich bekommst du Fieber. Was machst du?', 'Ich sage es einem Erwachsenen und gehe zum Arzt.', 'Ich warte ab und hoffe.', 'Ich behalte es für mich.'],
    ['Ein kleiner Mückenstich juckt. Was machst du?', 'Ich wasche ihn und kratze möglichst nicht.', 'Ich gehe ins Krankenhaus.', 'Ich kratze ganz fest.'],
    ['Du findest eine Zecke an deinem Bein. Wer entfernt sie?', 'ein Erwachsener', 'mein Freund', 'ich selbst mit den Fingern'],
    ['Wo suchst du nach dem Spielen im Gras nach Zecken?', 'in den Kniekehlen, Achseln und am Haaransatz', 'nur an den Schuhen', 'nur auf der Jacke'],
    ['Ein roter Ring um einen Zeckenstich kann ein Zeichen sein für …', 'Borreliose', 'einen Sonnenbrand', 'einen Wackelzahn'],
  ]);
  // de2-su-gefuehle-und-schutz (lessons 5, 6)
  reg('G2-813', [
    ['Ein Fremder ist jemand, …', 'den du nicht kennst', 'mit dem du zusammenwohnst', 'den du jeden Tag in der Schule siehst'],
    ['Ein Fremder bittet dich, mit zu seinem Auto zu kommen. Was machst du?', 'Ich sage Nein, gehe weg und erzähle es einem Erwachsenen.', 'Ich gehe mit.', 'Ich rede mit ihm.'],
    ['Du hast deine Eltern im Supermarkt verloren. Wen fragst du um Hilfe?', 'eine Kassiererin', 'einen Mann draußen auf dem Parkplatz', 'niemanden'],
    ['Erwachsene, die Hilfe brauchen, fragen …', 'andere Erwachsene', 'Kinder', 'Haustiere'],
    ['Ein Fremder sagt: „Deine Mama schickt mich. Komm mit!“ Was machst du?', 'Ich gehe nicht mit und erzähle es einem Erwachsenen, dem ich vertraue.', 'Ich gehe sofort mit.', 'Ich steige in sein Auto.'],
    ['Was ist sicher?', 'beim Ausflug bei der Klasse bleiben', 'allein über ein leeres Gelände nach Hause gehen', 'Süßigkeiten von einem Fremden nehmen'],
  ]);
  reg('G2-816', [
    ['Ein Spieler fragt: „Auf welche Schule gehst du?“ Das ist …', 'eine unsichere Frage', 'eine sichere Frage', 'ein Gewinn'],
    ['Ein Spieler will sich mit dir treffen. Was machst du?', 'Ich antworte nicht und zeige es einem Erwachsenen.', 'Ich sage zu.', 'Ich frage, wie er aussieht.'],
    ['Warum fragst du einen Erwachsenen, bevor du ein Spiel herunterlädst?', 'Er kann prüfen, ob es sicher ist.', 'Erwachsene sagen gern Nein.', 'Dann läuft das Spiel schneller.'],
    ['Jemand schickt dir eine gemeine Nachricht. Was machst du?', 'Ich antworte nicht und zeige sie einem Erwachsenen.', 'Ich schicke eine noch gemeinere zurück.', 'Ich lösche sie und sage es niemandem.'],
    ['Was kann Cybermobbing auslösen?', 'verletzte Gefühle und Ärger', 'gar nichts', 'eine Belohnung'],
    ['Ein Fenster fragt nach deinem Passwort. Was machst du?', 'Ich gebe es nie ein.', 'Ich gebe es ein, um etwas zu gewinnen.', 'Ich gebe nur die Hälfte ein.'],
  ]);
  // de2-su-pflanzen (lessons 4, 6)
  const KR = C2.KRESSE_TF1.concat(C2.KRESSE_TF2, C2.KRESSE_TF3);
  reg('G2-903', [
    ...[0, 2, 5, 7, 8, 10].map((i) => Yg(KR[i][0] + ' Stimmt das?', KR[i][1])),
    { q: 'In welchem Becher wird die Kresse grün und kräftig?', right: 'im Becher, der hell steht und gegossen wird', wrong: ['im Becher, der dunkel steht und gegossen wird', 'im Becher, der hell steht und nicht gegossen wird'] },
    { q: 'In welchem Becher ist die Kresse nach einer Woche am höchsten?', s: 'Becher A: hell und gegossen, 7 cm. Becher B: dunkel und gegossen, 8 cm. Becher C: hell, nicht gegossen, 0 cm.', right: 'in Becher B', wrong: ['in Becher A', 'in Becher C'] },
  ]);
  reg('G2-365', [
    ['Wie heißt die Hülle, in der sich die Raupe zum Schmetterling verwandelt?', 'die Puppe', 'das Nest', 'die Eierschale'],
    ['In welchem Abschnitt wächst der Schmetterling am meisten?', 'als Raupe', 'als Ei', 'als Puppe'],
    ['Wie viele Abschnitte hat der Lebenskreislauf eines Schmetterlings?', '4', '3', '6'],
    ['Was macht der Schmetterling, wenn er erwachsen ist?', 'Er legt Eier, und alles beginnt von vorn.', 'Er wird wieder zur Raupe.', 'Er baut ein Nest aus Blättern.'],
    ['Die Raupe häutet sich mehrmals. Warum?', 'Sie wächst, und die alte Haut wird zu eng.', 'Sie friert in ihrer Haut.', 'Sie will ihre Farbe wechseln.'],
    ['Wo hängt eine Schmetterlingspuppe oft?', 'an einem Zweig oder Blatt', 'unter Wasser', 'in einem Vogelnest'],
  ]);
  reg('G2-366', [
    ['Was schlüpft aus dem Froschlaich?', 'Kaulquappen', 'Raupen', 'Marienkäfer'],
    ['Eine Kaulquappe hat schon Beine. Was wird bald aus ihr?', 'ein Frosch', 'ein Schmetterling', 'ein Marienkäfer'],
    { q: 'Was wird aus einer Raupe?', pics: ['insects and bugs/butterfly=Schmetterling', 'forest creatures/frog=Frosch', 'insects and bugs/ladybug=Marienkäfer'] },
    ['Welche zwei Tiere werden erst zu einer Puppe?', 'Schmetterling und Marienkäfer', 'Frosch und Schmetterling', 'Frosch und Marienkäfer'],
    ['Welches Jungtier verwandelt sich ganz, bevor es erwachsen ist?', 'die Kaulquappe', 'das Küken', 'das Kätzchen'],
    ['Was ist eine Verwandlung (Metamorphose)?', 'Ein Tier verändert seinen Körper ganz, bis es erwachsen ist.', 'Ein Tier wechselt nur seine Farbe.', 'Ein Tier zieht in ein neues Nest.'],
  ]);
  // de2-su-land-und-wasser (lesson 5)
  reg('G2-370', [
    ['Auf welchem Kontinent liegt Deutschland?', 'Europa', 'Afrika', 'Asien'],
    ['Wie viele Kontinente zeigt unsere Karte?', 'sieben', 'drei', 'zwölf'],
    ['Welcher Kontinent liegt am Südpol und ist mit Eis bedeckt?', 'die Antarktis', 'Asien', 'Australien'],
    ['Welcher Kontinent ist der größte?', 'Asien', 'Australien', 'Europa'],
    ['Welcher Kontinent ist zugleich ein Land?', 'Australien', 'Afrika', 'die Antarktis'],
    ['Welcher Ozean liegt zwischen Europa und Nordamerika?', 'der Atlantik', 'der Pazifik', 'der Indische Ozean'],
  ]);
  // de2-su-materialien (lesson 5)
  reg('G2-586', [
    ['Du baust aus Bausteinen ein Haus und nimmst es wieder auseinander. Was kannst du mit denselben Steinen machen?', 'etwas ganz anderes bauen', 'gar nichts mehr', 'nur wieder dasselbe Haus bauen'],
    ['Bauwerk 1 hat 10 Bausteine. Du baust mit allen diesen Steinen Bauwerk 2. Wie viele Steine hat Bauwerk 2?', 'genau 10', 'mehr als 10', 'weniger als 10'],
    ['Du nimmst einen Turm aus 8 Steinen auseinander und baust mit allen Steinen ein Auto. Wie viele Steine hat das Auto?', '8', '4', '16'],
    ['Was zeigt der Bausteinversuch?', 'Aus denselben Teilen kann man viele Dinge bauen.', 'Bausteine sind nur für Häuser.', 'Auseinandernehmen macht Dinge kaputt.'],
    ['Eine Mauer ist aus vielen Ziegelsteinen gebaut. Was sind die Ziegelsteine?', 'kleine Teile des großen Bauwerks', 'etwas, das man nie auseinandernehmen kann', 'eine Art Dach'],
    ['Warum kann man aus alten Teilen etwas Neues bauen?', 'Große Dinge bestehen aus kleineren Teilen.', 'Die Teile wachsen über Nacht.', 'Die Teile ändern beim Bauen die Farbe.'],
  ]);
  // de2-su-zusammen-in-klasse-und-gemeinde (lesson 5)
  reg('G2-757', [
    ['Wer leitet eine Gemeinde?', 'die Bürgermeisterin', 'die Briefträgerin', 'eine Freiwillige'],
    ['Menschen, die helfen, ohne dafür bezahlt zu werden, heißen …', 'Freiwillige', 'Bürgermeister', 'Verkäufer'],
    ['Wer legt beim Bücherflohmarkt den Tag und die Preise fest?', 'die Leiterin der Bücherei', 'die Familien', 'unsere Klasse'],
    ['Wer gibt für den Bücherflohmarkt ausgelesene Bücher ab?', 'die Familien', 'die Leiterin der Bücherei', 'die Bürgermeisterin'],
    ['Warum teilen Menschen die Arbeit auf?', 'damit die Arbeit schneller fertig wird', 'damit einer allein alles macht', 'damit niemand helfen muss'],
    ['Dein Klassendienst ist, die Fische zu füttern. Was passiert, wenn du es vergisst?', 'Die Fische haben Hunger.', 'Die Fische bekommen einen neuen Dienst.', 'Es passiert gar nichts.'],
  ]);
  // de2-su-was-im-essen-steckt (lesson 2)
  reg('G2-913', [
    ['Wie groß ist eine Portion Apfel?', 'so groß wie deine Faust', 'so groß wie zwei Finger', 'so groß wie deine Daumenspitze'],
    ['Wie viel Gemüse, zum Beispiel Brokkoli, ist eine Portion?', 'zwei Hände voll', 'eine Daumenspitze', 'zwei Finger'],
    ['Wie groß ist ein Stück Käse für eine Portion?', 'so groß wie zwei Finger', 'zwei Hände voll', 'so groß wie die Faust'],
    ['Wie viel Butter kommt auf ein Brot?', 'so viel wie deine Daumenspitze', 'zwei Hände voll', 'so viel wie deine Faust'],
    ['Wie viele Beeren sind eine Portion?', 'so viele, wie in eine Hand passen', 'so viele, wie auf eine Daumenspitze passen', 'ein ganzer Eimer voll'],
    ['Warum ist deine Hand ein gutes Maß für deine Portion?', 'Sie wächst mit dir mit.', 'Sie ist bei allen Menschen gleich groß.', 'Sie wird nie größer.'],
  ]);
  // de2-su-frueher-heute-morgen (lessons 1, 2, 6, 7, 8)
  reg('G2-911', [
    ['Wie heißt die Zeit, in der schon alles passiert ist?', 'die Vergangenheit', 'die Gegenwart', 'die Zukunft'],
    ['Zu welcher Zeit gehört „morgen“?', 'zur Zukunft', 'zur Vergangenheit', 'zur Gegenwart'],
    ['Zu welcher Zeit gehört „letztes Jahr“?', 'zur Vergangenheit', 'zur Zukunft', 'zur Gegenwart'],
    ['Zu welcher Zeit gehört „jetzt“?', 'zur Gegenwart', 'zur Vergangenheit', 'zur Zukunft'],
    { q: 'Wann ist das?', s: 'Nächsten Sommer fahren wir an die Ostsee.', right: 'in der Zukunft', wrong: ['in der Vergangenheit', 'in der Gegenwart'] },
    { q: 'Wann ist das?', s: 'Als meine Oma ein Kind war, gab es noch keine Handys.', right: 'in der Vergangenheit', wrong: ['in der Gegenwart', 'in der Zukunft'] },
  ]);
  const TL1 = 'Zeitleiste vom Reisen: 1835 die erste Eisenbahn in Deutschland, 1886 das erste Auto, 1903 das erste Flugzeug mit Motor.';
  const TL2 = 'Leas Zeitleiste: 2018 Lea wird geboren, 2021 Lea kommt in die Kita, 2024 Lea kommt in die Schule.';
  reg('G2-912', [
    { q: 'Was gab es zuerst?', s: TL1, right: 'die Eisenbahn', wrong: ['das Auto', 'das Flugzeug mit Motor'] },
    { q: 'Wie viele Jahre liegen zwischen dem ersten Auto und dem ersten Flugzeug mit Motor?', s: TL1, right: '17 Jahre', wrong: ['10 Jahre', '27 Jahre'] },
    { q: 'In welchem Jahr kam Lea in die Schule?', s: TL2, right: '2024', wrong: ['2021', '2018'] },
    { q: 'Wie viele Jahre liegen zwischen Leas Geburt und dem Tag, an dem sie in die Kita kam?', s: TL2, right: '3 Jahre', wrong: ['6 Jahre', '1 Jahr'] },
    ['Auf einer Zeitleiste steht links, was …', 'früher passiert ist', 'später passiert ist', 'am wichtigsten ist'],
    { q: 'Was kam zuletzt?', s: 'Zeitleiste vom Fahrrad: 1817 Laufmaschine von Karl Drais, 1861 Fahrrad mit Pedalen, 1888 Fahrrad mit Luftreifen.', right: 'das Fahrrad mit Luftreifen', wrong: ['die Laufmaschine', 'das Fahrrad mit Pedalen'] },
  ]);
  reg('G2-830', [
    ['Wozu gehört ein Brief?', 'zum Nachrichten-Weitergeben', 'zum Unterwegssein', 'zur Freizeit'],
    ['Wozu gehört ein Zug?', 'zum Unterwegssein', 'zum Nachrichten-Weitergeben', 'zur Freizeit'],
    ['Wozu gehört ein Brettspiel?', 'zur Freizeit', 'zum Unterwegssein', 'zum Nachrichten-Weitergeben'],
    ['Wie hilft der Kühlschrank einer Familie beim Essen?', 'Er hält das Essen länger frisch.', 'Er kocht das Essen.', 'Er lässt das Essen wachsen.'],
    ['Wie hat das Flugzeug das Reisen verändert?', 'Weite Reisen dauern Stunden statt Wochen.', 'Reisen dauern länger.', 'Niemand reist mehr in andere Länder.'],
    ['Wie reisten die meisten Menschen über Land, bevor es Autos gab?', 'zu Fuß, zu Pferd und mit Kutschen', 'mit Flugzeugen', 'mit Raketen'],
  ]);
  const ST = C2.SAGE_TF1, SS = C2.SAGE_SORT, SC = C2.SAGE_COLS;
  reg('G2-907', [
    Yg(ST[0][0] + ' Stimmt das?', ST[0][1]),
    Yg(ST[1][0] + ' Stimmt das?', ST[1][1]),
    Yg(ST[3][0] + ' Stimmt das?', ST[3][1]),
    [C2.HAMELN_WO.q, C2.HAMELN_WO.right, ...C2.HAMELN_WO.wrong],
    [C2.SAGE_WAS.q, C2.SAGE_WAS.right, ...C2.SAGE_WAS.wrong],
    { q: 'Kann das so gewesen sein, oder ist es erfunden?', s: SS[1][0], right: SC[SS[1][1]], wrong: [SC[1 - SS[1][1]]] },
    { q: 'Kann das so gewesen sein, oder ist es erfunden?', s: SS[3][0], right: SC[SS[3][1]], wrong: [SC[1 - SS[3][1]]] },
  ]);
  reg('G2-908', [
    ['Wann ist der Tag der Deutschen Einheit?', 'am 3. Oktober', 'am 1. Mai', 'am 1. Januar'],
    ['Woran denken wir am Tag der Deutschen Einheit?', 'Seit 1990 sind Ost und West wieder ein Land.', 'Ein neues Jahr beginnt.', 'Jesus wurde geboren.'],
    ['Welcher Feiertag ist am 1. Mai?', 'der Tag der Arbeit', 'Neujahr', 'Pfingsten'],
    ['Was feiern Christen an Weihnachten?', 'die Geburt von Jesus', 'dass ein neues Jahr beginnt', 'dass Ost und West wieder ein Land sind'],
    ['Wann ist Pfingsten?', 'sieben Wochen nach Ostern', 'am 25. Dezember', 'am 3. Oktober'],
    ['Welcher dieser Feiertage hat kein festes Datum?', 'Ostern', 'Neujahr', 'der Tag der Deutschen Einheit'],
  ]);
  // de2-su-kaufen-und-verkaufen (lessons 4, 5)
  reg('G2-914', [
    ['Was braucht eine Familie zuerst?', 'Essen', 'ein neues Spielzeug', 'Süßigkeiten'],
    ['Was braucht ein Mensch zum Leben?', 'Kleidung', 'einen Kinobesuch', 'einen Spielzeugroboter'],
    ['Was ist ein Wunsch, der warten kann?', 'ein neues Videospiel', 'Brot für das Frühstück', 'warme Schuhe für den Winter'],
    ['Warum muss eine Familie beim Einkaufen auswählen?', 'Sie kann nicht alles kaufen.', 'Alles im Laden ist umsonst.', 'Sie darf nur eine Sache kaufen.'],
    { q: 'Welche zwei Dinge kann die Familie mit 10 € kaufen?', s: 'Brot 3 €, Milch 2 €, Spielzeugauto 9 €', right: 'Brot und Milch', wrong: ['Brot und Spielzeugauto', 'Milch und Spielzeugauto'] },
    { q: 'Wie viel Geld bleibt übrig?', s: 'Papa hat 20 €. Er kauft für Ben Schuhe für 15 €.', right: '5 €', wrong: ['35 €', '15 €'] },
  ]);
  reg('G2-906', [
    { q: 'Was kostet am wenigsten?', s: 'Preisschilder: Ball 3 €, Teddy 4 €, Buch 1 €', right: 'das Buch', wrong: ['der Ball', 'der Teddy'] },
    { q: 'Was ist am teuersten?', s: 'Preisschilder: Puppe 2 €, Roboter 5 €, Bausteine 4 €', right: 'der Roboter', wrong: ['die Puppe', 'die Bausteine'] },
    { q: 'Mia hat 3 €. Was davon kann sie bezahlen?', s: 'Preisschilder: Drachen 4 €, Puzzle 3 €, Teddy 5 €', right: 'das Puzzle', wrong: ['den Drachen', 'den Teddy'] },
    { q: 'Wie viel Geld kommt in die Kasse?', s: 'Wir verkaufen einen Ball für 3 €, ein Puzzle für 2 € und einen Drachen für 4 €.', right: '9 €', wrong: ['8 €', '7 €'] },
    { q: 'Wie viel Geld bekommt Jonas zurück?', s: 'Jonas kauft einen Teddy für 3 € und bezahlt mit einem 5-€-Schein.', right: '2 €', wrong: ['3 €', '8 €'] },
    { q: 'Wie viel kostet beides zusammen?', s: 'Aylin kauft ein Buch für 1 € und einen Ball für 2 €.', right: '3 €', wrong: ['2 €', '1 €'] },
  ]);

  /* ---------------------------------------------------------------- Deutsch und Mathe Klasse 1-3 */
  // de1-lesen-ueben (lessons 2, 3, 6): a sentence about a row of pictures, stimmt / stimmt nicht
  const { KIT: K5, TICK: TK, CROSS: CR } = api;
  const hsh = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
  const RP = { Ball: 'toys/ball', Apfel: 'fruits/apple', Katze: 'animals/cat', Auto: 'vehicles/car', Hund: 'animals/dog' };
  const rowCard = (id, [row, s, yn]) => {
    const pics = `<div class="g5-scene">${row.map((w) => K5.picImg(RP[w], 46)).join('')}</div>`;
    const o = (ok, html, w) => `<span class="dec-o"${ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${w}">${html}</span>`;
    return K5.card(`<div style="display:flex;flex-direction:column;gap:8px">${K5.p('Schau die Bilder an. Lies den Satz. Stimmt er?', 'dec-q')}${pics}<div class="g5-s">${K5.esc(s)}</div><div class="dec-opts g5-pics">${o(yn, TK(44), 'stimmt')}${o(!yn, CR(44), 'stimmt nicht')}</div></div>`, `data-g5-item="${hsh(id + '|' + row.join() + '|' + s)}"`);
  };
  const rows = (id, list) => api.maker(id, (rng) => rng.shuffle(list.slice()).map((x) => rowCard(id, x)));
  rows('G1-341', [
    [['Apfel', 'Ball', 'Apfel', 'Apfel'], 'Es sind drei Äpfel.', true],
    [['Katze', 'Hund', 'Hund', 'Auto'], 'Das erste Bild ist ein Hund.', false],
    [['Ball', 'Auto', 'Katze', 'Ball'], 'Das letzte Bild ist ein Ball.', true],
    [['Hund', 'Apfel', 'Auto', 'Katze'], 'Das zweite Bild ist eine Katze.', false],
    [['Auto', 'Auto', 'Ball', 'Hund'], 'Es sind mehr Autos als Bälle.', true],
    [['Katze', 'Apfel', 'Katze', 'Ball'], 'Es sind drei Katzen.', false],
  ]);
  rows('G1-308', [
    [['Hund', 'Hund', 'Ball', 'Hund'], 'Es sind drei Hunde.', true],
    [['Apfel', 'Katze', 'Auto', 'Ball'], 'Das erste Bild ist ein Apfel.', true],
    [['Auto', 'Hund', 'Apfel', 'Katze'], 'Das letzte Bild ist ein Auto.', false],
    [['Ball', 'Katze', 'Hund', 'Apfel'], 'Das dritte Bild ist ein Hund.', true],
    [['Apfel', 'Apfel', 'Ball', 'Ball', 'Ball'], 'Es sind weniger Bälle als Äpfel.', false],
    [['Katze', 'Auto', 'Auto', 'Katze'], 'Es sind zwei Hunde.', false],
  ]);
  reg('G1-375', [['der Bäcker', 'Wer'], ['eine Banane', 'Was'], ['auf dem Dach', 'Wo'], ['meine Lehrerin', 'Wer'], ['ein Fahrrad', 'Was'], ['im Schrank', 'Wo'], ['unser Nachbar', 'Wer'], ['eine Schere', 'Was'], ['hinter dem Haus', 'Wo']]
    .map(([a, w]) => ({ q: 'Zu welchem Fragewort passt diese Antwort?', s: '„' + a + '“', right: w, wrong: ['Wer', 'Was', 'Wo'].filter((x) => x !== w) })));
  // G1-965 Häufige Wörter (de1-lesen-ueben, de2-richtig-schreiben, de3-rechtschreibung-trainieren): its own bank
  const HW = require('../../data/literacy/lit-de-c2-k.js');
  reg('G1-965', [
    ...HW.FIND.map(([w, x]) => ({ q: 'Finde das gleiche Wort.', s: w, right: w, wrong: x })),
    ...HW.CLOZE.map(([s, r, x]) => ({ q: 'Welches Wort passt in den Satz?', s, right: r, wrong: x })),
    ...HW.SPELL3.map(([r, x]) => ({ q: 'Wie schreibt man das Wort richtig?', right: r, wrong: x, lv: 3 })),
  ]);
  // de2-richtig-schreiben (lesson 4): tt/t, ll/l, nn/n, ss/s, ck/k, tz/z, ie/i from the type's own bank (data/b3/locales/spelling-rules.de.json)
  const SR = require('../../data/b3/locales/spelling-rules.de.json').rules;
  const srOf = (rule, word) => { const x = SR[rule].items.find((y) => y.word === word); if (!x) throw new Error('de-check-items-g5g: no ' + word + ' in ' + rule); return x; };
  const gapped = (x) => { const g = x.gaps[0]; return x.word.slice(0, g.from) + '…' + x.word.slice(g.from + g.len); };
  reg('G2-324', [['tt', 'Hütte'], ['tt', 'Flöte'], ['ll', 'Gorilla'], ['ll', 'Vogel'], ['nn', 'Pfanne'], ['nn', 'Zitrone'], ['ss', 'Walross'], ['ss', 'Maus'], ['ck', 'Heuschrecke'], ['ck', 'Gurke'], ['tz', 'Spatz'], ['tz', 'Brezel'], ['ie', 'Brief'], ['ie', 'Fisch']]
    .map(([rule, w]) => { const x = srOf(rule, w), pair = SR[rule].pair; return { q: 'Sprich das Wort deutlich. Was fehlt: ' + pair[0] + ' oder ' + pair[1] + '?', s: gapped(x), f: x.theme + '/' + x.noun + '=' + x.word, right: x.g, wrong: pair.filter((p) => p !== x.g) }; }));
  const pk = (rule, w) => { const x = srOf(rule, w); return x.theme + '/' + x.noun + '=' + x.word; };
  reg('G2-325', [['tt', 'Schlitten', 'Boot', 'Brot'], ['ll', 'Qualle', 'Kamel', 'Apfel'], ['nn', 'Badewanne', 'Biene', 'Bank'], ['ss', 'Kissen', 'Glas', 'Gras'], ['ck', 'Glocke', 'Wolke', 'Schrank'], ['tz', 'Mütze', 'Kerze', 'Kreuz'], ['ie', 'Stiefel', 'Kirche', 'Ring']]
    .map(([rule, r, a, b]) => ({ q: 'Sprich die Wörter zu den Bildern. Welches Wort schreibt man mit ' + rule + '?', pics: [pk(rule, r), pk(rule, a), pk(rule, b)] })));
  // de2-zeit-geld-umwandeln (lesson 4): shopping maths
  reg('G2-290', [
    { q: 'Wie viel kostet beides zusammen?', s: 'Ein Heft kostet 1 € 20 ct. Ein Stift kostet 80 ct.', right: '2 €', wrong: ['1 € 80 ct', '2 € 20 ct'] },
    { q: 'Wie viel Geld bekommst du zurück?', s: 'Du kaufst einen Ball für 3 € 50 ct und bezahlst mit einem 5-€-Schein.', right: '1 € 50 ct', wrong: ['2 € 50 ct', '1 €'] },
    { q: 'Was ist teurer?', s: 'Ein Apfel kostet 45 ct. Eine Banane kostet 54 ct.', right: 'die Banane', wrong: ['der Apfel', 'Beide kosten gleich viel.'] },
    { q: 'Um wie viel Euro ist das Buch teurer als das Heft?', s: 'Ein Buch kostet 8 €. Ein Heft kostet 2 €.', right: '6 €', wrong: ['10 €', '4 €'] },
    { q: 'Reicht das Geld?', s: 'Lina hat 5 €. Sie möchte ein Puzzle für 3 € und einen Ball für 3 € kaufen.', right: 'Nein, es fehlt 1 €.', wrong: ['Ja, es bleibt 1 € übrig.', 'Ja, es reicht genau.'] },
    { q: 'Wie viel kosten 3 Brötchen?', s: 'Ein Brötchen kostet 40 ct.', right: '1 € 20 ct', wrong: ['1 € 40 ct', '1 € 30 ct'] },
  ]);
  /* ---------------------------------------------------------------- Klasse 3 Sachunterricht */
  // de3-su-medien-und-konsum (lessons 1, 4, 5)
  const MZ = (s, r, w) => ({ q: 'Wozu nutzt man das?', s, right: r, wrong: w });
  reg('G3-889', [
    MZ('im Busfahrplan nachsehen', 'Information', ['Unterhaltung', 'Kontakt']),
    MZ('die Öffnungszeiten vom Freibad suchen', 'Information', ['Unterhaltung', 'Lernen']),
    MZ('mit Oma telefonieren', 'Kontakt', ['Information', 'Lernen']),
    MZ('mit einer App Englischwörter üben', 'Lernen', ['Kontakt', 'Information']),
    MZ('am Computer Rechenaufgaben üben', 'Lernen', ['Kontakt', 'Information']),
    MZ('ein Hörspiel hören', 'Unterhaltung', ['Kontakt', 'Information']),
  ]);
  reg('G3-901', [
    ['Du kaufst Saft. Welche Flasche ist besser für die Umwelt?', 'die Mehrwegflasche', 'die Einwegflasche'],
    ['Du kaufst im Herbst Äpfel. Welche sind besser für die Umwelt?', 'Äpfel aus der Region', 'Äpfel, die mit dem Schiff aus Neuseeland kommen'],
    ['Worin trägst du deinen Einkauf am besten nach Hause?', 'im Stoffbeutel', 'in einer neuen Plastiktüte'],
    ['Joghurt für die ganze Familie: Was ist besser für die Umwelt?', 'ein großer Becher', 'viele kleine Becher'],
    Yg('Mehrwegflaschen werden gespült und wieder befüllt. Stimmt das?', true),
    Yg('Was verpackt ist, ist immer gesünder. Stimmt das?', false),
    ['Was zeigt das Fairtrade-Siegel?', 'Die Bauern in anderen Ländern bekommen faire Preise.', 'Das Essen ist besonders süß.', 'Das Produkt ist aus Recyclingpapier.'],
    ['Wofür steht der Blaue Engel?', 'für umweltfreundliche Produkte wie Recyclingpapier', 'für faire Preise für Bauern', 'für Spielzeug aus Holz'],
  ]);
  reg('G3-902', [
    Yg('Auf Werbefotos wird oft etwas verändert. Stimmt das?', true),
    Yg('Ein Werbefoto zeigt immer, wie jemand wirklich aussieht. Stimmt das?', false),
    Yg('Alle Menschen sehen aus wie auf Werbefotos. Stimmt das?', false),
    ['Was wird auf Werbefotos oft verändert?', 'Die Zähne werden weißer gemacht.', 'Die Kleidung wird schmutziger gemacht.', 'Die Haut bekommt mehr Pickel.'],
    { q: 'Stimmt das, oder will die Werbung etwas verkaufen?', s: '„Mit dieser Creme hast du nie wieder Pickel.“', right: 'Die Werbung will etwas verkaufen.', wrong: ['Das stimmt.'] },
    { q: 'Stimmt das, oder will die Werbung etwas verkaufen?', s: '„Menschen sehen ganz verschieden aus.“', right: 'Das stimmt.', wrong: ['Die Werbung will etwas verkaufen.'] },
    ['Was verspricht Werbung oft?', 'mehr, als ein Produkt kann', 'genau das, was ein Produkt kann', 'weniger, als ein Produkt kann'],
  ]);
  // de3-su-unser-landkreis (lessons 1, 2)
  reg('G3-413', [
    ['Woraus besteht ein Landkreis?', 'aus mehreren Städten und Gemeinden', 'aus einer einzigen Straße', 'aus mehreren Bundesländern'],
    ['Wie heißt die Stadt, von der aus ein Landkreis verwaltet wird?', 'die Kreisstadt', 'die Landeshauptstadt', 'der kleinste Ort'],
    ['Wo arbeitet die Verwaltung eines Landkreises?', 'im Landratsamt', 'im Bahnhof', 'in der Grundschule'],
    ['Eine große Stadt, die zu keinem Landkreis gehört, heißt …', 'kreisfreie Stadt', 'Kreisstadt', 'Dorf'],
    ['Wie zeigt eine Karte den Landkreis?', 'von oben gesehen', 'von der Seite gesehen', 'von unten gesehen'],
    ['Wo findest du die Karte deines eigenen Landkreises?', 'im Atlas oder beim Landratsamt', 'im Kochbuch', 'auf dem Fahrplan des Schulbusses'],
  ]);
  reg('G3-866', [
    ['Warum wohnen im Ruhrgebiet viele Menschen?', 'Dort gibt es viele Arbeitsplätze.', 'Dort gibt es steile Berge.', 'Dort gibt es kaum Arbeit.'],
    ['Warum wohnen in Hamburg viele Menschen?', 'Dort gibt es einen großen Hafen und viel Arbeit.', 'Dort gibt es hohe Berge und wenig Arbeit.', 'Dort gibt es kaum Straßen und Bahnen.'],
    { q: 'Wohnen dort viele oder wenige Menschen?', s: 'in den Alpen', right: 'wenige', wrong: ['viele'] },
    { q: 'Wohnen dort viele oder wenige Menschen?', s: 'im Rhein-Main-Gebiet', right: 'viele', wrong: ['wenige'] },
    { q: 'Wohnen dort viele oder wenige Menschen?', s: 'im Bayerischen Wald', right: 'wenige', wrong: ['viele'] },
    ['Wo wohnen meistens viele Menschen?', 'wo das Land flach ist und es Arbeit gibt', 'hoch oben in den Bergen', 'wo es kaum Straßen gibt'],
  ]);
  // de3-su-spuren-der-vergangenheit (lessons 2, 4, 6)
  const SCH = 'SCHÜTZENFEST! 14. bis 16. Juli. Mit Umzug, Karussell und Blasmusik! Bringt die ganze Familie mit.';
  const BRF = 'Liebe Mama, mir geht es gut bei Tante Grete auf dem Hof. Bitte schick mir meine warme Jacke. Es ist kalt hier. Deine Anna';
  reg('G3-861', [
    { q: 'Für wen wurde dieses Plakat gemacht?', s: SCH, right: 'für Familien aus dem Ort', wrong: ['für Soldaten in einer Kaserne', 'für Ladenbesitzer in einer großen Stadt'] },
    { q: 'Warum wurde dieses Plakat gemacht?', s: SCH, right: 'um Leute zum Schützenfest einzuladen', wrong: ['um die Regeln beim Schießen zu erklären', 'um ein Karussell zu verkaufen'] },
    { q: 'Für wen wurde dieses Plakat gemacht?', s: 'KINDER! Jeden Mittwoch liest Fräulein Berg in der Stadtbücherei Märchen vor. Eintritt frei.', right: 'für Kinder', wrong: ['für Lehrerinnen und Lehrer', 'für die Leute, die in der Bücherei arbeiten'] },
    { q: 'Für wen wurde dieser Brief geschrieben?', s: BRF, right: 'für Annas Mutter', wrong: ['für Annas Lehrerin', 'für Tante Grete'] },
    { q: 'Warum wurde dieser Brief geschrieben?', s: BRF, right: 'damit Mama die warme Jacke schickt', wrong: ['damit Mama von einer neuen Freundin erfährt', 'damit Tante Grete zu Besuch kommt'] },
    { q: 'Warum wurde dieses Schild gemacht?', s: 'AN ALLE REISENDEN: Die Züge nach Berlin fahren um 9 Uhr und um 4 Uhr nachmittags. Fahrkarten gibt es am Schalter.', right: 'um zu sagen, wann die Züge fahren', wrong: ['um zu sagen, wie schnell die Züge fahren', 'um Karten für ein Theater zu verkaufen'] },
    { q: 'Für wen wurde diese Anzeige gemacht?', s: 'FRISCHE ÄPFEL! Direkt vom Baum aus dem Alten Land. Kauft sie auf dem Wochenmarkt!', right: 'für Leute, die auf dem Markt einkaufen', wrong: ['für die Bauern, die Äpfel pflücken', 'für Kinder in der Schule'] },
  ]);
  reg('G3-416', [
    ['Welches dieser drei Jahre liegt am weitesten zurück?', '1150', '2005', '2020'],
    ['Welches dieser drei Jahre liegt am weitesten zurück?', '1847', '2005', '1962'],
    ['Welches dieser drei Jahre liegt am weitesten zurück?', '1480', '1632', '1847'],
    ['Je kleiner die Jahreszahl, …', 'desto länger ist es her', 'desto kürzer ist es her', 'desto wichtiger war es'],
    ['Viele Orte feiern ein Gründungsjahr. Was geschah meistens in diesem Jahr?', 'Der Ort wurde zum ersten Mal in einer Urkunde genannt.', 'Die Eisenbahn kam in den Ort.', 'Die Grundschule wurde gebaut.'],
    ['Was war in Lindenau zuerst?', 'Lindenau wird zum ersten Mal in einer Urkunde genannt.', 'Die Eisenbahn kommt nach Lindenau.', 'Ein Neubaugebiet mit vielen Häusern entsteht.'],
    ['Wo erfährst du, was früher in deinem Ort passiert ist?', 'beim Heimatverein oder im Rathaus', 'im Schuhgeschäft', 'an der Tankstelle'],
  ]);
  const WE = (s, r) => ({ q: 'Ist das wirklich so gewesen oder erfunden?', s, right: r, wrong: [r === 'wirklich' ? 'erfunden' : 'wirklich'] });
  reg('G3-418', [
    Yg('Ein Film zeigt immer genau, wie es früher war. Stimmt das?', false),
    Yg('Im Sachbuch kann man nachlesen, wie Ritter lebten. Stimmt das?', true),
    WE('Ein Junge wurde erst Page, dann Knappe, dann Ritter.', 'wirklich'),
    WE('Ritter hatten Zauberschwerter, die von allein kämpften.', 'erfunden'),
    WE('Burgen hatten dicke Mauern zum Schutz.', 'wirklich'),
    WE('Riesen halfen beim Bau der Burgen.', 'erfunden'),
    ['Wie kannst du prüfen, ob etwas im Film wirklich so war?', 'in einem Sachbuch nachlesen', 'den Film noch einmal ansehen', 'die Werbung im Fernsehen ansehen'],
    ['Welche Menschen gab es im Mittelalter am meisten?', 'Bauern', 'Ritter', 'Könige'],
  ]);
  // de3-su-bruecken-und-balance (lesson 2)
  const PP = 'Unsere Papierbrücken: flach 2 Münzen, Rolle 9 Münzen, Zickzack 17 Münzen.';
  reg('G3-421', [
    Yg('Gefaltetes Papier trägt mehr als flaches Papier. Stimmt das?', true),
    Yg('Flaches Papier trägt am meisten. Stimmt das?', false),
    Yg('Brücken aus Stahl haben auch geformte Träger. Stimmt das?', true),
    { q: 'Welche Form hat am meisten getragen?', s: PP, right: 'Zickzack', wrong: ['Rolle', 'flach'] },
    { q: 'Wie viele Münzen hat die Rolle mehr getragen als das flache Papier?', s: PP, right: '7', wrong: ['9', '11'] },
    ['Warum trägt gefaltetes Papier mehr?', 'Es steht hochkant und biegt sich weniger.', 'Es wird dabei schwerer.', 'Es wird dabei nass.'],
    ['Wo findest du dasselbe Prinzip wie beim Zickzack-Papier?', 'in Wellpappe', 'in einem Blatt Schreibpapier', 'in einem Wattebausch'],
  ]);
  // de3-su-wetter (lessons 1, 2)
  reg('G3-864', [
    { q: 'An welchem Tag war es am wärmsten?', s: 'Montag 12 °C, Dienstag 15 °C, Mittwoch 9 °C, Donnerstag 13 °C', right: 'am Dienstag', wrong: ['am Montag', 'am Mittwoch', 'am Donnerstag'] },
    { q: 'An welchem Tag war es am kältesten?', s: 'Montag 8 °C, Dienstag 11 °C, Mittwoch 6 °C, Donnerstag 10 °C', right: 'am Mittwoch', wrong: ['am Montag', 'am Dienstag', 'am Donnerstag'] },
    { q: 'Um wie viel Grad war es am Freitag wärmer als am Montag?', s: 'Montag 9 °C, Freitag 14 °C', right: '5 °C', wrong: ['23 °C', '4 °C'] },
    ['Wo misst man die Lufttemperatur richtig?', 'im Schatten', 'in der prallen Sonne', 'direkt neben der Heizung'],
    ['Warum misst man jeden Tag zur gleichen Zeit?', 'damit man die Werte vergleichen kann', 'damit das Thermometer nicht kaputtgeht', 'damit es wärmer wird'],
    ['Im Säulendiagramm ist jede Linie 2 °C. Eine Säule endet genau in der Mitte zwischen der Linie für 10 °C und der Linie für 12 °C. Wie warm war es?', '11 °C', '10 °C', '12 °C'],
  ]);
  reg('G3-903', [
    { q: 'Wo war es am wärmsten?', s: '14. Mai: Hamburg 16 °C, Berlin 19 °C, Köln 18 °C, München 21 °C', right: 'in München', wrong: ['in Hamburg', 'in Berlin', 'in Köln'] },
    { q: 'Wo hat es am meisten geregnet?', s: '14. Mai: Hamburg 6 mm, Berlin 1 mm, Köln 3 mm, München 0 mm', right: 'in Hamburg', wrong: ['in Berlin', 'in Köln', 'in München'] },
    { q: 'Wo schien die Sonne am längsten?', s: '14. Mai: Hamburg 4 Stunden, Berlin 12 Stunden, Köln 7 Stunden, München 10 Stunden', right: 'in Berlin', wrong: ['in Hamburg', 'in Köln', 'in München'] },
    ['Was bedeutet 1 mm Niederschlag?', '1 Liter Wasser auf 1 m²', '1 Eimer Wasser auf jeder Straße', '1 Regentropfen in jeder Stunde'],
    ['Warum ist es an der Küste im Winter milder?', 'Das Meer speichert Wärme.', 'An der Küste scheint im Winter immer die Sonne.', 'An der Küste weht nie Wind.'],
    ['Wer misst in ganz Deutschland das Wetter?', 'der Deutsche Wetterdienst', 'die Feuerwehr', 'die Polizei'],
  ]);
  // de3-su-wie-tiere-ueberleben (lessons 5, 6)
  reg('G3-597', [
    ['Wie hilft das Jagen im Rudel den Wölfen?', 'Sie fangen zusammen große Tiere.', 'Sie fliegen zusammen weiter.', 'Sie wachsen im Rudel schneller.'],
    ['Wie hilft die V-Form den Wildgänsen?', 'Sie brauchen weniger Kraft.', 'Sie bleiben im Nest warm.', 'Sie können besser graben.'],
    ['Wie hilft der Schwarm den kleinen Fischen?', 'Sie sind vor Raubfischen sicherer.', 'Ihnen wachsen dabei Beine.', 'Das Wasser wird dabei wärmer.'],
    ['Wie hilft das Leben im Bienenstock den Honigbienen?', 'Jede Biene hat eine Aufgabe.', 'Jede Biene lebt ganz allein.', 'Keine Biene muss arbeiten.'],
    ['Warum leben viele Tiere in Gruppen?', 'um sich zu schützen und Futter zu finden', 'um sich zu langweilen', 'um weniger zu fressen'],
    ['Welche Tiere leben in einem Rudel?', 'Wölfe', 'Schnecken', 'Igel'],
  ]);
  const WH = (s, r) => ({ q: 'Wolf oder Hund?', s, right: r, wrong: [r === 'Wolf' ? 'Hund' : 'Wolf'] });
  reg('G3-928', [
    Yg('Der Hund stammt vom Wolf ab. Stimmt das?', true),
    Yg('In Deutschland leben heute wieder Wölfe. Stimmt das?', true),
    Yg('Ein Wolf ist ein Haustier. Stimmt das?', false),
    Yg('Wölfe jagen vor allem Menschen. Stimmt das?', false),
    WH('lebt wild im Wald', 'Wolf'),
    WH('geht an der Leine spazieren', 'Hund'),
    ['Ein fremder Hund kommt auf dich zu. Was tust du?', 'ruhig stehen bleiben', 'schnell wegrennen', 'ihn fest anstarren'],
    ['Du möchtest einen fremden Hund streicheln. Was tust du zuerst?', 'den Halter fragen', 'einfach hinlaufen', 'ihn von hinten anfassen'],
  ]);
  // de3-su-streit-und-grenzen (lessons 2, 4, 7)
  const ZU = (s, r) => ({ q: 'Ist das Zuhören oder nicht?', s, right: r, wrong: [r === 'zuhören' ? 'nicht zuhören' : 'zuhören'] });
  reg('G3-813', [
    ZU('Mit eigenen Worten wiederholen, was du gehört hast.', 'zuhören'),
    ZU('Nicken oder „Mhm“ sagen.', 'zuhören'),
    ZU('Eine Frage zu dem stellen, was der andere gesagt hat.', 'zuhören'),
    ZU('Die Sätze des anderen zu Ende sprechen.', 'nicht zuhören'),
    ZU('Sich im Raum nach anderen Dingen umschauen.', 'nicht zuhören'),
    ZU('Sofort die eigene Geschichte erzählen.', 'nicht zuhören'),
    ['Was zeigst du jemandem, wenn du aktiv zuhörst?', 'dass er dir wichtig ist', 'dass du keine Zeit hast', 'dass du es besser weißt'],
  ]);
  const GR = 'Welche Antwort ist klar und freundlich?';
  reg('G3-815', [
    { q: GR, s: 'Ein Freund liest in deinem Heft, ohne zu fragen.', right: '„Mein Heft ist privat. Frag vorher.“', wrong: ['„Bist du neugierig! Hau ab!“', 'das Heft verstecken und schweigen'] },
    { q: GR, s: 'Ein Freund nimmt deine Filzstifte, ohne zu fragen.', right: '„Frag bitte, bevor du sie nimmst.“', wrong: ['„Gib meine Stifte her, du Dieb!“', 'nichts sagen und sauer sein'] },
    { q: GR, s: 'Jemand tritt immer wieder hinten gegen deinen Stuhl.', right: '„Bitte hör auf zu treten.“', wrong: ['„Noch einmal, und du bereust es!“', 'ohne ein Wort den Platz wechseln'] },
    { q: GR, s: 'Ein Mitschüler umarmt dich. Du magst das nicht.', right: '„Ich mag keine Umarmung. Abklatschen?“', wrong: ['„Geh weg von mir! Igitt!“', 'es zulassen und sich mies fühlen'] },
    { q: 'Was tust du?', s: 'Deine Freundin sagt: „Bitte hör auf, mich zu kitzeln.“', right: 'sofort aufhören', wrong: ['weitermachen, ist doch nur Spaß'] },
    { q: 'Was tust du?', s: 'Dein Freund sagt: „Bitte stell mein Foto nicht ins Internet.“', right: 'das Foto nicht ins Internet stellen', wrong: ['das Foto trotzdem hochladen, weil es schön ist'] },
    { q: 'Was tust du?', s: 'Ein Mitschüler sagt: „Ich will gerade nicht spielen.“', right: '„Okay“ sagen und jemand anderen fragen', wrong: ['so lange fragen, bis er Ja sagt'] },
  ]);
  const EF = (s, r) => ({ q: 'Ist das ein guter oder ein schlechter Einfluss?', s, right: r, wrong: [r === 'ein guter Einfluss' ? 'ein schlechter Einfluss' : 'ein guter Einfluss'] });
  reg('G3-876', [
    EF('„Das machen doch alle. Probier mal!“', 'ein schlechter Einfluss'),
    EF('„Lass uns das nicht machen. Komm, wir spielen Basketball.“', 'ein guter Einfluss'),
    EF('„Sei kein Baby! Nur einmal!“', 'ein schlechter Einfluss'),
    ['Was ist der erste Schritt beim Neinsagen?', 'deutlich Nein sagen', '„Vielleicht“ sagen', '„Ja“ sagen'],
    ['Du hast Nein gesagt und bist weggegangen. Was machst du dann?', 'Ich erzähle es einem Erwachsenen, dem ich vertraue.', 'Ich behalte es als Geheimnis.', 'Ich gehe wieder zurück.'],
    ['Du erzählst deiner Mama, was dir angeboten wurde. Das ist …', 'Bescheid sagen, damit alle sicher sind', 'Petzen', 'unwichtig'],
    ['Was erzählst du dem Erwachsenen?', 'was angeboten wurde, von wem und wo', 'nur, dass alles gut ist', 'gar nichts'],
  ]);
  // de3-su-menschen-und-waren (lessons 1, 3, 4)
  reg('G2-777', [
    ['In Utqiaġvik in Alaska sind die Winter …', 'lang, dunkel und sehr kalt', 'kurz und heiß', 'warm und regnerisch'],
    ['Welcher Ort liegt auf einer Insel mit Vulkanen?', 'Hilo auf Hawaii', 'Oaxaca in Mexiko', 'Utqiaġvik in Alaska'],
    ['Warum schmücken Familien in Oaxaca am Tag der Toten mit Studentenblumen?', 'um an geliebte Verstorbene zu denken', 'um sich im langen Winter zu wärmen', 'um im Meer Fische zu fangen'],
    ['Was gehört zur Kultur eines Ortes?', 'das Essen der Menschen', 'das Wetter', 'die Berge'],
    ['Was gehört zur Natur eines Ortes?', 'das Wetter', 'ein Fest', 'das Essen der Menschen'],
    ['In Hilo ist es warm, und es regnet oft. Darum ist das Land …', 'sehr grün', 'immer gefroren', 'eine trockene Wüste'],
  ]);
  reg('G3-862', [
    ['Wo wachsen zum Beispiel die Kakaobohnen für unsere Schokolade?', 'in Ghana', 'in Hamburg', 'in Bayern'],
    ['Warum kauft Deutschland Bananen aus anderen Ländern?', 'Bananen wachsen, wo es das ganze Jahr warm ist.', 'In Deutschland mag niemand Bananen.', 'Bananen sind in Deutschland verboten.'],
    ['Was verkauft Deutschland an andere Länder?', 'Autos und Traktoren', 'Bananen und Kaffee', 'Kakaobohnen'],
    ['Wo werden in Deutschland viele Flugzeuge gebaut?', 'in Hamburg', 'in Ecuador', 'auf der Zugspitze'],
    ['Aus welchem Land kommt zum Beispiel unser Kaffee?', 'aus Brasilien', 'aus Norwegen', 'aus Österreich'],
    { q: 'Kommt das aus anderen Ländern, oder geht es in andere Länder?', s: 'Bananen aus Ecuador', right: 'kommt aus anderen Ländern', wrong: ['geht in andere Länder'] },
  ]);
  const UW = (s, r) => ({ q: 'Was ist hier unterwegs?', s, right: r, wrong: ['Menschen', 'Waren', 'Ideen'].filter((x) => x !== r) });
  reg('G3-967', [
    UW('Eine Familie zieht aus Polen nach Berlin, weil es dort neue Arbeit gibt.', 'Menschen'),
    UW('Schiffe bringen auf dem Rhein Kohle und Getreide flussaufwärts.', 'Waren'),
    UW('Eine Klasse in München spricht per Videoanruf mit einer Klasse in Japan und lernt ein neues Spiel.', 'Ideen'),
    { q: 'Wird der Weg leichter oder schwerer?', s: 'Der Rhein ist breit und tief, darum können große Schiffe dort fahren.', right: 'leichter', wrong: ['schwerer'] },
    { q: 'Wird der Weg leichter oder schwerer?', s: 'Zwischen zwei Dörfern liegen hohe, steile Berge.', right: 'schwerer', wrong: ['leichter'] },
    ['Warum ziehen Menschen um?', 'um Arbeit, ihre Familie oder ein gutes Zuhause zu finden', 'weil sie gern Kisten packen', 'weil es am neuen Ort keine Arbeit gibt'],
    ['Was bringen Menschen mit, wenn sie umziehen?', 'ihre Sprache, ihr Essen, ihre Musik und Feste', 'nur ihre Koffer', 'gar nichts'],
  ]);
  // de3-su-arbeit-und-technik (lesson 1)
  reg('G2-746', [
    Yg('Es ist leichter, etwas eine Rampe hinaufzurollen, als es gerade hochzuheben. Stimmt das?', true),
    Yg('Ein Hebel hilft dir, etwas Schweres hochzuheben. Stimmt das?', true),
    Yg('Eine Rutsche ist ein Hebel. Stimmt das?', false),
    Yg('Räder machen es schwerer, Dinge zu bewegen. Stimmt das?', false),
    ['Welche einfache Maschine ist eine Wippe?', 'ein Hebel', 'eine schiefe Ebene', 'Rad und Achse'],
    ['Welche einfache Maschine ist eine Rampe?', 'eine schiefe Ebene', 'ein Hebel', 'Rad und Achse'],
    ['Welche einfache Maschine steckt in einem Spielzeugauto?', 'Rad und Achse', 'ein Hebel', 'eine schiefe Ebene'],
  ]);
  // de3-su-teich-und-bach (lesson 1)
  const LR = (f, r, w) => ({ q: 'Wo lebt dieses Tier?', f, right: r, wrong: w });
  reg('G2-381', [
    LR('ocean life/starfish=Seestern', 'im Meer', ['im Teich', 'im Wald']),
    LR('forest creatures/squirrel=Eichhörnchen', 'im Wald', ['im Meer', 'im Teich']),
    LR('forest creatures/beaver=Biber', 'am Teich', ['im Meer', 'auf der Wiese']),
    LR('ocean life/jellyfish=Qualle', 'im Meer', ['im Teich', 'im Wald']),
    LR('birds 2/swan=Schwan', 'am Teich', ['im Meer', 'im Wald']),
    ['Was braucht jedes Tier in seinem Lebensraum?', 'Futter, Wasser und Schutz', 'nur Sonne', 'nur Steine'],
    { q: 'Welches Tier ist das?', s: 'Es hat Schwimmhäute zwischen den Zehen und paddelt damit durchs Wasser.', right: 'die Ente', wrong: ['das Eichhörnchen', 'der Specht'] },
  ]);
  // de3-su-sonne-erde-planeten (lesson 1)
  reg('G3-394', [
    ['Welcher Planet ist der Sonne am nächsten?', 'Merkur', 'Venus', 'Mars'],
    ['Welcher Planet kommt von der Sonne aus direkt nach der Erde?', 'Mars', 'Venus', 'Jupiter'],
    ['Welcher Planet ist am weitesten von der Sonne entfernt?', 'Neptun', 'Uranus', 'Saturn'],
    ['Welcher Planet liegt zwischen Merkur und Erde?', 'Venus', 'Mars', 'Jupiter'],
    ['Im Merksatz „Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel“ steht „Sonntag“ für …', 'Saturn', 'Sonne', 'Stern'],
    ['Der wievielte Planet von der Sonne aus ist die Erde?', 'der dritte', 'der erste', 'der fünfte'],
  ]);
  const RG = (s, r) => ({ q: 'Riesenplanet, kleiner Gesteinsplanet oder kein Planet?', s, right: r, wrong: ['ein Riesenplanet', 'ein kleiner Gesteinsplanet', 'kein Planet'].filter((x) => x !== r) });
  reg('G3-395', [
    RG('Jupiter', 'ein Riesenplanet'),
    RG('Mars', 'ein kleiner Gesteinsplanet'),
    RG('die Sonne', 'kein Planet'),
    RG('Saturn', 'ein Riesenplanet'),
    RG('der Mond', 'kein Planet'),
    RG('Venus', 'ein kleiner Gesteinsplanet'),
    ['Wie viele Planeten kreisen um unsere Sonne?', 'acht', 'neun', 'drei'],
  ]);
  // de3-medien-und-quellen (lesson 5): schlafen, Bildschirm, Bewegung
  reg('G3-604', [
    ['Wie viele Stunden Schlaf brauchen Kinder in deinem Alter jede Nacht?', 'etwa 9 bis 12 Stunden', 'etwa 4 bis 5 Stunden', 'etwa 20 Stunden'],
    ['Wie lange sollten Kinder sich jeden Tag viel bewegen?', 'mindestens eine Stunde', 'etwa fünf Minuten', 'gar nicht'],
    ['Ein Kind ist morgens immer müde. Was hilft?', 'früher ins Bett gehen', 'abends länger am Tablet spielen', 'das Frühstück weglassen'],
    ['Warum lieber keinen Bildschirm kurz vor dem Schlafen?', 'Man schläft dann schwerer ein.', 'Man wird davon sofort müde.', 'Die Augen ruhen sich dabei aus.'],
    ['Was ist eine Stunde Bewegung mit Spaß?', 'draußen Rad fahren und Fangen spielen', 'einen langen Film ansehen', 'den ganzen Nachmittag am Computer sitzen'],
    ['Dein Tagesstreifen geht von 7 Uhr bis 7 Uhr am nächsten Morgen. Wie viele Stunden sind das?', '24', '12', '7'],
  ]);
  // de3-maerchen-fabeln-sagen (lesson 3): eine Fabel als Comic (its own fables, data/literacy/lit-de-c2-3.js)
  const FB = require('../../data/literacy/lit-de-c2-3.js');
  reg('G3-455', [
    ...FB.FABLES.flatMap((F) => { const who = [...new Set(F.panels.map((p) => p[2]))]; return F.panels.map((p) => ({ q: `Wer ${p[3]} das in der Fabel „${F.title}“?`, s: '„' + p[1] + '“', right: p[2], wrong: who.filter((x) => x !== p[2]) })); }),
    ...FB.COMIC_DIFF.map((c) => [c.q, c.r, ...c.w]),
    ['Wie zeigt ein Comic, was eine Figur denkt?', 'mit einer Denkblase', 'mit einer Sprechblase', 'mit einer Überschrift'],
  ]);
  // END G5b
};
