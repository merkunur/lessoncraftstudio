/**
 * Batch SU-1 (2026-12-08): the German texts of the eleven English-only Klasse-1 types made German for the German
 * Sachunterricht year (types/_shared/su-de-1-german.js). Each English text a page can print -> the German a Klasse-1
 * teacher writes (du-form, short). A page text missing here makes the German page refuse, never print English.
 * Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 */
'use strict';
const S1 = require('../social/dk-social-1.js');

/** K-712 (German build only): each run of hallway lockers (dk-social-k.js lockers(): a #7FA7D9 rect, three vent lines
 *  and a knob per locker) is redrawn in the same box as a Garderobe: a wooden coat rail, a hook and a jacket for each
 *  locker, and a pair of Hausschuhe under it. A page without lockers is returned unchanged. */
const LOCKER = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#7FA7D9"[^>]*><\/rect>(?:<line[^>]*><\/line>){3}<circle[^>]*><\/circle>/g;
const RUN = new RegExp('(?:' + LOCKER.source + ')+', 'g');
function garderobe(html) {
  // colours from the SK palette (dk-social-k-art.js PAL), which the type's own verify holds every drawing to
  const INK = '#3A3530', JACKETS = ['#F39C40', '#6BB36B', '#D9534F', '#F4C542', '#8E6CC5'];
  const r1 = (v) => Math.round(v * 10) / 10;
  return html.replace(RUN, (run) => {
    const units = [...run.matchAll(LOCKER)].map((m) => m.slice(1, 5).map(Number));
    const x0 = units[0][0], x1 = units[units.length - 1][0] + units[units.length - 1][2], y = units[0][1], h = units[0][3];
    let out = `<g data-su-garderobe="1"><rect x="${r1(x0)}" y="${r1(y + 2)}" width="${r1(x1 - x0)}" height="5" rx="1.5" fill="#B07A4E" stroke="${INK}" stroke-width="1.2"></rect>`;
    units.forEach(([x, , w], i) => {
      const cx = x + w / 2, top = y + 12, bot = y + h * 0.62, sw = w * 0.34, bw = w * 0.42, c = JACKETS[i % JACKETS.length];
      out += `<path d="M${r1(cx)} ${r1(y + 6)} v4 q0 2.5 2.5 2.5" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"></path>`;
      out += `<path d="M${r1(cx - sw)} ${r1(top + 2)} Q${r1(cx)} ${r1(top - 2)} ${r1(cx + sw)} ${r1(top + 2)} L${r1(cx + bw)} ${r1(bot)} L${r1(cx - bw)} ${r1(bot)} Z" fill="${c}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"></path>`;
      out += `<line x1="${r1(cx)}" y1="${r1(top + 1)}" x2="${r1(cx)}" y2="${r1(bot)}" stroke="${INK}" stroke-width="0.9"></line>`;
      const sy = y + h - 4;
      out += `<ellipse cx="${r1(cx - 3)}" cy="${r1(sy)}" rx="3" ry="1.8" fill="${c}" stroke="${INK}" stroke-width="0.9"></ellipse><ellipse cx="${r1(cx + 3)}" cy="${r1(sy)}" rx="3" ry="1.8" fill="${c}" stroke="${INK}" stroke-width="0.9"></ellipse>`;
    });
    return out + '</g>';
  });
}

