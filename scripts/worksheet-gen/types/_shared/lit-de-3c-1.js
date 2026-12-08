/**
 * lit-de-3c-1.js — the first eight modes of Batch DE-3c (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07;
 * lines de-3-220 … de-3-225, de-3-243 and de-3-244 of lcs-stage-d/stage-f/batch-de-3c/LINES.md):
 *   G3-691 klassenrat   the Klassenrat: the procedure and the three roles; 1 three concerns sorted (Lob, Problem,
 *                       Vorschlag) and the slip with one sentence; 2 the same and notes to both questions; 3 the notes
 *                       and two solutions of one's own
 *   G3-692 ichbotschaft quarrel scenes with a Du-Botschaft: 1 the Ich-Botschaft built from bricks (each brick names the
 *                       thing of its own scene), 2 written by the child, 3 and the answer of the other child
 *   G3-693 diskussion   a class question and the Beitragsleiter; 1 four contributions judged (on the topic or not) and
 *                       a starter chosen, 2 and the own contribution noted beforehand, 3 the contribution with a
 *                       counter-reason; the observation sheet on page 2 (3: and the observer's summary)
 *   G3-694 argument     a school question and the Argumente-Burger; 1 reasons sorted (for, against, no reason) and
 *                       the burger, 2 two own reasons with examples, 3 and a counter-reason answered; the class vote
 *   G3-695 nachfragen   three contributions (a holiday, a trip, a game); 1 the right summary ticked, 2 a summary and a
 *                       question written, 3 and a feedback sentence
 *   G3-696 dusie        six people and one request in a du and a Sie form; 1 matched, 2 and gap sentences (the
 *                       person spoken to decides, never the verb), 3 and a request written for two people
 *   G3-697 aufbau       the tension curve and a story in paragraphs; 1 three paragraphs placed, 2 six, 3 five and the
 *                       missing Einleitung written
 *   G3-698 schreibplan  the group plan for a Reizwort: the idea cluster (a corner a child) and the five fields; 1 with
 *                       choice pictures, 2 with keywords, 3 and two endings compared
 * Every closed item carries its key (data-c3-key, never printed); where answers stand is drawn by the seeded rng and
 * gated over 400 seeds a level (qa/verify-f-de-3c.js). Texts and facts: data/literacy/lit-de-3c.js.
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const A = require('./lit-de-3c-art.js');
const B = require('../../data/literacy/lit-de-3c.js');
const { T, C, W, IW, esc, card, row, col, head, small, label, wrap, text, art, pic, picBox, box, drawBox, num, letter, writeRow, writeRows, fieldRow, tile, tick, opt, chip, zone, teacherPage, childPage, take, shuffleUnpatterned, patterned, L2A } = K;
const MODES = {};
const LETTERS = 'ABCDEFGH';
/** the copy number of the page (1, 2, 3 …) */
const vNo = (ctx) => Math.max(1, Number((ctx && (ctx.seedVariant || ctx.variant)) || 1));
/** a zone that takes the free height of the page */
const grow = (z) => z.replace(/^<div data-c3-zone="([^"]+)" style="width:675px;/, '<div data-c3-zone="$1" style="width:675px;display:flex;flex:1 1 auto;');
const fillCard = (inner, attrs = '', cls = 'l2-card') => card(inner, W, 'auto', attrs, 'display:flex;flex-direction:column;gap:3px;padding:6px 14px;flex:1 1 auto;justify-content:space-between', cls);
const plain = (inner, attrs = '', cls = 'l2-card', extra = '') => card(inner, W, 'auto', attrs, 'display:flex;flex-direction:column;gap:3px;padding:6px 14px;' + extra, cls);
/** a closed item: options with tick boxes in a row */
const item = (id, key, options, style = '', size = 22) => `<div data-c3-item="${id}" data-c3-key="${esc(key)}" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;${style}">${options.map(([w, r]) => opt(w, r, '', size)).join('')}</div>`;
/** a box to write a letter or a number in, as a closed item */
const keyBox = (id, key, size = 32) => `<div data-c3-item="${id}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${box(size, size)}</div>`;
/** a speech bubble of HTML with its tail; w = its width */
const bubble = (html, w, size = 15, lh = 20, attrs = '', tailDir = 'down') => `<div class="l2-card c3-bub c3-bub-${tailDir}" data-dk-box${attrs ? ' ' + attrs : ''} style="position:relative;width:${w}px;box-sizing:border-box;padding:6px 10px;border:2px solid ${T.ink};border-radius:14px;background:#FFFFFF">${text(html, w - 24, size, lh)}</div>`;
/** the tails of the bubbles (CSS triangles: an ink one and a white one inside it) */
const CSS = `.c3-bub::before,.c3-bub::after{content:'';position:absolute;width:0;height:0;border-style:solid}
.c3-bub-down::before{left:20px;bottom:-12px;border-width:12px 8px 0 8px;border-color:${T.ink} transparent transparent transparent}
.c3-bub-down::after{left:22px;bottom:-8px;border-width:9px 6px 0 6px;border-color:#FFFFFF transparent transparent transparent}
.c3-bub-left::before{left:-12px;top:10px;border-width:8px 12px 8px 0;border-color:transparent ${T.ink} transparent transparent}
.c3-bub-left::after{left:-8px;top:12px;border-width:6px 9px 6px 0;border-color:transparent #FFFFFF transparent transparent}`;
/** a word store */
const store = (title, words, w = W, extra = '') => card(`<span class="d3-label c3-label" style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;color:${T.teal};white-space:nowrap" data-dk-box>${esc(title)}</span><div style="display:flex;flex-wrap:wrap;gap:5px 6px">${words.map((x) => K.tile(x)).join('')}</div>`,
  w, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:5px 12px;' + extra, 'l2-card l2-cream');
const quote = (s) => `„${s}“`;

/* ================================================================ G3-691 Der Klassenrat */
MODES.klassenrat = (lv, rng) => {
  const steps = [[A.bell, 'Die Leitung eröffnet den Klassenrat.'], [A.paper, 'Die Anliegen werden vorgelesen.'], [A.bubbles, 'Alle sprechen nacheinander darüber.'], [A.hand, 'Die Klasse stimmt über eine Lösung ab.'], [A.notebook, 'Die Protokollantin oder der Protokollant schreibt die Lösung auf.']];
  const sw = Math.floor((W - 4 * 6) / 5);
  const strip = `<div style="display:flex;gap:6px;width:${W}px">${steps.map(([ic, t], i) => card(`<div style="display:flex;align-items:center;gap:6px">${num(i + 1)}${art(ic(30))}</div>${wrap(esc(t), sw - 16, 13, 16)}`, sw, 'auto', `data-c3-step="${i + 1}"`, 'display:flex;flex-direction:column;gap:3px;padding:5px 7px', 'l2-card l2-cream')).join('')}</div>`;
  const roles = [['leitung', 'Leitung', 'leitet das Gespräch und ruft auf'], ['protokoll', 'Protokollant/in', 'schreibt die Lösungen auf'], ['zeit', 'Zeitwächter', 'achtet auf die Zeit']];
  const rw = Math.floor((W - 12) / 3);
  const roleRow = `<div style="display:flex;gap:6px;width:${W}px">${roles.map(([k, n, t]) => card(`${art(A.ROLE_ICON[k](36))}<div style="display:flex;flex-direction:column">${label(n, '', 'font-size:15px;color:' + T.teal)}${wrap(esc(t), rw - 70, 12.5, 15)}</div>`, rw, 52, `data-c3-role="${k}"`, 'display:flex;align-items:center;gap:8px;padding:4px 8px')).join('')}</div>`;
  const zones = [zone('ablauf', strip), zone('rollen', roleRow)];
  const meta = { roles: 'Leitung, Protokollant/in, Zeitwächter' };
  if (lv < 3) {
    // three example concerns: always one Lob (a child must meet every kind), the other two a problem or a suggestion
    const picks = rng.shuffle(take(rng, B.ANLIEGEN.filter((a) => a[1] === 'lob'), 1).concat(take(rng, B.ANLIEGEN.filter((a) => a[1] !== 'lob'), 2)));
    meta.anliegen = picks.map((p) => p[1]);
    const kinds = ['lob', 'problem', 'vorschlag'];
    zones.push(zone('ueben', plain(`${head('Übung: Was ist das für ein Anliegen? Kreuze an.')}${picks.map(([s, k], i) => `<div style="display:flex;flex-direction:column;gap:2px;padding:2px 0">${row(`${num(i + 1)}${wrap(esc(s), IW - 40, 14, 18)}`, 8, 'align-items:flex-start')}${item('a' + i, k, kinds.map((x) => [B.ANLIEGEN_KINDS[x], x === k]), 'padding-left:38px;gap:26px')}</div>`).join('')}`, '', 'l2-card', 'gap:4px')));
  }
  const ticks = `<div style="display:flex;gap:18px">${['Ich lobe …', 'Ich habe ein Problem mit …', 'Ich schlage vor …'].map((s) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}${label(s, '', 'font-size:14px')}</div>`).join('')}</div>`;
  const rh = lv === 2 ? 39 : 40;
  let slip = `${head('Mein Klassenrats-Zettel: Kreuze an, was du sagen möchtest.')}${ticks}`;
  if (lv === 1) slip += `${fieldRow('Mein Anliegen:', IW, rh, 120)}${writeRow(IW, rh)}`;
  else slip += `${fieldRow('Worum geht es?', IW, rh, 130)}${writeRow(IW, rh)}${fieldRow('Was wünsche ich mir?', IW, rh, 165)}${writeRow(IW, rh)}`;
  if (lv === 3) slip += `${small('Wenn du ein Problem nennst: Schreibe zwei Lösungen auf.')}${fieldRow('Lösung 1:', IW, rh, 80)}${writeRow(IW, rh)}${fieldRow('Lösung 2:', IW, rh, 80)}${writeRow(IW, rh)}`;
  slip += `${fieldRow('Das beschließt die Klasse:', IW, rh, 205)}${lv < 3 ? writeRow(IW, rh) : ''}`;
  zones.push(grow(zone('zettel', fillCard(slip, 'data-c3-slip="1"', 'l2-card l2-lead'))));
  meta.zettel = lv === 1 ? 'Anliegen in einem Satz' : lv === 2 ? 'Notizen zu beiden Fragen' : 'Notizen und zwei Lösungen';
  return { html: zones.join(''), meta, extraPages: [teacherPage('Der Klassenrat', [
    { label: 'So arbeitet die Klasse', text: 'Der Klassenrat trifft sich jede Woche im Sitzkreis. Drei Kinder übernehmen eine Rolle: Die Leitung eröffnet, liest die Anliegen vor und ruft auf. Die Protokollantin oder der Protokollant schreibt die Lösungen auf. Der Zeitwächter achtet darauf, dass die Zeit reicht. Vorher bereitet jedes Kind sein Anliegen auf dem Zettel vor und wirft ihn in den Klassenrats-Briefkasten. Ein Lob nennt, was jemand gut gemacht hat. Ein Problem beschreibt, was gestört hat, ohne schon eine Lösung zu nennen. Ein Vorschlag sagt, was die Klasse tun könnte. Im Klassenrat sucht die Klasse gemeinsam nach einer Lösung und stimmt ab; die Protokollantin oder der Protokollant trägt den Beschluss ein.' + (lv === 3 ? ' Auf Stufe 3 bringen die Kinder, die ein Problem nennen, zwei eigene Lösungen mit.' : '') },
    { label: 'Lösungen dieser Seite', text: meta.anliegen ? meta.anliegen.map((k, i) => `${i + 1}. ${B.ANLIEGEN_KINDS[k]}`).join('\n') : 'Auf dieser Stufe gibt es keine Übung mit festen Lösungen: Die Kinder schreiben ihr eigenes Anliegen.', pre: true, small: true },
  ])] };
};

/* ================================================================ G3-692 Ich-Botschaften */
MODES.ichbotschaft = (lv, rng, ctx) => {
  const n = lv === 3 ? 2 : 3;
  const sits = take(rng, B.STREIT, n);
  const meta = { scenes: sits.map((s) => s.id) };
  const pattern = card(`<div style="display:flex;align-items:center;gap:8px">${head('So baust du eine Ich-Botschaft:')}${['Ich fühle mich …,', 'weil …', 'Ich wünsche mir, dass …'].map((s, i) => `<div class="l2-card" data-dk-box style="padding:3px 10px;background:${[T.tealSoft, T.coralSoft, '#FFF4CF'][i]}">${label(s, '', 'font-size:15px')}</div>`).join('')}</div>`,
    W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:5px 12px', 'l2-card l2-cream');
  const zones = [zone('muster', pattern), zone('gefuehle', store('Gefühlswörter:', B.GEFUEHLE))];
  // the bricks of Stufe 1: the weil bricks (A …) and the wish bricks (1 …), each with one brick that fits no scene
  let weilB = [], wishB = [];
  if (lv === 1) {
    const lure = rng.pick(B.STREIT.filter((s) => !sits.includes(s)));
    weilB = shuffleUnpatterned(rng, sits.concat([lure]), () => false).map((s, i) => ({ s, L: LETTERS[i] }));
    wishB = rng.shuffle(sits.concat([lure])).map((s, i) => ({ s, L: String(i + 1) }));
    meta.lure = lure.id;
    zones.push(zone('bausteine', card(`<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 0">${label('weil …', '', 'color:' + C.codeRed)}${weilB.map((b) => `<div style="display:flex;align-items:flex-start;gap:5px">${letter(b.L)}${wrap(esc(b.s.weil) + '.', 280, 13, 16)}</div>`).join('')}</div>` +
      `<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 0">${label('Ich wünsche mir, dass …', '', 'color:' + C.codeRed)}${wishB.map((b) => `<div style="display:flex;align-items:flex-start;gap:5px">${num(b.L)}${wrap(esc(b.s.wish) + '.', 280, 13, 16)}</div>`).join('')}</div>`,
    W, 'auto', 'data-c3-bricks="1"', 'display:flex;gap:12px;padding:5px 12px')));
  }
  const scene = (s, i) => {
    const thing = s.pic ? picBox(s.pic, lv === 1 ? 40 : 46) : art(A.svg(52, 42, `<g transform="translate(26 21)">${require('./sv-b-art.js').drawingPaper(0, 0, 50)}</g>`, 'data-c3-figure="bild"'));
    return `<div style="display:flex;flex-direction:column;gap:6px;width:200px;flex-shrink:0">${bubble(esc(s.du), 200, 14, 18, `data-c3-du="${s.id}"`)}<div style="display:flex;align-items:flex-end;gap:4px;padding-top:2px">${art(A.quarrel(140, lv === 1 ? 52 : 70, i * 2 + (lv - 1)))}${thing}</div></div>`;
  };
  const rw = IW - 214;
  const cards = sits.map((s, i) => {
    let right;
    if (lv === 1) {
      const wl = weilB.find((b) => b.s === s).L, wn = wishB.find((b) => b.s === s).L;
      right = `<div style="display:flex;flex-direction:column;gap:8px;width:${rw}px">${row(`${label('Ich fühle mich')}${writeRow(150, 40)}${label(', weil')}${keyBox('w' + i, wl)}${label('.')}`, 6, 'align-items:flex-end')}${row(`${label('Ich wünsche mir, dass')}${keyBox('n' + i, wn)}${label('.')}`, 6, 'align-items:flex-end')}</div>`;
    } else {
      right = `<div style="display:flex;flex-direction:column;gap:2px;width:${rw}px">${fieldRow('Ich fühle mich', rw, 40, 118)}${writeRow(rw, 40)}${fieldRow('Ich wünsche mir,', rw, 40, 132)}`;
      if (lv === 3) right += `${label('Das andere Kind antwortet:', '', 'color:' + T.teal + ';padding-top:4px')}${writeRow(rw, 40)}${writeRow(rw, 40)}`;
      right += '</div>';
    }
    return card(`${scene(s, i)}${right}`, W, 'auto', `data-c3-scene="${s.id}"`, 'display:flex;gap:12px;padding:6px 12px;align-items:center');
  });
  zones.push(grow(zone('szenen', `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-between">${cards.join('')}</div>`)));
  if (lv === 3) zones.push(zone('eingehen', small('So geht das andere Kind auf dich ein: „Das wusste ich nicht.“ · „Das tut mir leid.“ · „Ich mache das ab jetzt so: …“', '', 'padding:0 4px')));
  const sol = sits.map((s, i) => `${i + 1}. „${s.du}“ → Ich fühle mich (zum Beispiel) ${s.id === 'mitspielen' ? 'ausgeschlossen' : s.id === 'bild' ? 'gekränkt' : 'genervt'}, weil ${s.weil}. Ich wünsche mir, dass ${s.wish}.` +
    (lv === 1 ? ` (weil-Baustein ${weilB.find((b) => b.s === s).L}, Wunsch-Baustein ${wishB.find((b) => b.s === s).L})` : '') + (lv === 3 ? ` Antwort zum Beispiel: „${s.answer}“` : '')).join('\n');
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'Bausteine' : lv === 2 ? 'selbst formulieren' : 'mit Antwort' }, extraPages: [teacherPage('Ich-Botschaften im Streit', [
    { label: 'So arbeitet die Klasse', text: 'Eine Du-Botschaft macht dem anderen einen Vorwurf („Du nimmst immer …!“). Eine Ich-Botschaft sagt, wie es mir geht, warum, und was ich mir wünsche. Dann kann das andere Kind zuhören, ohne sich angegriffen zu fühlen. Lesen Sie die Szenen mit verteilten Rollen und üben Sie den Wechsel mündlich, bevor die Kinder schreiben.' + (lv === 1 ? ' Auf Stufe 1 passt jeder Baustein zu genau einer Szene, weil er das Ding der Szene nennt; ein weil-Baustein und ein Wunsch-Baustein passen zu keiner Szene.' : '') + (lv === 3 ? ' Auf Stufe 3 schreiben die Kinder auch die Antwort des anderen Kindes: Es zeigt, dass es zugehört hat, und sagt, was es ändern will.' : ''), small: false },
    { label: 'Lösungen dieser Seite (Gefühlswörter sind frei)', text: sol, pre: true, small: true },
  ])] };
};

