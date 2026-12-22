/**
 * no-lit-1-new.js: four new Norwegian 1. trinn types (Batch no-lit-1, Daily Teaching System, 2026-12-22):
 *   G1-803 a library book (borrow, read, bring back) · G1-804 show a story your way · G1-805 listen to a story in nynorsk ·
 *   G1-806 the first double consonants. Texts: data/literacy/no-lit-1-nye.js.
 */
'use strict';
const D = require('./native/_no-lit-1-deler.js');
const { X, P, W, T, H2, pc, svgBox, wpick, ppick, ring, mix, sjekk, start } = D;
const N = require('../../data/literacy/no-lit-1-nye.js');
const third = (W - 16) / 3, ink = T.ink, f0 = `fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const step = (list, v, n, k, salt) => X.rot(X.deal(list, 99, 1, salt), (v - 1) * k).slice(0, n);

/* ================================================================ G1-803: the pictures of a library visit are drawn here */
const COL = ['#E4572E', '#2E86AB', '#F2B134', '#5BA66C', '#8E6BBF'];
const bok = (x, y, w, h, c, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${ink}" stroke-width="2.4"/><path d="M${x + 7} ${y} V${y + h}" stroke="${ink}" stroke-width="1.6"/>${extra}`;
const hylle = `<rect x="8" y="10" width="84" height="98" rx="3" fill="#D9A866" stroke="${ink}" stroke-width="2.6"/><rect x="14" y="16" width="72" height="38" fill="#F7EBD5"/><rect x="14" y="62" width="72" height="40" fill="#F7EBD5"/>${[0, 1, 2, 3, 4].map((i) => bok(17 + i * 13, 22 + (i % 2) * 4, 11, 32 - (i % 2) * 4, COL[i])).join('')}${[0, 1, 3].map((i) => bok(17 + i * 13, 68 + (i % 2) * 4, 11, 34 - (i % 2) * 4, COL[(i + 2) % 5])).join('')}`;
const barn = (x, y, s, c, h) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 52 C-17 26 17 26 17 52 V62 H-17 Z" fill="${c}" stroke="${ink}" stroke-width="2.4"/><circle cx="0" cy="12" r="15" fill="#F3C9A5" stroke="${ink}" stroke-width="2.4"/><path d="M-16 11 C-15 -9 15 -9 16 11 C9 2 -6 2 -16 11 Z" fill="${h}" stroke="${ink}" stroke-width="2.2"/><circle cx="-5" cy="13" r="1.7" fill="${ink}"/><circle cx="6" cy="13" r="1.7" fill="${ink}"/><path d="M-4 19 Q1 23 6 19" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/></g>`;
const STEG = [
  `${hylle}${barn(124, 44, 1, '#2E86AB', '#6B4226')}<path d="M108 82 L88 74" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><path d="M108 82 L88 74" stroke="#F3C9A5" stroke-width="3.6" stroke-linecap="round"/>${bok(70, 66, 16, 24, COL[0])}`,
  `${barn(116, 14, 1, '#5BA66C', '#3A2A20')}${barn(30, 34, .9, '#2E86AB', '#6B4226')}<rect x="6" y="78" width="138" height="32" rx="3" fill="#D9A866" stroke="${ink}" stroke-width="2.6"/>${bok(60, 62, 34, 16, COL[0])}<path d="M78 40 V56 M71 49 L78 57 L85 49" stroke="${T.coral}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M18 108 C12 60 40 44 74 44 C110 44 138 60 132 108 Z" fill="#F2B134" stroke="${ink}" stroke-width="2.6"/>${barn(75, 22, 1.05, '#2E86AB', '#6B4226')}<path d="M75 78 C64 70 50 70 42 74 V98 C52 94 64 94 75 102 C86 94 98 94 108 98 V74 C100 70 86 70 75 78 Z M75 78 V102" fill="#FFFFFF" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M42 98 V102 C52 98 64 98 75 106 C86 98 98 98 108 102 V98" fill="${COL[0]}" stroke="${ink}" stroke-width="2"/>`,
  `<rect x="70" y="16" width="72" height="92" rx="4" fill="#BFE0F2" stroke="${ink}" stroke-width="2.6"/><rect x="80" y="44" width="52" height="16" rx="3" fill="${ink}"/><path d="M106 26 V36 M100 32 L106 38 L112 32" stroke="${T.coral}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${barn(30, 40, 1, '#2E86AB', '#6B4226')}<g transform="rotate(-10 76 56)">${bok(58, 46, 34, 18, COL[0])}</g><path d="M46 80 L62 64" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><path d="M46 80 L62 64" stroke="#F3C9A5" stroke-width="3.6" stroke-linecap="round"/>`,
];
const stegbilde = (k, w) => svgBox(`<svg width="${w}" height="${Math.round(w * 0.78)}" viewBox="0 0 150 117" data-lcs-prim="sk-art" data-no-bibl="${k}">${STEG[k]}</svg>`, w, Math.round(w * 0.78));
const stjerne = (s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" data-lc-open="1"><path d="M10 1.8 L12.5 7.2 L18.4 7.9 L14 11.9 L15.2 17.8 L10 14.8 L4.8 17.8 L6 11.9 L1.6 7.9 L7.5 7.2 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
function bibliotek({ level, v }, rng) {
  let h = ''; const set = level === 1 ? X.nth([[0, 2, 3], [0, 1, 2], [1, 2, 3], [0, 1, 3], [0, 2, 3]], v) : [0, 1, 2, 3], n = set.length, B = X.nth(N.BOK, v);
  const order = (cw, sz, titles) => { let idx; const all = set.map((_, i) => i); for (let g = 0; g < 80; g++) { idx = mix(rng, all); if (idx[0] !== 0 && idx.some((x, i) => x !== n - 1 - i)) break; } if (level === 1) idx = [[1, 0, 2], [2, 0, 1], [1, 2, 0], [2, 1, 0], [1, 2, 0]][(v - 1) % 5]; return X.row(idx.map((k) => X.card(X.col(stegbilde(set[k], sz) + (titles ? X.p(N.BIBL[set[k]], cw - 12, 16, { lh: 20, style: 'text-align:center;min-height:40px' }) : '') + X.ans(k + 1, { w: 42, h: 38, calc: `bibl:${N.BIBL[set[k]]}`, keyText: `${k + 1} (${N.BIBL[set[k]].replace(/^Jeg |\.$/g, '')})` }), 5, 'align-items:center'), cw, Math.round(sz * 0.78) + (titles ? 102 : 60), 'justify-content:center;')).join(''), 8); };
  const cw = (W - 8 * (n - 1)) / n;
  X.readAloud('Bildene viser', N.BIBL.filter((_, i) => set.includes(i)).map((s) => s.replace(/^Jeg /, '').replace(/^./, (c) => c.toUpperCase())).sort().join(' '));
  const omslag = (w, hh, lab) => `<div data-lc-open="1" data-dk-box style="width:${w}px;height:${hh}px;box-sizing:border-box;border:3px solid ${ink};border-left-width:12px;border-radius:4px 10px 10px 4px;background:#FFFFFF;padding:6px 10px">${X.small(lab)}</div>`;
  if (level === 1) {
    h += X.sec('Hva gjør vi først, så og til slutt? Skriv 1, 2 og 3.', () => order(cw, 206, false)); X.note('Er rekkefølgen lånt først og lest etterpå? Snakk om hvorfor: Boka må registreres på deg før du tar den med hjem.');
    h += X.sec('Hvilken bok har du lånt? Tegn forsiden.', () => X.row(omslag(300, 330, 'Forsiden') + X.col([['Bildene er fine.'], ['Boka er morsom.'], ['Jeg vil låne mer.']].map(([s]) => X.cream(X.row(ring(34) + X.small(s), 12), 330, 62, 'padding:0 16px;')).join('') + X.small('Fargelegg ringen når det stemmer.', 320), 14), 26));
  } else if (level === 2) {
    h += X.sec('Hva kommer først? Skriv 1, 2, 3 og 4.', () => order(cw, 142, true));
    h += X.sec('Hvilken bok har du lånt? Tegn forsiden, og skriv av tittelen.', () => X.row(omslag(236, 250, 'Forsiden') + X.col(X.small('Tittel') + X.lines(3, { w: W - 262, h: 62 }), 6), 26));
    h += X.sec('Likte du boka? Fargelegg stjerner.', () => X.cream([0, 1, 2, 3, 4].map(() => stjerne(40)).join(''), W, 56, 'justify-content:center;gap:20px;'));
  } else {
    h += X.sec('Hva kommer først? Skriv 1, 2, 3 og 4.', () => order(cw, 142, false));
    h += X.sec('Skriv om boka du har lånt.', () => ['Tittel', 'Forfatter'].map((s) => X.row(`<div style="width:78px">${X.small(s)}</div>` + X.lines(1, { w: W - 90, h: 60 }), 12)).join('') + X.row(`<div style="width:78px">${X.small('Stjerner')}</div>` + [0, 1, 2, 3, 4].map(() => stjerne(32)).join(''), 12) + start('Jeg vil lese mer om', { h: 60 }), { gap: 5 });
    const D0 = ['ma.', 'ti.', 'on.', 'to.', 'fr.', 'lø.', 'sø.'], first = [3, 9, 5, 11, 2][(v - 1) % 5], lent = first + ((v * 2) % 5), due = lent + 14;
    X.readAloud('Oppgave 3', `Du låner boka den ${lent}. Du kan ha den i to uker. Hvilken dag skal den leveres?`);
    h += X.sec('Når skal boka tilbake? Lytt, og sett ring rundt dagen.', () => { const days = Array.from({ length: 21 }, (_, i) => first + i); return `<div style="display:flex;flex-direction:column;gap:3px">${X.row(D0.map((d) => `<div style="width:84px;text-align:center">${X.small(d)}</div>`).join(''), 6)}${X.multi(days.map((d) => ({ text: String(d), right: d === due })), { h: 36, minW: 84, fs: 18, gap: 6, justify: 'flex-start', read: false, calc: `dato:${lent}+14`, keyText: `${due}`, style: `width:${W}px` })}</div>`; });
  }
  X.note('Det koster ingenting å låne, og alle barn kan få lånekort på folkebiblioteket. En voksen må skrive under. På skolebiblioteket trengs det som regel ikke eget kort. Hvor lenge man kan låne, varierer; spør på biblioteket.');
  return h;
}

/* ================================================================ G1-804: five ways to show a story */
const TG = {
  tegne: `<path d="M10 34 L13 25 L31 7 L37 13 L19 31 Z" fill="#F2B134" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 34 L13 25 L19 31 Z" fill="#F3C9A5" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 39 H30" ${f0}/>`,
  'spille teater': `<path d="M5 9 C12 13 20 13 26 9 C28 24 24 32 16 34 C8 32 3 24 5 9 Z" fill="#8CCB9B" stroke="${ink}" stroke-width="2.2"/><circle cx="12" cy="18" r="1.8" fill="${ink}"/><circle cx="20" cy="18" r="1.8" fill="${ink}"/><path d="M10 24 Q16 30 22 24" ${f0}/><path d="M29 14 C33 14 36 13 39 12 C41 26 38 35 29 38 C26 37 24 36 22 34" ${f0}/>`,
  synge: `<path d="M15 32 V9 L34 5 V28" ${f0}/><ellipse cx="11" cy="32" rx="5.5" ry="4.4" fill="${T.coral}" stroke="${ink}" stroke-width="2.2"/><ellipse cx="30" cy="28" rx="5.5" ry="4.4" fill="${T.coral}" stroke="${ink}" stroke-width="2.2"/>`,
  bygge: `<rect x="4" y="24" width="15" height="12" fill="#2E86AB" stroke="${ink}" stroke-width="2.2"/><rect x="21" y="24" width="15" height="12" fill="#F2B134" stroke="${ink}" stroke-width="2.2"/><path d="M12 24 L20 8 L28 24 Z" fill="#E4572E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`,
  danse: `<circle cx="22" cy="7" r="5" fill="#F3C9A5" stroke="${ink}" stroke-width="2.2"/><path d="M21 12 L18 24 M18 24 L8 36 M18 24 L29 28 L31 38 M20 15 L8 10 M20 15 L33 18 L38 10" ${f0}/>`,
};
const signSvg = (k, s) => `<svg width="${s}" height="${s}" viewBox="0 0 42 42" data-lcs-prim="sk-art" style="display:block">${TG[k]}</svg>`;
function visboka({ level, v }, rng) {
  let h = ''; const K = X.rot(N.VIS, v - 1), w5 = (W - 32) / 5;
  h += X.sec('Hvordan vil du vise fortellingen? Sett ring rundt ett tegn.', () => X.row(K.map(([k]) => `<div data-lc-open="1" style="display:flex">${X.card(X.col(signSvg(k, 62) + X.small(k), 5, 'align-items:center'), w5, 104, 'justify-content:center;')}</div>`).join(''), 8));
  const boks = (lab, w, hh) => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, hh, lab)}</div>`;
  if (level === 1) {
    h += X.sec('Tenk på noe som skjer i fortellingen. Tegn det.', () => X.draw('', 260), { grow: true });
    h += X.sec('Vis det for de andre. Hvem gjettet riktig? Fargelegg.', () => X.cream([0, 1, 2, 3, 4].map(() => D.face(0, 42)).join(''), W, 60, 'justify-content:center;gap:24px;'));
    X.readAloud(`Tips: ${N.VIS[(v - 1) % 5][0]}`, { tegne: 'Tegn bare ett øyeblikk, ikke hele boka.', 'spille teater': 'Vis det uten ord først. Bruk ansiktet og hendene.', synge: 'Ta en melodi alle kan, og lag to nye linjer.', bygge: 'Bygg stedet der det skjer, med klosser eller kongler.', danse: 'Hvordan går bjørnen? Hvordan går musa?' }[N.VIS[(v - 1) % 5][0]]);
  } else if (level === 2) {
    h += X.sec('Hvilken del vil du vise? Fargelegg ringen.', () => X.row(['begynnelsen', 'midten', 'slutten'].map((s) => X.cream(X.row(ring(30) + X.small(s), 12), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec('Lag planen: Hva skjer? Hva trenger dere? Hvem er med?', () => X.row(boks('det som skjer', W - 230, 248) + X.col(boks('vi trenger', 220, 119) + boks('disse er med', 220, 119), 10), 10));
    h += X.sec('Vis det for de andre. Fargelegg når det er gjort.', () => sjekk(['vi øvde', 'vi viste det', 'de andre gjettet hvilken del det var'], 50)); const q = X.nth(['Hva skjer like før?', 'Hva skjer like etter?', 'Hvem er der?', 'Hvor er de?', 'Hvordan har de det?'], v); X.readAloud('Spørsmål til planen', q);
  } else {
    h += X.sec('Dere er tre. Hvem gjør hva? Skriv navn, og tegn.', () => X.row([0, 1, 2].map((i) => X.card(X.col(X.small(['Først', 'Så', 'Til slutt'][i]) + X.lines(1, { w: third - 24, h: 48 }) + boks('', third - 24, 118), 6), third, 220, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hva trenger dere? Skriv en liste.', () => X.grid([0, 1, 2, 3].map(() => X.row(ring(22) + X.lines(1, { w: H2 - 34, h: 50 }), 10)), 2, 6));
    h += X.sec('Hva viser dere? Skriv ferdig setningen.', () => start('Dette er da', { h: 58 }) + X.lines(1, { h: 58 }), { gap: 4 }); const q = X.nth(['Hvem begynner?', 'Når er det stille?', 'Hvem sier noe?', 'Hvor skal dere stå?', 'Hvordan slutter det?'], v); X.readAloud('Spørsmål til gruppa', q);
  }
  X.note('Bruk en fortelling klassen har hørt. Eksempel med Reveenka: Enka åpner døra (tegne), det banker på (spille teater), reven synger for enka (synge), hiet med to dører (bygge), bryllupet (danse). Det finnes ingen fasit. De som ser på, gjetter hvilken del det er, og sier hva som hjalp dem.');
  return h;
}

/* ================================================================ G1-805: nynorsk */
function nynorsk({ level, v }, rng) {
  const S = X.nth(N.NYNORSK, v), tur = Math.floor((v - 1) / 2); let h = X.title(S.t, false); 
  X.readAloud(`${S.t} (nynorsk)`, S.l.join('\n'));
  if (level === 1) {
    const sets = Array.from({ length: 4 }, (_, i) => { const a = X.rot(S.med, i + tur * 2 + v).slice(0, 2), b = X.rot(S.ikke, i * 2 + tur + v)[0]; return X.unpat(rng, [a[0], a[1], b], (w) => w === b); }), used = X.positions(rng, 4, 3);
    h += X.sec('Høyr på forteljinga. Kva er med i forteljinga? Set ring rundt to bilete i kvar rute.', () => X.grid(sets.map((l, i) => { const b = l.find((w) => S.ikke.includes(w)), r = l.filter((w) => w !== b); r.splice(used[i], 0, b); return X.card(X.row(X.num(i) + X.multi(r.map((w) => ({ html: pc(w, 74), text: w, right: S.med.includes(w) })), { h: 86, minW: 88, pad: 2, gap: 8, wrap: false, calc: 'med:' + S.t }), 10), H2, 104, 'padding:0 12px;'); }), 2, 8));
    h += X.sec('Teikn det som skjer til slutt.', () => X.draw('', 230), { grow: true });
  } else {
    h += X.sec('Høyr på forteljinga. Kva kjem først? Skriv 1, 2, 3 og 4.', () => D.ordne(rng, S.rekke, { sz: level === 2 ? 118 : 96, calc: 'nn' }));
    if (level === 2) {
      const pos = X.positions(rng, 3, 3); X.readAloud('Spørsmål (nynorsk)', X.rows(S.spm.map((q) => q[0])));
      h += X.sec('Lytt til spørsmålet. Set ring rundt biletet.', () => X.row(X.rot(S.spm, tur).map((q) => S.spm.indexOf(q)).sort().map((j, i) => { const q = S.spm[j]; return X.card(X.row(X.num(i) + ppick(rng, q[1], q[2], pos[i], { sz: 46, gap: 5, minW: 52, calc: 'nnspm:' + q[0] }), 8), third, 72, 'padding:0 8px;'); }).join(''), 8));
      h += X.sec('Teikn det du likte best.', () => X.draw('', 160), { grow: true });
    } else {
      const l = N.PAR, r = (() => { let q; do q = mix(rng, [0, 1, 2, 3]); while (q.some((x, i) => x === i)); return q; })();
      h += X.sec('Nynorsk til venstre, bokmål til høgre. Kva ord tyder det same? Trekk strek.', () => X.open(l.map((p) => p.join(' – ')).join(', '), X.row(X.col(l.map((p) => X.cream(X.t(p[0], 24, { read: false }), 200, 52, 'justify-content:center;')).join(''), 7) + '<div style="width:240px"></div>' + X.col(r.map((k) => X.cream(X.t(l[k][1], 24, { read: false }), 200, 52, 'justify-content:center;')).join(''), 7), 0, 'justify-content:center'), 'nnpar'));
      X.readAloud('Ordene i oppgave 2', l.map((p) => p.join(' – ')).join(', ') + '. I fortellingen hører dere også: ' + N.PAR2.map((p) => p.join(' – ')).join(', '));
      h += X.sec('Teikn det som skjer til slutt.', () => X.draw('', 110), { grow: true });
    }
  }
  X.note('Norsk har to skriftspråk: bokmål og nynorsk. Fortellingen skal høres, ikke leses av elevene. Les den to ganger, og spør etterpå: Hvilke ord var nye? Hvilke ligner på slik noen snakker? Oppgavene på arket er på nynorsk; les dem høyt. Er nynorsk hovedmålet på skolen, bytt om på hva som er nytt.');
  return h;
}

/* ================================================================ G1-806: the first double consonants */
const tvilling = (w) => { const m = w.match(/([bdfgklmnprst])\1/); return m[0]; };
function dobbel({ level, v }, rng) {
  let h = ''; const base = ['katt', 'ball', 'hatt', 'sokk', 'buss', 'hytte'], pool = X.rot(X.deal(N.DOBBEL.map((x) => x[0]), 99, 1, 'dk'), (v - 1) * 5);
  X.note('Vokalen er kort: a-tt, ikke aa-t. Etter en kort vokal skriver vi ofte to like konsonanter. Vi hører bare én lyd. På dette arket møter elevene ordene og leser dem; regelen kommer i 2. trinn.');
  if (level === 1) {
    const it = v === 1 ? mix(rng, base) : pool.slice(0, 6); X.names(it);
    h += X.sec('Si ordet, og les det. Fargelegg de to like bokstavene.', () => X.grid(it.map((w) => X.card(X.col(pc(w, 92) + X.open(`${tvilling(w)} (${w})`, X.t(w, 38, { style: 'letter-spacing:4px;color:#8A857C' }), 'tvilling:' + w), 6, 'align-items:center'), third, 166, 'justify-content:center;')), 3, 8));
    h += X.sec('Les ordene en gang til.', () => X.cream(mix(rng, it).slice(0, 6).map((w) => X.t(w, 24)).join(''), W, 48, 'justify-content:space-around;'));
    h += X.sec('Spor ordet, og skriv det selv.', () => it.slice(0, 2).map((w) => X.letterLane(w, { h: 58, plain: true })).join(''), { gap: 4 });
  } else if (level === 2) {
    const two = pool.slice(0, 4), lang = X.rot(N.LANG2, (v - 1) * 2).filter(([w]) => !(w === 'hus' && two.includes('buss')) && !(w === 'bil' && two.includes('bille'))).slice(0, 2), L2 = lang.map((x) => x[0]), it = X.unpat(rng, two.concat(L2), (w) => L2.includes(w)), pos = X.positions(rng, 6, 2); X.names(it);
    X.note(`I oppgave 1 har ${L2.join(' og ')} lang vokal og bare én konsonant etter den. De fire andre har kort vokal og to like konsonanter. Si ordet før dere velger.`);
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt, og skriv det.', () => X.grid(it.map((w, i) => { const b = N.DOBBEL.concat(N.LANG2).find((x) => x[0] === w)[1]; return X.card(X.col(X.row(pc(w, 70) + wpick(rng, w, [b], pos[i], { fs: 23, h: 42, minW: 84, pad: 8, gap: 10, read: false, calc: 'dobbel:' + w }), 14) + X.lines(1, { w: H2 - 26, h: 54, write: w }), 5), H2, 150, 'justify-content:center;padding:0 12px;'); }), 2, 8));
    const S = [['Katten har en hatt.', 2], ['Ballen er i en bøtte.', 2], ['En bille sitter på en sopp.', 3], ['Emma har to sokker og to votter.', 3], ['Bussen stopper her nå.', 2]], [s] = X.nth(S, v);
    h += X.sec('Les setningen. Sett ring rundt ordene som har to like bokstaver.', () => X.card(X.multi(s.replace('.', '').split(' ').map((w) => ({ text: w, right: /([bdfgklmnprst])\1/.test(w) })), { h: 42, minW: 38, fs: 22, pad: 9, gap: 9, justify: 'center', calc: 'tvillinger' }), W, 58, 'justify-content:center;'));
  } else {
    const long = X.rot(X.deal(N.LANG, 99, 1, 'lg'), (v - 1) * 2).slice(0, 2), it = X.unpat(rng, pool.slice(0, 6).concat(long), (w) => long.includes(w)); X.names(it);
    h += X.sec('Skriv ordet, én bokstav i hver rute. To av ordene har lang vokal.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 64) + X.sounds([...w], [], { h: 44, w: 39, even: true, calc: 'staves:' + w }), 14), H2, 82, 'padding:0 12px;')), 2, 7));
    const two = X.rot(pool, 7).slice(0, 2); h += X.sec('Hvilke to ord har lang vokal? Skriv dem.', () => { X.pushKey(`${X.page().sec}a`, long.join(', ')); return X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10); });
    h += X.sec(`Skriv en setning med ${two[0]} eller ${two[1]}.`, () => X.lines(1, { h: 58 }));
  }
  return h;
}

const PAGES = {
  bibliotek: { hj: 3, fn: bibliotek, mode: 'bibliotek', short: 'låne, lese og levere tilbake', stage: 9, aim: 'Eleven vet hva vi gjør på biblioteket: velger, låner, leser og leverer tilbake.', hint: 'Bruk arket samme dag som dere er på biblioteket, og la eleven ha boka foran seg.' },
  visboka: { hj: 3, fn: visboka, mode: 'visboka', short: 'vis fortellingen på din måte', stage: 9, aim: 'Eleven velger en måte å vise en del av en fortelling på: tegne, spille teater, synge, bygge eller danse.', hint: 'Prøv alle fem måtene med samme fortelling først, ett minutt på hver.' },
  nynorsk: { hj: 3, fn: nynorsk, mode: 'nynorsk', short: 'en fortelling på nynorsk', stage: 9, aim: 'Eleven lytter til en fortelling på nynorsk, viser hva den har forstått, og møter noen nynorske ord.', hint: 'Si ett av ordene, for eksempel ikkje, og la elevene si hva det betyr etter at de har hørt det i fortellingen.' },
  dobbel: { hj: 3, fn: dobbel, mode: 'dobbel', short: 'to like bokstaver', stage: 11, aim: 'Eleven leser ord med kort vokal og to like konsonanter og legger merke til de to like bokstavene.', hint: 'Hold en finger på vokalen, og si ordet: Er den kort eller lang?' },
};
function makeType(def) {
  const M = PAGES[def.mode];
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['no'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => X.buildPage(M.mode, { sign: true, ...M, root: { minH: 690, ...(M.root || {}) } }, args, ctx, {}), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType, PAGES, N };