const GERMAN = {
  'K-726': {
    // the English verify reads the tie rule word for word; on the German page it reads the German rule
    textChecks: [{ drop: /the tie rule is not/, selector: '[data-sk-tie]', de: 'Haben zwei Bücher gleich viele Stimmen, stimmen wir neu ab.' }],
    labels: {
    'My vote: circle one book.': 'Meine Stimme: Kreise ein Buch ein.',
    'Our votes: color one box for each vote.': 'Unsere Stimmen: Male für jede Stimme ein Kästchen an.',
    'The book with the most votes wins. Color the star by the book that won.': 'Das Buch mit den meisten Stimmen gewinnt. Male seinen Stern an.',
    'If two books tie for the most votes, we vote again on just those two.': 'Haben zwei Bücher gleich viele Stimmen, stimmen wir neu ab.',
    'Did my book win?': 'Hat mein Buch gewonnen?',
    yes: 'ja',
    no: 'nein',
    'We all read the book that won.': 'Das Gewinnerbuch lesen wir alle.',
    'a new vote: choice 1': 'Neue Abstimmung: Vorschlag 1',
    'choice 2': 'Vorschlag 2',
  } },
  'K-713': { labels: {
    'me helping a friend': 'So helfe ich einem anderen Kind.',
  } },
  'K-706': { labels: {
    'At bedtime': 'Vor dem Schlafen',
    Playing: 'Spielen',
    '✂ cut out': '✂ ausschneiden',
    'me asleep': 'Ich schlafe.',
  } },
  'G1-657': { labels: {
    'The older person I asked:': 'Ich habe gefragt:',
    'When you were little, what games did you play?': 'Als du klein warst: Was hast du gespielt?',
    'When you were little, what did you eat for lunch?': 'Als du klein warst: Was hast du mittags gegessen?',
    'When you were little, how did you get to school?': 'Als du klein warst: Wie bist du zur Schule gekommen?',
    'draw the answer': 'Male die Antwort.',
    'draw one answer': 'Male eine Antwort.',
    'My own question:': 'Meine eigene Frage:',
    'When you were little,': 'Als du klein warst:',
    'I learned that': 'Ich weiß jetzt:',
    'writing lines': 'Schreiblinien',
  } },
  'K-702': { labels: {
    Day: 'Tag',
    taller: 'größer',
    'the same': 'gleich',
    leaves: 'Blätter',
  } },
  'K-712': {
    // review 2026-12-08: a German Grundschule hallway has a Garderobe (coat hooks, jackets, Hausschuhe), not the blue
    // American lockers the English scene draws in code; every locker run becomes a coat rail in the same box
    html: garderobe,
    labels: {
    or: 'oder',
    'one more class rule': 'noch eine Klassenregel',
  } },
  'K-710': { labels: {
    'my space bubble': 'meine Wohlfühlblase',
    'May I give you a hug?': 'Darf ich dich umarmen?',
    'Yes!': 'Ja!',
    'No, thank you.': 'Nein, danke.',
    'Both answers are OK.': 'Beide Antworten sind in Ordnung.',
    'Choose a hello': 'Wie möchtest du begrüßt werden?',
    hug: 'umarmen',
    'high five': 'abklatschen',
    wave: 'winken',
    'fist bump': 'Faust an Faust',
    'Stop, please.': 'Stopp, bitte.',
  } },
  'K-707': {
    textChecks: [{ drop: /the help-seeking line is not printed/, selector: '[data-dk-line]', de: 'Frag immer zuerst deine Eltern, bevor du mit jemandem mitgehst.' }],
    labels: {
    'Always check first with your grown-up before you go anywhere with anyone.': 'Frag immer zuerst deine Eltern, bevor du mit jemandem mitgehst.',
    'my trusted grown-up': 'meine Vertrauensperson',
    'where I would find them': 'wo ich sie finde',
  } },
  'G1-651': { labels: {
    'Write 1, 2, 3 to show the order of the steps.': 'Was machst du zuerst? Schreibe 1, 2, 3.',
    'I need help.': 'Ich brauche Hilfe.',
    'Tell a grown-up.': 'Hol Hilfe!',
    'No!': 'Nein!',
    'Say No!': 'Sag Nein!',
    'Go away.': 'Geh weg!',
    'Trace the three steps:': 'Spure die drei Schritte nach:',
    'No! Go! Tell!': 'Nein! Weg! Hilfe!',
    'trace word No! Go! Tell!': 'zum Nachspuren: Nein! Weg! Hilfe!',
    'me saying No! with my hand': 'So sage ich mit der Hand Nein!',
    'Who can I tell?': 'Wem kann ich es erzählen?',
    'at school': 'in der Schule',
    'I can tell': 'Ich erzähle es',
    'at recess': 'in der Pause',
    'at home': 'zu Hause',
    'writing lines': 'Schreiblinien',
    'If the first grown-up does not listen, I': 'Wenn der erste Erwachsene mir nicht zuhört, dann',
  } },
  'K-716': { labels: {
    'long ago': 'früher',
    today: 'heute',
    'a toy a grown-up at home played with long ago': 'Damit hat jemand aus meiner Familie früher gespielt.',
  } },
  'G1-658': {
    // a German page never deals the yellow US bus (its picture says SCHOOL BUS) or the lunch pail: both pairs and their
    // sentences are left out for the one German build (the English bank is restored at once). Walking to school is not
    // «long ago» in Germany (the Schulweg is walked today), so the pail pair goes too.
    swap() {
      const pics = S1.THEN_NOW_PICS, sents = S1.THEN_NOW_SENTENCES;
      S1.THEN_NOW_PICS = pics.filter((x) => !['school-bus', 'walk-pail'].includes(x.id));
      // two sentences without a picture take the places of the two left out (a page needs a long-ago and a today one to
      // choose from whatever pictures were dealt)
      S1.THEN_NOW_SENTENCES = sents.filter((x) => !['bus', 'pail'].includes(x.id)).concat([
        { id: 'stove', time: 'long ago', text: 'In winter the teacher lights the stove in our classroom.' },
        { id: 'printer', time: 'today', text: 'We print our pictures on a printer.' }]);
      return () => { S1.THEN_NOW_PICS = pics; S1.THEN_NOW_SENTENCES = sents; };
    },
    labels: {
      'long ago': 'früher',
      today: 'heute',
      'a game on a tablet': 'ein Spiel auf dem Tablet',
      'a computer': 'ein Computer',
      'a big school': 'eine große Schule',
      'a one-room school': 'eine Schule mit nur einem Klassenzimmer',
      'a hoop and stick': 'ein Reifen und ein Stock',
      'a pen you dip in ink': 'eine Feder, die man in Tinte taucht',
      'A child said:': 'Ein Kind sagt:',
      '“We watch a video in class.”': '„Wir schauen in der Klasse ein Video.“',
      '“I type on a computer at school.”': '„Ich schreibe in der Schule am Computer.“',
      '“I write on a small slate.”': '„Ich schreibe mit dem Griffel auf meine Schiefertafel.“',
      '“I play a game on a tablet.”': '„Ich spiele ein Spiel auf dem Tablet.“',
      '“I dip my pen in ink.”': '„Ich tauche meine Feder in die Tinte.“',
      '“Big and little children learn in one room.”': '„Große und kleine Kinder lernen in einem Raum.“',
      // «Ich möchte früher in die Schule gehen» would mean «earlier»: the choice names the school of long ago or today
      'I would like to go to school': 'Ich möchte in die Schule von',
      because: 'gehen, weil',
      '“In winter the teacher lights the stove in our classroom.”': '„Im Winter heizt die Lehrerin den Ofen in unserer Klasse.“',
      '“We print our pictures on a printer.”': '„Wir drucken unsere Bilder mit dem Drucker aus.“',
      'writing lines': 'Schreiblinien',
    },
  },
};

module.exports = { GERMAN };