/* ================================================================ G3-693 Diskutieren */
const refName = (t) => (/^Ich stimme (\p{Lu}\p{Ll}+) zu/u.exec(t) || [])[1];
MODES.diskussion = (lv, rng, ctx) => {
  const D = B.DISKUSSION[(vNo(ctx) - 1) % B.DISKUSSION.length];
  const meta = { frage: D.id };
  const qcard = card(`${art(A.bubbles(46))}<div style="display:flex;flex-direction:column;gap:2px">${small('Unsere Frage für die Diskussion:')}${wrap(esc(D.frage), IW - 70, 19, 27, 'data-c3-frage="1"', "font-family:'Baloo 2',cursive;color:" + T.teal)}</div>`, W, 'auto', '', 'display:flex;align-items:center;gap:12px;padding:6px 14px', 'l2-card l2-lead');
  // the Beitragsleiter: a ladder, the highest rung on top
  const rungs = B.LEITER.slice().reverse();
  const lh = 34;
  const ladder = A.svg(46, rungs.length * lh + 8, `<path d="M8 2 L8 ${rungs.length * lh + 6} M38 2 L38 ${rungs.length * lh + 6}" stroke="${C.codeBrown}" stroke-width="5" stroke-linecap="round"/>` + rungs.map((_, i) => `<path d="M8 ${i * lh + 20} L38 ${i * lh + 20}" stroke="${C.codeBrown}" stroke-width="4"/>`).join(''), 'data-c3-icon="leiter"');
  const lad = card(`<div style="display:flex;flex-direction:column;gap:2px">${head('Die Beitragsleiter: So knüpfst du an andere an')}<div style="display:flex;gap:10px">${art(ladder)}<div style="display:flex;flex-direction:column">${rungs.map((s) => `<div style="height:${lh}px;display:flex;align-items:center">${label(s, 'data-c3-rung="1"', 'font-size:15px')}</div>`).join('')}</div></div></div>`, W, 'auto', '', 'padding:5px 14px', 'l2-card l2-cream');
  const zones = [zone('frage', qcard), zone('leiter', lad)];
  if (lv < 3) {
    // four contributions: one or two off the topic; a contribution that agrees with someone comes after that child
    // the first contribution opens the discussion (it is given, not ticked): the others can answer it
    const opener = D.beitraege[0], rest = D.beitraege.slice(1);
    let pick;
    for (let t = 0; t < 400; t++) {
      const off = rng.pick([1, 2, 2]);
      const p = take(rng, rest.filter((b) => !b[2]), off).concat(take(rng, rest.filter((b) => b[2]), 4 - off));
      const s = rng.shuffle(p);
      const ok = s.every((b, i) => { const r = refName(b[1]); const j = s.findIndex((x) => x[0] === r); return !r || r === opener[0] || (j >= 0 && j < i); });
      if (ok && !patterned(s.map((b) => b[2]))) { pick = s; break; }
    }
    meta.beitraege = pick.map((b) => b[0] + ':' + (b[2] ? 'Thema' : 'ab'));
    zones.push(zone('beitraege', plain(`${head('Aus einer Diskussion: Bleibt das Kind beim Thema? Kreuze an.')}${row(`${label(opener[0] + ':', '', 'width:56px;color:' + T.teal)}${wrap(esc(opener[1]), IW - 70, 14, 18)}`, 6, 'align-items:flex-start;padding-bottom:3px;border-bottom:1.5px dashed ' + T.grid)}${small('So geht die Diskussion weiter:')}${pick.map(([n, t, on], i) => `<div style="display:flex;flex-direction:column;gap:2px">${row(`${label(n + ':', '', 'width:56px;color:' + T.teal)}${wrap(esc(t), IW - 70, 14, 18)}`, 6, 'align-items:flex-start')}${item('b' + i, on ? 'thema' : 'ab', [['bleibt beim Thema', on], ['schweift ab', !on]], 'padding-left:62px;gap:30px')}</div>`).join('')}`, '', 'l2-card', 'gap:4px')));
  }
  const rh = lv === 2 ? 37 : 40;
  let own;
  if (lv === 1) own = `${head('Mein Beitrag: Wähle einen Satzanfang von der Leiter und schreibe ihn weiter.')}${writeRow(IW, rh)}${writeRow(IW, rh)}${writeRow(IW, rh)}`;
  else {
    const link = `<div style="display:flex;align-items:flex-end;gap:8px;width:${IW}px">${label('In der Diskussion knüpfe ich an den Beitrag von')}${writeRow(170, rh)}${label('an.')}</div>`;
    own = lv === 2 ? `${head('Notiere vor der Diskussion deine Meinung und deinen Grund.')}${fieldRow('Meine Meinung:', IW, rh, 125)}${fieldRow('Mein Grund:', IW, rh, 100)}${link}`
      : `${head('Notiere vor der Diskussion deine Meinung und deinen Grund.')}${fieldRow('Meine Meinung:', IW, rh, 125)}${fieldRow('Mein Grund:', IW, rh, 100)}${writeRow(IW, rh)}${fieldRow('Ein Kind könnte dagegen sagen:', IW, rh, 245)}${fieldRow('Darauf antworte ich:', IW, rh, 170)}${writeRow(IW, rh)}${link}`;
  }
  zones.push(grow(zone('eigen', fillCard(own))));
  // the observation sheet (page 2): the observer counts what each child does, in the third person
  const cols = ['bleibt beim Thema', 'schweift vom Thema ab', 'zusätzlich: knüpft an einen Beitrag an'];
  const nw = 160, cw = Math.floor((IW - nw - 6) / 3);
  const hdr = `<div style="display:flex;gap:2px">${card(label('Name', '', 'font-size:14px'), nw, 44, '', 'display:flex;align-items:center;padding:0 8px', 'l2-card l2-cream')}${cols.map((c) => card(wrap(esc(c), cw - 16, 13.5, 16, '', 'text-align:center'), cw, 44, '', 'display:flex;align-items:center;justify-content:center;padding:0 6px', 'l2-card l2-cream')).join('')}</div>`;
  const rows = Array.from({ length: lv === 3 ? 7 : 9 }, () => `<div style="display:flex;gap:2px">${card(writeRow(nw - 14, 38), nw, 46, '', 'display:flex;align-items:flex-end;padding:0 6px 3px')}${cols.map(() => card('', cw, 46)).join('')}</div>`).join('');
  let obs = `${head('Beobachtungsbogen für das Beobachterkind')}${small('Schreibe die Namen der Kinder auf, die sprechen. Mache bei jedem Beitrag einen Strich: bleibt beim Thema oder schweift ab. Knüpft der Beitrag an einen anderen Beitrag an, mache zusätzlich einen Strich bei „knüpft an“.')}<div style="display:flex;flex-direction:column;gap:2px">${hdr}${rows}</div>`;
  if (lv === 3) obs += `${head('Das Ergebnis der Diskussion in zwei Sätzen:')}${writeRows(3, IW, 40, 2)}`;
  return { html: zones.join(''), meta: { ...meta, beitrag: lv === 1 ? 'Satzanfang wählen' : lv === 2 ? 'Beitrag notieren' : 'mit Gegengrund' }, extraPages: [
    childPage('Beobachtungsbogen', card(obs, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px'), 'observe'),
    teacherPage('Diskutieren: beim Thema bleiben', [
      { label: 'So arbeitet die Klasse', text: `Die Klasse diskutiert die Frage „${D.frage}“ im Sitzkreis, etwa zehn Minuten lang (Klassen-Timer). Vorher üben die Kinder die Satzanfänge der Beitragsleiter: Wer anknüpft, nennt das Kind, auf das er antwortet. Ein oder zwei Beobachterkinder füllen Seite 2 aus und berichten am Ende, wie oft die Kinder beim Thema geblieben sind, angeknüpft haben oder abgeschweift sind.` + (lv === 3 ? ' Auf Stufe 3 fassen die Beobachter das Ergebnis in zwei Sätzen zusammen.' : '') },
      { label: 'Lösungen dieser Seite', text: meta.beitraege ? meta.beitraege.map((b, i) => `${i + 1}. ${b.split(':')[0]}: ${b.endsWith('Thema') ? 'bleibt beim Thema' : 'schweift ab'}`).join('\n') : 'Auf dieser Stufe gibt es keine Übung mit festen Lösungen.', pre: true, small: true },
    ])] };
};

/* ================================================================ G3-694 Meinung begründen */
MODES.argument = (lv, rng, ctx) => {
  const M = B.MEINUNG[(vNo(ctx) - 1) % B.MEINUNG.length];
  const meta = { frage: M.id };
  const vote = `<div style="display:flex;flex-direction:column;gap:3px">${['vorher', 'nachher'].map((w) => `<div style="display:flex;align-items:center;gap:6px">${label('Abstimmung ' + w + ':', '', 'width:150px;font-size:14px')}${label('ja', '', 'font-size:14px')}${box(44, 26)}${label('nein', '', 'font-size:14px')}${box(44, 26)}</div>`).join('')}</div>`;
  const qcard = card(`<div style="display:flex;flex-direction:column;gap:2px">${small('Unsere Frage:')}${wrap(esc(M.frage), 330, 18, 25, 'data-c3-frage="1"', "font-family:'Baloo 2',cursive;color:" + T.teal)}</div>${vote}`, W, 'auto', '', 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 14px', 'l2-card l2-lead');
  const zones = [zone('frage', qcard)];
  if (lv === 1) {
    // six statements: two of each kind, in an order without a pattern
    const picks = ['dafuer', 'dagegen', 'kein'].flatMap((k) => take(rng, M.saetze.filter((s) => s[1] === k), 2));
    let s = rng.shuffle(picks);
    for (let t = 0; t < 200 && (s[0][1] === s[1][1] && s[1][1] === s[2][1]); t++) s = rng.shuffle(picks);
    meta.saetze = s.map((x) => x[1]);
    zones.push(zone('kasten', plain(`${head('Der Gründekasten: Spricht der Satz für Ja (dafür), für Nein (dagegen) oder ist er gar kein Grund? Kreuze an.')}${s.map(([t, k], i) => `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${wrap(esc(t), 300, 13, 16)}${item('g' + i, k, ['dafuer', 'dagegen', 'kein'].map((x) => [B.SIDE_NAME[x], x === k]), 'gap:12px', 20)}</div>`).join('')}`, '', 'l2-card', 'gap:3px')));
  }
  // the burger: bun, two fillings, bun
  const rh = lv === 1 ? 34 : 38;
  const layer = (bg, radius, title, sub, rowsN, extra = '') => card(`<div style="display:flex;align-items:baseline;gap:8px">${label(title, '', 'font-size:15px')}${small(sub, '', 'display:inline')}</div>${Array.from({ length: rowsN }, () => writeRow(IW - 20, rh)).join('')}${extra}`,
    W, 'auto', '', `display:flex;flex-direction:column;gap:1px;padding:${lv === 1 ? 2 : 4}px 14px;background:${bg};border-color:${T.ink};border-radius:${radius}`);
  const ex = lv === 1 ? 0 : 1;
  const burger = [
    layer('#F3C98B', '46px 46px 12px 12px', 'Meinung', 'Ich finde, …', 1),
    layer('#BFE3A8', '10px', 'Grund 1', lv === 1 ? 'weil … / denn … (aus dem Kasten)' : 'weil … / denn …', 1 + ex, ex ? small('zum Beispiel: …', '', 'padding-left:2px') : ''),
    layer('#FFE08A', '10px', 'Grund 2', lv === 1 ? 'Außerdem … (aus dem Kasten)' : 'Außerdem …', 1 + ex),
    lv === 3 ? layer('#F6B8A8', '10px', 'Gegengrund', 'Manche sagen, dass … Aber …', 2) : '',
    layer('#E9B877', '12px 12px 40px 40px', 'Schluss', 'Deshalb …', 1),
  ].join('');
  zones.push(grow(zone('burger', `<div style="display:flex;flex-direction:column;gap:5px;flex:1 1 auto;justify-content:space-between" data-c3-burger="1">${burger}</div>`)));
  const lab = (t) => `<span class="d3-label c3-label" style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;color:${T.teal};white-space:nowrap" data-dk-box>${esc(t)}</span>`;
  const words = (t) => `<span class="c3-label" data-dk-box style="font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;color:${T.ink};white-space:nowrap">${esc(t)}</span>`;
  zones.push(zone('woerter', card(`${lab('Wörter zum Begründen:')}${words('weil, denn, außerdem, zum Beispiel')}${lab('·')}${lab('Für den Schluss:')}${words('deshalb')}`, W, 'auto', 'data-c3-store="1"', 'display:flex;align-items:center;gap:8px;padding:8px 12px', 'l2-card l2-cream')));
  return { html: zones.join(''), meta: { ...meta, burger: lv === 1 ? 'Gründe aus dem Kasten' : lv === 2 ? 'zwei eigene Gründe' : 'mit Gegengrund' }, extraPages: [teacherPage('Meinung sagen und begründen', [
    { label: 'So arbeitet die Klasse', text: `Die Klasse stimmt zuerst über die Frage „${M.frage}“ ab (Klassendiagramm). Dann baut jedes Kind seinen Argumente-Burger: oben die Meinung, in der Mitte zwei Gründe, unten der Schluss mit „Deshalb …“. Mit „denn“ bleibt ein Satz aus dem Kasten so, wie er ist; nach „weil“ wandert das Verb ans Ende („…, weil viele Kinder müde sind.“). Nach dem Austausch stimmt die Klasse noch einmal ab und vergleicht.` + (lv === 3 ? ' Auf Stufe 3 nennt jedes Kind einen Gegengrund und antwortet darauf.' : '') },
    { label: 'Lösungen dieser Seite', text: meta.saetze ? meta.saetze.map((k, i) => `${i + 1}. ${B.SIDE_NAME[k]}`).join('\n') : 'Auf dieser Stufe gibt es keine Übung mit festen Lösungen: Die Kinder finden eigene Gründe.', pre: true, small: true },
  ])] };
};

/* ================================================================ G3-695 Nachfragen und zusammenfassen */
MODES.nachfragen = (lv, rng) => {
  const kinds = ['ferien', 'ausflug', 'spiel'];
  const picks = pageDraw(rng, () => kinds.map((k) => rng.pick(B.BEITRAEGE.filter((b) => b.kind === k))), (ps) => (lv === 1 ? ps.map((p) => p.sums) : []));
  const orders = pageOrders(rng, picks.map((p) => p.sums));
  const meta = { beitraege: picks.map((p) => p.id) };
  const rh = lv === 3 ? 34 : 38;
  const cards = picks.map((p, i) => {
    let body = `<div style="display:flex;align-items:flex-start;gap:8px">${num(i + 1)}<div style="display:flex;flex-direction:column;gap:1px">${label(B.BEITRAG_KINDS[p.kind].replace('{who}', p.who) + ':', '', 'font-size:14px;color:' + T.teal)}${bubble(esc(p.text), IW - 40, 14, 18, `data-c3-beitrag="${p.id}"`, 'left')}</div></div>`;
    if (lv === 1) {
      const o = orders[i];
      body += `<div data-c3-item="s${i}" data-c3-key="${esc(p.sums.find((s) => s[1])[0])}" style="display:flex;flex-direction:column;gap:3px;padding-left:36px">${o.map(([s, r]) => opt(s, r, '', 20).replace('class="c3-optw"', 'class="c3-optw" style="font-size:13px"')).join('')}</div><div style="padding-left:36px">${fieldRow('Meine Frage:', IW - 36, 38, 105)}</div>`;
    } else {
      const st = B.SUM_START[p.kind].replace(' …?', '').replace(' …', '');
      body += `<div style="display:flex;flex-direction:column;gap:1px;padding-left:36px">${fieldRow(st, IW - 36, rh, Math.round(st.length * 8.2 + 14))}${fieldRow('Meine Frage:', IW - 36, rh, 100)}${lv === 3 ? fieldRow('Ich finde gut, dass', IW - 36, rh, 150) : ''}</div>`;
    }
    return card(body, W, 'auto', `data-c3-card="${p.id}"`, 'display:flex;flex-direction:column;gap:4px;padding:6px 12px');
  });
  const zones = [zone('felder', card(`${[['Zusammenfassen', [B.SUM_START.ferien + ' · ' + B.SUM_START.ausflug, B.SUM_START.spiel]], ['Nachfragen', ['Wie …? Warum …? Was …?']], ['Rückmelden', ['Ich finde gut, dass …']]].map(([n, ss]) => `<div style="display:flex;flex-direction:column">${label(n, '', 'font-size:15px;color:' + T.teal)}${ss.map((x) => small(x)).join('')}</div>`).join('')}`, W, 'auto', '', 'display:flex;justify-content:space-around;padding:5px 12px', 'l2-card l2-cream')),
    grow(zone('beitraege', `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-between">${cards.join('')}</div>`))];
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'Zusammenfassung ankreuzen' : lv === 2 ? 'zusammenfassen und fragen' : 'zusammenfassen, fragen, rückmelden' }, extraPages: [teacherPage('Nachfragen und zusammenfassen', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie jeden Beitrag laut vor oder lassen Sie ihn von einem Kind vortragen. Wer zusammenfasst, sagt mit eigenen Worten das Wichtigste und lässt nichts dazukommen, was das Kind nicht gesagt hat. Der Anfang passt zum Beitrag: Wer erzählt hat, hört „Du hast also erzählt, dass …“; wer etwas vorschlägt, „Du meinst also, dass …“; wer ein Spiel erklärt, „Habe ich richtig verstanden, dass …?“. Danach stellt jemand eine Rückfrage zu etwas, das noch offen ist, und gibt eine freundliche Rückmeldung. Anschließend üben Paare dasselbe mündlich mit eigenen Beiträgen.' },
    { label: 'Lösungen dieser Seite', text: picks.map((p, i) => `${i + 1}. ${p.sums.find((s) => s[1])[0]}` + (lv > 1 ? ' (oder ähnlich in eigenen Worten)' : '')).join('\n'), pre: true, small: true },
  ])] };
};

/* ================================================================ G3-696 Du oder Sie */
MODES.dusie = (lv, rng, ctx) => {
  const v = vNo(ctx);
  const req = B.BITTEN[(v - 1) % B.BITTEN.length];
  // which form is A: drawn per page
  const duFirst = rng.next() < 0.5;
  const forms = duFirst ? [['A', req.du, 'du'], ['B', req.sie, 'Sie']] : [['A', req.sie, 'Sie'], ['B', req.du, 'du']];
  const keyOf = (f) => forms.find((x) => x[2] === f)[0];
  // six people: two to four of each form
  let people;
  // the form of the label never tells: one Sie person says «mein/meine», one du person comes with an article
  const meinSie = (p) => p.form === 'Sie' && /^mein/.test(p.label), artDu = (p) => p.form === 'du' && /^(der|die|das) /.test(p.label);
  for (let t = 0; t < 400; t++) { people = take(rng, B.PERSONEN, 6); const n = people.filter((p) => p.form === 'du').length; if (n >= 2 && n <= 4 && people.some(meinSie) && people.some(artDu) && people.some((p) => p.form === 'du' && /^mein/.test(p.label)) && people.some((p) => p.form === 'Sie' && /^(der|die|das) /.test(p.label)) && !patterned(people.map((p) => p.form === 'du'))) break; }
  const meta = { request: req.id, people: people.map((p) => p.id + ':' + p.form) };
  const fcards = `<div style="display:flex;gap:8px;width:${W}px">${forms.map(([L, s]) => card(`${letter(L)}${wrap(esc(s), 260, 16, 20, `data-c3-form="${L}"`)}`, Math.floor((W - 8) / 2), 'auto', '', 'display:flex;align-items:center;gap:8px;padding:6px 10px', 'l2-card l2-cream')).join('')}</div>`;
  const ph = lv === 2 ? 92 : 150;
  const pw = Math.floor((W - 16) / 3);
  const pcard = (p, i) => card(`${art(A.personCard(p.look, Math.round(ph * 0.5), ph))}<div style="display:flex;flex-direction:column;gap:6px">${wrap(esc(p.label), pw - Math.round(ph * 0.5) - 32, 14, 17)}${item('p' + i, keyOf(p.form), forms.map(([L, , f]) => [L, f === p.form]), 'gap:14px')}</div>`, pw, 'auto', `data-c3-person="${p.id}"`, 'display:flex;align-items:flex-end;gap:8px;padding:4px 8px');
  const grid = `<div style="display:grid;grid-template-columns:repeat(3,${pw}px);gap:8px;${lv === 2 ? '' : 'flex:1 1 auto;grid-auto-rows:1fr'}">${people.map(pcard).join('')}</div>`;
  const zones = [zone('fassungen', `${head('Dieselbe Bitte in zwei Fassungen:')}${fcards}`), zone('personen', `${head('Wen sprichst du so an? Kreuze bei jeder Person A oder B an.')}${grid}`)];
  let gaps = [];
  if (lv === 2) {
    // four gap sentences: who is spoken to decides (the verb is the same for both words)
    const drawGaps = () => {
      const sents = take(rng, B.LUECKEN, 4);
      let forms4;
      for (let t = 0; t < 200; t++) { forms4 = sents.map(() => (rng.next() < 0.5 ? 'du' : 'sie')); if (forms4.includes('du') && forms4.includes('sie') && !patterned(forms4.map((f) => f === 'du'))) break; }
      const names = { du: take(rng, B.ANREDE.du, 4), sie: take(rng, B.ANREDE.sie, 4) };
      return sents.map(([s, d, si], i) => ({ name: names[forms4[i]][i], s, d, si, f: forms4[i] }));
    };
    // the pair of words: neither its place nor its length tells which one is right on the page
    const gl = (g) => [[g.d, g.f === 'du'], [g.si, g.f === 'sie']];
    gaps = pageDraw(rng, drawGaps, (gs) => gs.map(gl));
    const go = pageOrders(rng, gaps.map(gl));
    meta.gaps = gaps.map((g) => g.f);
    zones.push(grow(zone('luecken', fillCard(`${head('Welches Wort passt? Kreise es ein. Achte darauf, mit wem das Kind spricht.')}${gaps.map((g, i) => {
      const [pre, post] = g.s.split('_');
      const o = go[i];
      return `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${num(i + 1)}<span class="l2-sent" data-dk-box style="font-size:17px">${esc(g.name)}, ${esc(pre.trim())}</span><div data-c3-item="g${i}" data-c3-key="${esc(g.f === 'du' ? g.d : g.si)}" style="display:flex;gap:6px">${o.map(([w, r]) => chip(w, r)).join('')}</div><span class="l2-sent" data-dk-box style="font-size:17px">${esc(post.trim())}</span></div>`;
    }).join('')}`))));
  } else zones[1] = grow(zones[1]).replace('style="width:675px;display:flex;flex:1 1 auto;', 'style="width:675px;display:flex;flex-direction:column;flex:1 1 auto;');
  const extraPages = [];
  if (lv === 3) {
    const Z = B.ZWEI_PERSONEN[(v - 1) % B.ZWEI_PERSONEN.length];
    meta.zwei = Z.bitte;
    const block = (who, f) => card(`${head(`Deine Bitte an ${who} (${f}):`)}${writeRows(3, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px');
    const turn = ['Hallo Lina, hast du heute Nachmittag Zeit?', 'Kannst du mir bitte deinen Bleistift leihen?', 'Danke für deine Hilfe, Opa!'];
    extraPages.push(childPage('Eine Bitte an zwei Personen', `${card(wrap(esc(Z.bitte), IW, 17, 22), W, 'auto', '', 'padding:6px 14px', 'l2-card l2-lead')}${block(Z.du, 'du')}${block(Z.sie, 'Sie')}${card(`${head('Forme die Sätze für Frau Weber um. Sie ist die Schulleiterin.')}${turn.map((t, i) => `${row(`${num(i + 1)}${label(t, '', 'font-size:15px')}`, 8)}${writeRow(IW, 42)}`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px')}`, 'write'));
  }
  extraPages.push(teacherPage('Du oder Sie?', [
    { label: 'So arbeitet die Klasse', text: 'Besprechen Sie: Zu Kindern, zur Familie und zu guten Freunden sagen wir „du“. Zu Erwachsenen, die wir nicht gut kennen (die Nachbarin) oder denen wir bei ihrer Arbeit begegnen (die Schulleiterin, der Busfahrer, die Verkäuferin, der Arzt), sagen wir „Sie“ und schreiben „Sie“, „Ihnen“, „Ihr“ groß. Ob vor der Person „mein“ oder „der“ steht, verrät nichts: Es kommt darauf an, wer die Person ist. Auch die Begrüßung ändert sich: „Hallo!“ oder „Guten Tag!“. Lassen Sie die Bitte in beiden Fassungen sprechen, freundlich in beiden.' + (lv === 2 ? ' In den Lückensätzen entscheidet nur die Person, die angesprochen wird.' : '') + (lv === 3 ? ' Auf Seite 2 schreiben die Kinder dieselbe Bitte an zwei Personen und formen Sätze in die Sie-Form um („Guten Tag, Frau Weber, haben Sie …?“).' : '') },
    { label: 'Lösungen dieser Seite', text: people.map((p, i) => `${i + 1}. ${p.label}: ${p.form} (${keyOf(p.form)})`).join('\n') + (gaps.length ? '\n' + gaps.map((g, i) => `Lücke ${i + 1}: ${g.f === 'du' ? g.d : g.si}`).join('\n') : ''), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'verbinden' : lv === 2 ? 'verbinden und einsetzen' : 'verbinden und Bitten schreiben' }, extraPages };
};

/* ================================================================ G3-697 Aufbau einer Erzählung */
/** a permutation of n with at most one element in its own place and no two neighbours kept in order (n >= 4); for n = 3
 * any order but the identity */
/** true when the right option ([text, right]) is longer than every other option of its item */
const longestRight = (l) => { const r = l.find((x) => x[1])[0].length; return l.every((x) => x[1] || x[0].length < r); };
/** draws a page's items again until the right option is not the longest in every item */
function pageDraw(rng, draw, toLists) { let it; for (let t = 0; t < 400; t++) { it = draw(); const ls = toLists(it); if (ls.length < 2 || !ls.every(longestRight)) break; } return it; }
/** the option orders of one page: the right option never sits at the same place in every item */
function pageOrders(rng, lists) { let o; for (let t = 0; t < 400; t++) { o = lists.map((l) => rng.shuffle(l.slice())); if (lists.length < 2 || new Set(o.map((l) => l.findIndex((x) => x[1]))).size > 1) break; } return o; }
/** an order of 0..n-1 (n ≤ 4) that follows the copy number: copy k takes the k-th of the non-identity orders, in a
 *  fixed mixed sequence, so the copies of one level never share one key order (a child who saw copy 1 learns nothing) */
function copyPerm(ctx, n) {
  const all = [];
  const rec = (a, rest) => { if (!rest.length) { all.push(a); return; } rest.forEach((x, i) => rec(a.concat([x]), rest.filter((_, j) => j !== i))); };
  rec([], Array.from({ length: n }, (_, i) => i));
  const ok = all.filter((p) => !p.every((x, i) => x === i));
  const step = ok.length > 3 ? 3 : 1;   // 3 is coprime to 5 (n = 3): every order once before any repeats
  return ok[((vNo(ctx) - 1) * step) % ok.length];
}
function scramble(rng, n) {
  for (let t = 0; t < 2000; t++) {
    const p = rng.shuffle(Array.from({ length: n }, (_, i) => i));
    if (p.every((x, i) => x === i)) continue;
    if (n >= 4 && (p.filter((x, i) => x === i).length > 1 || p.some((x, i) => i && x === p[i - 1] + 1))) continue;
    return p;
  }
  return Array.from({ length: n }, (_, i) => (i + 1) % n);
}
MODES.aufbau = (lv, rng, ctx) => {
  const G = B.GESCHICHTEN[(vNo(ctx) - 1) % B.GESCHICHTEN.length];
  // the paragraphs on the page: 1 Einleitung, Höhepunkt, Schluss; 2 all six; 3 the five after the Einleitung
  const idx = lv === 1 ? [0, G.peak, 5] : lv === 2 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5];
  const perm = lv === 1 ? copyPerm(ctx, idx.length) : scramble(rng, idx.length);
  const order = perm.map((k) => idx[k]);
  const letterOf = (pi) => LETTERS[order.indexOf(pi)];
  const meta = { story: G.id, order: idx.map((pi) => letterOf(pi) || '-').join('') };
  const n = lv === 1 ? 3 : 6;
  const cw = W - 26, chH = lv === 1 ? 160 : 136;
  const cv = A.curve(cw, chH, n);
  // the boxes and the part names are drawn in the curve (one drawing: nothing overlaps a box of the page)
  const bx = 34;
  const slotSvg = cv.slots.map((p, i) => {
    const own = lv === 3 && i === 0;
    const pi = lv === 1 ? idx[i] : i;
    const r = `<rect x="${A.f1(p.x - bx / 2)}" y="${A.f1(p.y - bx / 2)}" width="${bx}" height="${bx}" rx="6" fill="${own ? T.cream : '#FFFFFF'}" stroke="${T.ink}" stroke-width="2.2"/>` + (own ? `<g transform="translate(${A.f1(p.x)} ${A.f1(p.y)}) rotate(-45)"><rect x="-10" y="-3.5" width="16" height="7" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.4"/><path d="M6 -3.5 L11 0 L6 3.5 Z" fill="#F5DEB3" stroke="${T.ink}" stroke-width="1.4" stroke-linejoin="round"/></g>` : '');
    return own ? `<g data-c3-own="1">${r}</g>` : `<g data-c3-item="k${i}" data-c3-key="${letterOf(pi)}">${r}</g>`;
  }).join('');
  const names = (lv === 1 ? [['Einleitung', 0], ['Höhepunkt', 1], ['Schluss', 2]] : [['Einleitung', 0], ['Hauptteil', 1.5], ['Höhepunkt', 3], ['Schluss', 5]]).map(([t, k]) => {
    const i0 = Math.floor(k), i1 = Math.ceil(k); const x = (cv.slots[i0].x + cv.slots[i1].x) / 2;
    const peak = t === 'Höhepunkt';
    return `<text x="${A.f1(peak ? x - 34 : x)}" y="${peak ? 16 : chH - 4}" text-anchor="${peak ? 'end' : 'middle'}" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="${peak ? T.coral : T.teal}" data-c3-part="${t}">${t}</text>`;
  }).join('');
  const svgCurve = cv.svg.replace('</svg>', slotSvg + names + '</svg>');
  const curveZone = card(art(svgCurve), W, 'auto', 'data-c3-curve="1"', 'padding:4px 10px', 'l2-card l2-cream');
  const fs = lv === 1 ? 15 : 14, lh = lv === 1 ? 22 : 19;
  const pw = lv === 1 ? W : Math.floor((W - 8) / 2);
  const pcard = (pi, i) => card(`${letter(LETTERS[i])}${text(esc(G.parts[pi]), pw - 64, fs, lh, `data-c3-para="${pi}"`)}`, pw, 'auto', '', 'display:flex;gap:8px;padding:6px 10px;align-items:flex-start');
  const cards = order.map(pcard);
  const grid = lv === 1 ? `<div style="display:grid;grid-template-columns:${W}px;grid-auto-rows:1fr;gap:6px;flex:1 1 auto">${cards.join('')}</div>`
    : `<div style="display:grid;grid-template-columns:${pw}px ${pw}px;grid-auto-rows:1fr;gap:6px 8px;flex:1 1 auto">${cards.join('')}</div>`;
  const zones = [zone('titel', row(`${label('Die Geschichte:', '', 'font-size:15px')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:20px;color:${T.teal}">${esc(G.title)}</span>`, 10)), zone('kurve', curveZone), grow(zone('abschnitte', grid).replace('style="width:675px;', 'style="width:675px;flex-direction:column;'))];
  if (lv === 2) zones.push(zone('hoehepunkt', small('Male einen Stern an den Abschnitt, der am spannendsten ist: Das ist der Höhepunkt.', '', 'padding:0 4px')));
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Die fehlende Einleitung', card(`${head('Der Geschichte fehlt die Einleitung. Schreibe sie: Wer? Wo? Wann? Was hat das Kind dabei?')}${small('Lies zuerst die Abschnitte A bis E. Die Einleitung muss zu ihnen passen.')}${writeRows(9, IW, 44, 3)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px'), 'write'));
  const slotSol = lv === 1 ? ['Einleitung', 'Höhepunkt', 'Schluss'].map((t, i) => `${t}: ${letterOf(idx[i])}`)
    : cv.slots.map((_, i) => (lv === 3 && i === 0 ? 'Kästchen 1: die eigene Einleitung' : `Kästchen ${i + 1}: ${letterOf(i)}`));
  extraPages.push(teacherPage('Der Aufbau einer Erzählung', [
    { label: 'So arbeitet die Klasse', text: 'Eine Erzählung ist wie ein Berg gebaut: Die Einleitung sagt, wer, wo und wann. Im Hauptteil steigt die Spannung bis zum Höhepunkt, dem spannendsten Moment; danach löst sich das Problem. Der Schluss rundet die Geschichte ab. Die Kinder lesen die Abschnitte und schreiben ihre Buchstaben in die Kästchen auf der Kurve, in der Reihenfolge der Geschichte. Sie können die Abschnitte auch ausschneiden und auf ein großes Plakat kleben.' + (lv === 3 ? ' Auf Stufe 3 fehlt die Einleitung; die Kinder schreiben sie auf Seite 2 selbst.' : '') },
    { label: 'Lösungen dieser Seite', text: slotSol.join('\n') + `\nDer Höhepunkt (Kästchen ${lv === 1 ? 2 : 4}) beginnt mit „${G.parts[G.peak].split(' ').slice(0, 4).join(' ')} …“.`, pre: true, small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, parts: lv === 1 ? 'drei Abschnitte' : lv === 2 ? 'sechs Abschnitte' : 'fünf Abschnitte und die Einleitung' }, extraPages };
};

/* ================================================================ G3-698 Gruppenschreibplan */
MODES.schreibplan = (lv, rng, ctx) => {
  const R = B.REIZWOERTER[(vNo(ctx) - 1) % B.REIZWOERTER.length];
  const meta = { reizwort: R.word };
  const cw = Math.floor((W - 10) / 2);
  const corner = (k) => card(`${label('Ideen von Kind ' + k + ':', '', 'font-size:15px;color:' + T.teal)}${fieldRow('Name:', cw - 28, 38, 54)}${writeRows(lv === 1 ? 3 : 4, cw - 28, 40, 2)}`, cw, 'auto', `data-c3-corner="${k}"`, 'display:flex;flex-direction:column;gap:2px;padding:6px 12px;flex:1 1 auto;justify-content:space-between');
  const center = card(`${small('Unser Reizwort:')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:34px;line-height:40px;color:${T.coral}">${esc(R.word)}</span>${small('Was fällt euch dazu ein? Jedes Kind schreibt zuerst allein in seine Ecke.')}`, W, 'auto', 'data-c3-reizwort="1"', 'display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 14px', 'l2-card l2-lead');
  const zones = [grow(zone('ecken-oben', `<div style="display:flex;gap:10px;flex:1 1 auto">${corner(1)}${corner(2)}</div>`)), zone('reizwort', center), grow(zone('ecken-unten', `<div style="display:flex;gap:10px;flex:1 1 auto">${corner(3)}${corner(4)}</div>`))];
  // the group plan (page 2)
  const F = [['Figuren', 'Wer kommt in der Geschichte vor?'], ['Ort und Zeit', 'Wo und wann spielt die Geschichte?'], ['Was ist das Problem?', ''], ['Höhepunkt', 'Was ist der spannendste Moment?'], lv === 3 ? ['Lösung', 'Wie wird das Problem gelöst?'] : ['Lösung und Schluss', 'Wie geht es gut aus?']];
  const field = (i, inner) => card(`${row(`${num(i + 1)}${label(F[i][0], '', 'font-size:16px;color:' + T.teal)}${F[i][1] ? small(F[i][1]) : ''}`, 8)}${inner}`, W, 'auto', `data-c3-field="${i + 1}"`, 'display:flex;flex-direction:column;gap:3px;padding:5px 14px;flex:1 1 auto;justify-content:space-between');
  const picks = (list) => `<div style="display:flex;gap:22px">${list.map(([p, w]) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}${picBox(p, 54)}${label(w, '', 'font-size:14px')}</div>`).join('')}</div>`;
  let plan;
  if (lv === 1) plan = [field(0, `${small('Kreuzt an oder schreibt eigene Figuren auf.')}${picks(R.figuren)}${writeRow(IW, 38)}`), field(1, `${picks(R.orte)}${fieldRow('Wann?', IW, 38, 60)}`),
    field(2, `<div style="display:flex;flex-direction:column;gap:3px">${R.probleme.map((p) => `<div style="display:flex;align-items:center;gap:6px">${tick(20)}${label(p, '', 'font-size:14px')}</div>`).join('')}</div>`), field(3, writeRow(IW, 40)), field(4, writeRow(IW, 40))];
  else plan = F.map((_, i) => field(i, writeRows(lv === 3 && i > 2 ? 1 : 2, IW, 38, 2)));
  let planHtml = `<div style="display:flex;flex-direction:column;gap:6px">${plan.join('')}</div>`;
  if (lv === 3) planHtml += card(`${head('Zwei Schlüsse: Schreibt zwei verschiedene Schlüsse in Stichwörtern. Welcher passt besser?')}${fieldRow('Schluss 1:', IW, 38, 80)}${fieldRow('Schluss 2:', IW, 38, 80)}${fieldRow('Wir wählen Schluss', IW, 38, 150)}${fieldRow('weil', IW, 38, 40)}`, W, 'auto', 'data-c3-endings="1"', 'display:flex;flex-direction:column;gap:2px;padding:5px 14px', 'l2-card l2-lead');
  meta.plan = lv === 1 ? 'mit Auswahlbildern' : lv === 2 ? 'mit Stichwörtern' : 'mit zwei Schlüssen';
  return { html: zones.join(''), meta, extraPages: [childPage('Unser Gruppenschreibplan', `${small('Einigt euch in der Gruppe und tragt euren gemeinsamen Plan ein.')}${planHtml}`, 'plan'),
    teacherPage('Gemeinsam eine Geschichte planen', [
      { label: 'So arbeitet die Klasse', text: `Vier Kinder bilden eine Gruppe; vergrößern Sie Seite 1 auf A3 und legen Sie sie in die Tischmitte. Jedes Kind schreibt zuerst still seine Ideen zum Reizwort „${R.word}“ in seine Ecke. Dann lesen die Kinder ihre Ideen vor, einigen sich und tragen auf Seite 2 den gemeinsamen Plan ein: Figuren, Ort und Zeit, das Problem, den Höhepunkt und die Lösung. Danach schreibt jedes Kind die Geschichte nach dem Plan.` + (lv === 1 ? ' Auf Stufe 1 helfen die Bilder: Die Gruppe kreuzt an, was sie nimmt, oder schreibt eigene Ideen dazu.' : '') + (lv === 3 ? ' Auf Stufe 3 denkt sich die Gruppe zwei Schlüsse aus und begründet, welchen sie wählt.' : '') },
      { label: 'Lösungen dieser Seite', text: 'Keine festen Lösungen: Jede Gruppe plant ihre eigene Geschichte. Achten Sie darauf, dass das Problem im Höhepunkt am größten ist und der Schluss es löst.', small: true },
    ])] };
};

module.exports = { MODES, CSS, scramble, copyPerm, pageDraw, pageOrders, longestRight, LETTERS, vNo, grow, fillCard, plain, item, keyBox, bubble, store, quote };
