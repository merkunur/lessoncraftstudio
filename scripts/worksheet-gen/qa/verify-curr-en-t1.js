#!/usr/bin/env node
/**
 * verify-curr-en-t1.js — the gate of the English C3 batch T1 (Daily Teaching System, 2026-12-14): 41 types, factory
 * types/_shared/curr-en-t1.js + its drawings curr-en-t1-art.js, bank data/curr-en/t1.js (git-ignored).
 *
 *   node scripts/worksheet-gen/qa/verify-curr-en-t1.js [--quick] [--seeds=400] [--no-render] [--poison]
 *
 *   1. BUILD, `--seeds` copies of every type at every level (2,000 for the types whose cards a child sorts or matches):
 *      every answer stamp agrees with the gate's OWN tables below (never the bank's word) or is re-computed from what the
 *      page prints (the hundred-flats drawn, the unit squares drawn, the rectangle's columns, the pizzas, the fair's
 *      dollars, the trades the trader cards allow, the map letter of the place each climate reason explains); every
 *      circle-one group has one right; every circle-every group has its one bad choice; every match has one partner by
 *      the gate's table and no second right card fits it; NO POSITIONAL TELL (the answer at each place, pooled, within a
 *      band of chance; no page puts its answers at one place or takes turns); NO SURFACE TELL (every word of the cards,
 *      the first word, the last word, the number of words and a question mark, each sorts the cards no better than 75%,
 *      balanced accuracy one kind against the rest; long choices the same against right / not right); NO WORD-MATCH
 *      TELL (matching each left card to the right card sharing most words finds at most 75% of the partners); sentences
 *      a child reads within 15 words (grade 3) or 12 (grade 2); numbers within 1,000 (years only on the history pages);
 *      the three levels differ; record pages carry no answer; another locale refuses.
 *   2. RENDER (the print pipeline), every type x level, 2 copies (1 with --quick): verify() (the Batch K, G1, SK, S1, S2,
 *      S3 page checks and the T1 checks) and qa/lints.js clean. Then the LAYOUT SWEEP: the generator's seeds 1..SEEDS,
 *      every DISTINCT page swapped into the rendered page and judged by its type's verify.
 *   3. POISONS (--poison): each check FAILS on a bank or a page spoiled for it, for its own reason; each poisoned type's
 *      clean control passes.
 * Exit 1 on any failure.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const { parse } = require(require.resolve('node-html-parser', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const B = require(path.join(WG, 'data', 'curr-en', 't1.js'));

const ARGS = process.argv.slice(2);
const QUICK = ARGS.includes('--quick'), NO_RENDER = ARGS.includes('--no-render'), POISON = ARGS.includes('--poison');
const SEEDS = Number((ARGS.find((a) => a.startsWith('--seeds=')) || '').slice(8)) || (QUICK ? 60 : 400);
const TELL_SEEDS = QUICK ? 200 : 2000, LIMIT = 0.75;
const t0 = Date.now();

/* ============================================================== the gate's own list and tables */
const ALL_TYPES = [
  ['G2-756', 't1-hundreds'], ['G3-785', 't1-unitsq'], ['G3-786', 't1-split'], ['K-752', 't1-boat'], ['G2-757', 't1-cleanup'],
  ['G3-787', 't1-takepart'], ['G3-788', 't1-together'], ['G3-789', 't1-views'], ['G3-790', 't1-choice'], ['G3-791', 't1-incentives'],
  ['G3-792', 't1-specialize'], ['G3-793', 't1-barter'], ['G3-794', 't1-profit'], ['G3-795', 't1-lands'], ['G3-796', 't1-climate'],
  ['G3-797', 't1-changemaker'], ['G3-798', 't1-twosources'], ['G3-799', 't1-audience'], ['G3-800', 't1-flood'], ['G3-801', 't1-claim'],
  ['G2-758', 't1-sway'], ['G2-759', 't1-goalsteps'], ['G3-802', 't1-strengths'], ['G3-803', 't1-wellness'], ['G3-804', 't1-condition'],
  ['G3-805', 't1-surround'], ['G3-806', 't1-care'], ['G3-807', 't1-strategies'], ['G3-808', 't1-trust'], ['G3-809', 't1-barriers'],
  ['G3-810', 't1-speakup'], ['G3-811', 't1-team'], ['G3-812', 't1-advocate'], ['G3-813', 't1-listen'], ['G3-814', 't1-help'],
  ['G3-815', 't1-boundary'], ['G3-816', 't1-kindwords'], ['G3-817', 't1-quickcareful'], ['G3-818', 't1-alonehelp'], ['G3-819', 't1-outcomes'],
  ['G3-820', 't1-lookback'],
];
const ONLY = (ARGS.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);   // --only=G3-785 checks just those types (a quick re-check)
const TYPES = ONLY.length ? ALL_TYPES.filter(([id]) => ONLY.includes(id)) : ALL_TYPES;
const RECORD = new Set(['t1-changemaker', 't1-strengths', 't1-lookback']);   // record at every level (t1-kindwords from level 2)
const HISTORY = new Set(['t1-changemaker', 't1-twosources', 't1-audience', 't1-flood', 't1-claim']);
/** the answer of each card, by card id: the word the child circles (the gate's own, written from the design, not read from the bank) */
const split = (s0) => Object.fromEntries(s0.trim().split(/\s+/).map((x) => x.split('=')).map(([k, v]) => [k, v.replace(/_/g, ' ')]));
const ROWS = {
  't1-together': split('chores=benefit beach=benefit bakery=benefit plan=benefit cook=benefit mural=benefit trip=challenge few=challenge oven=challenge argue=challenge store=challenge vote=challenge'),
  't1-together:group': split('chores=a_family beach=volunteers bakery=a_workplace plan=a_town_government cook=a_family mural=volunteers trip=a_family few=volunteers oven=a_workplace argue=a_town_government store=a_workplace vote=a_town_government'),
  't1-choice': split('reread=benefit keepit=benefit missfun=cost laugh=benefit popcorn=benefit nobook=cost kick=benefit team=benefit noveg=cost beans=benefit learn=benefit nopass=cost'),
  't1-choice:choice': split('reread=the_book keepit=the_book missfun=the_book laugh=the_movie popcorn=the_movie nobook=the_movie kick=soccer_practice team=soccer_practice noveg=soccer_practice beans=the_garden learn=the_garden nopass=the_garden'),
  't1-incentives': split('sale=positive sticker=positive prize=positive can=positive recess=positive coupon=positive litter=negative ticket=negative latefee=negative bag=negative points=negative phone=negative'),
  't1-lands': split('adobe=a_desert canal=a_desert robe=a_desert posts=the_Arctic parka=the_Arctic seal=the_Arctic stilts=a_rain_forest clear=a_rain_forest leaf=a_rain_forest'),
  't1-climate': split('equator=warm_all_year pole=cold_most_of_the_year'),
  't1-twosources': split('opened=both band=both scared=only_the_diary ice=only_the_diary grandma=only_the_diary crowd=only_the_newspaper ribbon=only_the_newspaper years=only_the_newspaper first=both red=both bell=only_the_diary horses=only_the_diary loud=only_the_diary train=only_the_newspaper ten=only_the_newspaper taxes=only_the_newspaper'),
  't1-audience:audience': { fair: 'families in the county', club: 'children', socks: 'Tom’s mother', train: 'people riding the train', garden: 'families at home' },
  't1-audience:purpose': { fair: 'to get people to come to the fair', club: 'to get children to read books', socks: 'to say he is well and ask for socks', train: 'to tell when the trains leave', garden: 'to get people to grow their own food' },
  't1-flood': split('streets=the_map hill=the_map boat=the_photograph deep=the_photograph feel=the_letter sleep=the_letter'),
  't1-claim': split('map1860=supports_it map1890=supports_it news1872=supports_it photo1885=supports_it spelling=does_not winter=does_not pie=does_not quilt=does_not'),
  't1-sway': split('helmet=family rule=family walk=family cereal=TV_or_ads show=TV_or_ads fruit=TV_or_ads water=friends skip=friends chips=friends'),
  't1-sway:good': split('helmet=healthy rule=healthy walk=healthy cereal=not_healthy show=not_healthy fruit=healthy water=healthy skip=not_healthy chips=not_healthy'),
  't1-goalsteps': split('fill=helps lunch=helps fountain=helps soda=does_not_help leave=does_not_help juice=does_not_help same=helps screens=helps read=helps games=does_not_help late=does_not_help cola=does_not_help bike=helps tag=helps dog=helps tv=does_not_help inside=does_not_help car=does_not_help'),
  't1-wellness': split('sleep=body fruit=body bike=body wash=body breaths=feelings journal=feelings again=feelings count=feelings invite=people sorry=people grandma=people turns=people litter=surroundings window=surroundings recycle=surroundings plants=surroundings'),
  't1-condition': split('plan=helps smoke=helps warm=helps friend=helps forget=does_not_help dust=does_not_help laugh=does_not_help label=helps wash=helps tell=helps ownlunch=helps trade=does_not_help onebite=does_not_help quiet=does_not_help'),
  't1-care': split('scrape=care_at_home bite=care_at_home splinter=care_at_home tooth=nurse,_doctor_or_dentist fever=nurse,_doctor_or_dentist checkup=nurse,_doctor_or_dentist sickschool=nurse,_doctor_or_dentist wake=call_911 breathe=call_911 fire=call_911'),
  't1-trust': split('nurse=trust_it dentist=trust_it poster=trust_it doctor=trust_it cereal=check_it sneakers=check_it candy=check_it vitamins=check_it'),
  't1-trust:selling': split('nurse=no dentist=no poster=no doctor=no cereal=yes sneakers=yes candy=yes vitamins=yes'),
  't1-barriers': split('friendbike=support park=support recess=support rope=support rain=barrier screens=barrier bus=barrier homework=barrier line=support garden=support carrots=support recipe=support machine=barrier taste=barrier hurry=barrier store=barrier'),
  't1-speakup': split('tease=speak_up soap=speak_up swing=speak_up alone=speak_up apple=no_need reads=no_need washes=no_need milk=no_need'),
  't1-team': split('share=true ideas=true reach=true clear=true onedoes=not_true noagree=not_true louder=not_true nofacts=not_true'),
  't1-listen': split('look=listening nod=listening sayback=listening ask=listening wait=listening around=not_listening me=not_listening pencil=not_listening finish=not_listening recess=not_listening'),
  't1-kindwords': split('try=kind sit=kind draw=kind bump=kind cantplay=unkind baby=unkind weird=unkind team=unkind show=unkind slow=unkind photo=unkind'),
  't1-quickcareful': split('marker=quick_choice book=quick_choice game=quick_choice art=quick_choice helmet=careful_decision pills=careful_decision online=careful_decision secret=careful_decision'),
  't1-alonehelp': split('snack=I_can_decide jacket=I_can_decide wash=I_can_decide water=I_can_decide medicine=ask_a_grown-up bullied=ask_a_grown-up glass=ask_a_grown-up sad=ask_a_grown-up'),
  't1-boat': { float: 'floats', dry: 'dry inside', big: 'big enough' },
};
/** the right one of the long-choice groups: what the clear, kind words say */
const LONG = {
  't1-help': { sick: /I need to see the nurse\.$/, bully: /keeps pushing me in line\. Can you help\?$/, lost: /Please help me find my teacher\.$/, knee: /I’ll walk with you to the nurse\.$/, alone: /You can sit with us\.$/, carry: /^Can I carry your backpack/ },
  't1-boundary': { markers: /^Ask me before you use my markers/, hug: /How about a high five\?$/, seat: /^Stop kicking my seat, please\.$/, secret: /^My notebook is private\. Please ask first\.$/, tickle: /^Stop right away\.$/, ball: /ask someone else\.$/, phone: /^Don’t post it\.$/ },
};
/** the one bad way of each influence (a circle-every group) */
const BAD = { drink: /^Buy one right away|^Drink three/, dare: /^Ride fast|^Ride down the hill to show/, chips: /at every meal|^Ask for chips instead/, late: /^Stay up all night|^Watch videos in bed/, lunch: /^Throw your lunch away|^Skip lunch/ };
/** each match: [left words, right words]; a left card fits ONE row, its partner fits that row's right words, no other right card on the page does */
const MATCH = {
  't1-cleanup': [[/^Picking the day/, /^the mayor$/], [/litter/, /^volunteers$/], [/^Hauling/, /^city workers$/], [/posters/, /^our class$/], [/^Planning the sale/, /^the head librarian$/], [/^Giving finished books/, /^families$/], [/^Sorting the books/, /^volunteers$/], [/^Making signs/, /^our class$/]],
  't1-takepart': [[/vote in elections/, /choose their leaders/], [/jur(y|ies)/, /court cases/], [/town council/, /hear what people need/], [/obey the laws/, /safe and orderly/], [/food bank/, /community problems together/], [/pay taxes/, /Schools, parks and roads/]],
  't1-views': [[/next to the cars/, /getting hurt/], [/wake my baby/, /calm, quiet home/], [/ride my board/, /favorite sport/], [/broken roads/, /tax money wisely/], [/fenced place/, /caring for a pet/], [/half of our field/, /team sports/], [/scare me/, /bad thing from long ago/], [/meet each other/, /getting to know/]],
  't1-surround': [[/wildfire/, /breathing hard/], [/tap water/, /germs out of what we drink/], [/loud noise/, /hearing/], [/trails/, /be active/], [/broken glass/, /cut people/], [/shade trees/, /sunburn/]],
  't1-team': [[/^The writer$/, /few clear words/], [/^The artist$/, /draws pictures/], [/fact checker/, /Is this right/], [/^The speaker$/, /announcements/], [/poster helper/, /signs in the halls/i]],
  't1-advocate': [[/clear message/, /^“(Choose water instead of soda|Wash your hands before you eat)”$/], [/^A reason$/, /(body needs water|keep germs out of your mouth)/], [/true fact/, /(10 teaspoons|20 seconds)/], [/right audience/, /(third graders|kindergarten classes)/], [/way to share/, /(poster in the lunchroom|song on the morning)/]],
  't1-outcomes': [[/without a drink/, /dizzy/], [/fountain first/, /play the whole game/], [/^Sit out/, /miss the fun/], [/to be polite/, /allergic reaction/], [/No thanks/, /she understands/], [/^Push it away/, /does not know why/], [/^Run with them/, /slip/], [/^Walk and meet/, /but alone/], [/Let’s walk/, /walk with you/]],
};
const CLIMATE_REASON = { equator: /sun is high all year/, pole: /sunlight is weak/, mountain: /colder high up/, sea: /ocean/ };
const LEADER = { park: 'the mayor', books: 'the head librarian' };
const STOP = new Set('a an the and or to of in on at is are it its for with from by that this be as they their them you your we our i my me can will do does not no people who what how why he she his her has have'.split(' '));

/* ============================================================== helpers */
const faults = [];
let checks = 0;
const ok = (c, msg) => { checks++; if (!c) faults.push(msg); };
const T = (el) => (el ? el.text.replace(/\s+/g, ' ').trim() : '');
const words = (s0) => s0.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
const optOf = (e) => e.getAttribute('data-t1-opt') ?? e.getAttribute('data-t1-tilepick') ?? e.getAttribute('data-t1-covpick') ?? T(e);
const num = (s0) => Number(String(s0).replace(/[^0-9.-]/g, ''));
const buildOf = (t, lv, v, locale = 'en') => t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: v })), variant: v, seedVariant: v });

/**
 * judge one built page: its faults, and what the tell measures need (its groups, its cards, its matches)
 */
function judgePage(id, mode, lv, html, meta) {
  const F = [], root = parse(html), at = `${id} L${lv}`;
  const info = { groups: [], cards: [], longs: [], matches: [], sig: [] };
  const record = RECORD.has(mode) || (mode === 't1-kindwords' && lv > 1);
  const allText = T(root);
  const blanks = (el) => el.querySelectorAll('[data-t1-blank]');
  const want = (el, k, v) => { const b = blanks(el).filter((x) => x.getAttribute('data-t1-blank') === k); if (!b.length) F.push(`${at}: no ${k} blank`); b.forEach((x) => { if (String(x.getAttribute('data-dk-answer')) !== String(v)) F.push(`${at}: the ${k} blank says ${x.getAttribute('data-dk-answer')}, the page shows ${v}`); }); };
  if (mode === 't1-profit') {
    const st = root.querySelectorAll('[data-t1-stand]').map((s0) => {
      const tx = T(s0), money = num((/Money in from sales: \$(\d+)/.exec(tx) || [])[1]);
      const costs = lv === 3 ? [...tx.matchAll(/Cost of [a-z ]+: \$(\d+)/g)].map((m) => Number(m[1])) : [num((/Cost of supplies: \$(\d+)/.exec(tx) || [])[1])];
      const c = costs.reduce((x, y) => x + y, 0), p = money - c, id0 = s0.getAttribute('data-t1-stand');
      if (lv === 3) want(s0, id0 + ':costs', c);
      want(s0, id0 + ':profit', p);
      if (!(p > 0)) F.push(`${at}: a profit of ${p}`);
      return { word: T(s0.querySelector('.s3-q')), p, money };
    });
    if (lv >= 2 && st.length === 2) want(root, 'diff', Math.abs(st[0].p - st[1].p));
    meta.__best = st.length === 2 && st[0].p !== st[1].p ? (st[0].p > st[1].p ? st[0] : st[1]) : null;
    info.salesTell = st.length === 2 ? (st[0].money > st[1].money) === (st[0].p > st[1].p) : null;
  }
  // ---- the circle-one groups
  const groups = root.querySelectorAll('[data-g1-one]');
  for (const g of groups) {
    const item = g.getAttribute('data-dk-item');
    const picks = g.querySelectorAll('[data-dk-answer]').filter((e) => e.getAttribute('data-dk-answer') === 'right' || e.getAttribute('data-dk-answer') === 'no');
    const rights = picks.filter((e) => e.getAttribute('data-dk-answer') === 'right');
    if (rights.length !== 1 || picks.length < 2) { F.push(`${at}: group ${item} has ${rights.length} right of ${picks.length} (one right)`); continue; }
    const opts = picks.map(optOf), got = optOf(rights[0]), idx = picks.indexOf(rights[0]);
    info.groups.push({ item, opts, idx, k: picks.length });
    if ((LONG[mode] || mode === 't1-audience') && opts.some((o) => o.split(/\s+/).length >= 4)) picks.forEach((p) => info.longs.push([T(p), p === rights[0] ? 'right' : 'no']));
    const exp = expectOf(mode, item, root, meta, lv);
    if (exp === undefined) F.push(`${at}: no table answer for the group ${item}`);
    else if (exp instanceof RegExp ? !exp.test(got) : Array.isArray(exp) ? !exp.includes(got) : got !== exp) F.push(`${at}: ${item}: the page's answer "${got}", the gate's "${exp}"`);
    if (new Set(opts).size !== opts.length) F.push(`${at}: ${item}: a choice printed twice`);
  }
  // ---- the circle-every groups (and, after them, a page whose groups all hold the same number of good ways)
  for (const g of root.querySelectorAll('[data-t1-some]')) {
    const item = g.getAttribute('data-dk-item'), picks = g.querySelectorAll('[data-dk-answer]');
    const bad = picks.filter((p) => BAD[item] && BAD[item].test(T(p)));
    if (!BAD[item]) { F.push(`${at}: no table bad way for ${item}`); continue; }
    if (bad.length < 1 || bad.length > 2 || picks.length - bad.length < 1) F.push(`${at}: circle-every ${item}: ${bad.length} bad ways of ${picks.length} by the gate (one or two, and one good at least)`);
    info.goodCounts = (info.goodCounts || []).concat(picks.length - bad.length);
    for (const p of picks) { const isBad = BAD[item].test(T(p)); if ((p.getAttribute('data-dk-answer') === 'right') === isBad) F.push(`${at}: circle-every ${item}: "${T(p)}" stamped ${p.getAttribute('data-dk-answer')}`); }
    picks.forEach((p) => info.longs.push([T(p), p.getAttribute('data-dk-answer') === 'right' ? 'right' : 'no']));
  }
  if (mode === 't1-strategies' && info.goodCounts && new Set(info.goodCounts).size < 2) F.push(`${at}: every circle-every row holds ${info.goodCounts[0]} good ways (a count to learn)`);
  // ---- the rows a child sorts: card text -> the answer
  for (const r of root.querySelectorAll('[data-t1-row]')) {
    const key = r.getAttribute('data-t1-row'), c = r.querySelector('[data-t1-card]');
    const g = info.groups.find((x) => x.item === key);
    if (c && g && !LONG[mode]) info.cards.push([T(c), g.opts[g.idx]]);
  }
  // ---- the matches
  const lefts = root.querySelectorAll('[data-s1-key][data-dk-answer]'), rightsAll = root.querySelectorAll('[data-s1-right]');
  if (MATCH[mode]) {
    if (!lefts.length) F.push(`${at}: no match on a match page`);
    const rows = lefts.map((L0) => {
      const lt = T(L0), partner = rightsAll.find((R) => R.getAttribute('data-s1-key') === L0.getAttribute('data-dk-answer'));
      const tab = MATCH[mode].filter(([lre]) => new RegExp(lre.source, 'i').test(lt));
      if (tab.length !== 1) { F.push(`${at}: the left card "${lt}" fits ${tab.length} table rows`); return null; }
      if (!partner) { F.push(`${at}: "${lt}" has no partner`); return null; }
      const rre = new RegExp(tab[0][1].source, 'i');
      if (!rre.test(T(partner))) F.push(`${at}: match: "${lt}" -> "${T(partner)}" is not the gate's`);
      const fit = rightsAll.filter((R) => rre.test(T(R)));
      if (fit.length !== 1) F.push(`${at}: match: ${fit.length} right cards fit "${lt}" (one)`);
      return { left: lt, right: T(partner), rights: rightsAll.map(T) };
    }).filter(Boolean);
    info.matches.push(...rows);
    // the leader (clean-up day)
    if (mode === 't1-cleanup') { const ev = /litter|park/i.test(allText) ? 'park' : 'books'; meta.__event = ev; }
  }
  // ---- numbers the page prints, re-computed
  if (mode === 't1-hundreds') {
    for (const r of root.querySelectorAll('[data-t1-hundreds]')) {
      const flats = (r.toString().match(/data-lcs-block="hundred"/g) || []).length;
      if (flats !== Number(r.getAttribute('data-t1-hundreds'))) F.push(`${at}: a row draws ${flats} hundred-flats, stamps ${r.getAttribute('data-t1-hundreds')}`);
      want(r, 'h', flats); want(r, 'n', flats * 100); if (lv > 1) { want(r, 't', 0); want(r, 'o', 0); }
    }
    for (const n of root.querySelectorAll('[data-t1-matchnum]')) {   // the letter names the picture with that many hundred-flats
      const v = Number(n.getAttribute('data-t1-matchnum')), bx = n.parentNode.querySelector('[data-t1-blank="match"]'), L0 = bx && bx.getAttribute('data-dk-answer');
      const pic = L0 && root.querySelector(`[data-t1-matchpic="${L0}"]`), fl = pic ? (pic.toString().match(/data-lcs-block="hundred"/g) || []).length : -1;
      if (fl * 100 !== v) F.push(`${at}: the number ${v} matches picture ${L0} of ${fl} flats`);
    }
    if (lv === 3 && root.querySelectorAll('[data-t1-matchnum]').length !== 3) F.push(`${at}: level 3 lacks the match of three numbers to their blocks`);
    for (const n of root.querySelectorAll('[data-t1-number]')) { const v = num(T(n)), c = n.parentNode; if (v % 100 || v < 100 || v > 900) F.push(`${at}: the number ${v} is not a hundred 100-900`); want(c, 'h', v / 100); want(c, 't', 0); want(c, 'o', 0); }
  }
  if (mode === 't1-unitsq') {
    for (const s0 of root.querySelectorAll('svg[data-t1-figure]')) { const n = (s0.toString().match(/data-t1-cell="1"/g) || []).length; want(s0.parentNode, 'area', n); if (n !== Number(s0.getAttribute('data-t1-figure'))) F.push(`${at}: a figure of ${n} squares stamped ${s0.getAttribute('data-t1-figure')}`); }
    const areas = root.querySelectorAll('svg[data-t1-figure]').map((s0) => s0.getAttribute('data-t1-figure'));
    if (new Set(areas).size !== areas.length) F.push(`${at}: two figures with the same area`);
  }
  if (mode === 't1-split') {
    for (const r of root.querySelectorAll('[data-t1-row]')) {
      const s0 = r.querySelector('svg[data-t1-rect]'); if (!s0) { F.push(`${at}: a row with no rectangle`); continue; }
      const [a, n] = s0.getAttribute('data-t1-rect').split('x').map(Number), b = Number(s0.getAttribute('data-t1-split'));
      const cells = (s0.toString().match(/data-t1-cell="1"/g) || []).length;
      if (cells !== a * n) F.push(`${at}: a ${a} x ${n} rectangle draws ${cells} squares`);
      want(r, 'sum', a * n);
      if (lv < 3) { want(r, 'p1', a * b); want(r, 'p2', a * (n - b)); const txt0 = T(r); if (!txt0.includes(`${a} × ${b}`) || !txt0.includes(`${a} × ${n - b}`)) F.push(`${at}: the split facts are not printed`); }
      if (lv === 1) { want(r, 's1', a * b); want(r, 's2', a * (n - b)); want(r, 'check', a * n); }
      if (a * n > 100) F.push(`${at}: an area of ${a * n} (grade 3 multiplies within 100)`);
    }
  }
  if (mode === 't1-specialize') {
    const per = num((/makes (\d+) /.exec(allText) || [])[1]);
    want(root, 'way1', 3 * per);
    let team;
    if (lv === 1) { const p2 = root.querySelector('[data-t1-pics="way2"]'), p1 = root.querySelector('[data-t1-pics="way1"]'); team = (p2.toString().match(/<img /g) || []).length; if ((p1.toString().match(/<img /g) || []).length !== 3 * per) F.push(`${at}: way 1 draws not 3 x ${per}`); want(root, 'way2', team); }
    else { team = num((/Together they make (\d+)/.exec(allText) || [])[1]); want(root, 'more', team - 3 * per); const n1 = (root.querySelector('[data-t1-pics="way1"]') || { toString: () => '' }).toString().match(/<img /g) || [], n2 = (root.querySelector('[data-t1-pics="way2"]') || { toString: () => '' }).toString().match(/<img /g) || []; if (n1.length !== 3 * per || n2.length !== team) F.push(`${at}: the pictures show ${n1.length} and ${n2.length}, the words ${3 * per} and ${team}`); }
    if (!(team > 3 * per)) F.push(`${at}: way 2 makes ${team}, not more than ${3 * per}`);
  }
  if (mode === 't1-lands' && lv === 3) {
    // "Card __ shows people changing the land": one such card on the page, so one right card number
    const ch = root.querySelectorAll('[data-t1-card]').filter((c) => /^(canal|clear)$/.test(c.getAttribute('data-t1-card'))).length;
    if (ch !== 1) F.push(`${at}: ${ch} cards change the land (one is asked for)`);
  }
  if (mode === 't1-climate') {
    const place = Object.fromEntries(root.querySelectorAll('[data-t1-place]').map((g0) => [g0.getAttribute('data-t1-place'), g0.getAttribute('data-t1-letter')]));
    if (new Set(Object.values(place)).size !== Object.keys(place).length) F.push(`${at}: two places with one letter`);
    if (lv === 1) for (const q0 of root.querySelectorAll('[data-t1-placeq]')) { const pid = /equator/.test(T(q0)) ? 'equator' : /North Pole/.test(T(q0)) ? 'pole' : null; const L0 = (/Place ([A-D])/.exec(T(q0)) || [])[1]; if (!pid || place[pid] !== L0) F.push(`${at}: the question "${T(q0)}" names letter ${L0}, the map puts ${pid} at ${place[pid]}`); const g = info.groups.find((x) => x.item === pid); if (!g) F.push(`${at}: the question about ${pid} has no choice`); }
    else for (const r of root.querySelectorAll('[data-t1-reason]')) { const tx = T(r), pid = Object.keys(CLIMATE_REASON).filter((k) => CLIMATE_REASON[k].test(tx)); if (pid.length !== 1) { F.push(`${at}: the reason "${tx}" fits ${pid.length} places`); continue; } want(r.parentNode.parentNode, 'letter', place[pid[0]]); }
  }
  if (mode === 't1-barter') {
    const tx = T(root.querySelector('[data-t1-barter]')), m = /Sam has (.+?)\. He wants (.+?)\./.exec(tx);
    const traders = root.querySelectorAll('[data-t1-trader]').map((c) => { const sp = c.querySelectorAll('.s3-text').map(T); return { name: c.getAttribute('data-t1-trader'), has: (sp.find((x) => x.startsWith('has ')) || '').slice(4), wants: (sp.find((x) => x.startsWith('wants ')) || '').slice(6) }; });
    const paths = [];
    const walk = (cur, used, seq) => { if (cur === m[2]) { paths.push(seq); return; } for (const t of traders) if (!used.has(t.name) && t.wants === cur) walk(t.has, new Set([...used, t.name]), [...seq, t.name + '|' + t.has]); };
    if (m) walk(m[1], new Set(), []);
    if (paths.length !== 1) F.push(`${at}: the trader cards allow ${paths.length} ways to get ${m && m[2]} (one)`);
    else { const st = root.querySelectorAll('[data-t1-trade]').map((e) => e.getAttribute('data-dk-answer')); if (st.join(' > ') !== paths[0].join(' > ')) F.push(`${at}: the trades stamped ${st.join(' > ')}, the cards allow ${paths[0].join(' > ')}`); }
    const mf = root.querySelector('[data-t1-frame="money"]'); if (!mf || mf.getAttribute('data-dk-answer') !== '2') F.push(`${at}: the money trades are not 2`);
  }
  if (mode === 't1-boat') {
    for (const g of root.querySelectorAll('[data-g1-one]')) { const it = g.getAttribute('data-dk-item'); if (!ROWS['t1-boat'][it]) continue; const r = g.querySelectorAll('[data-dk-answer]').find((e) => e.getAttribute('data-dk-answer') === 'right'); if (!r || !r.toString().includes(`data-t1-art="pair-${it}-right"`)) F.push(`${at}: the right ${it} picture is not the drawing of it`); }
  }
  // ---- record pages carry no answer
  if (record) { if (/data-dk-answer="(right|[0-9])/.test(html)) F.push(`${at}: a record page carries an answer`); }
  else if (!/data-dk-answer="(right|[^"n][^"]*)"/.test(html) && !lefts.length) F.push(`${at}: a closed page with no answer`);
  // ---- sentences a child reads; numbers
  const limit = id.startsWith('G2') ? 12 : id.startsWith('G3') ? 15 : 99;
  for (const e of root.querySelectorAll('.s3-text, .s3-pick, .g1-text')) for (const s0 of T(e).split(/(?<=[.?!])\s+/)) { const n = words(s0).length; if (n > limit) F.push(`${at}: a sentence of ${n} words (${limit}): "${s0.slice(0, 60)}"`); }
  for (const m of allText.matchAll(/\$?\b\d[\d,]*\b/g)) { const v = num(m[0]); if (v > 1000 && !(HISTORY.has(mode) && v >= 1800 && v <= 1999 && !m[0].startsWith('$'))) F.push(`${at}: the number ${m[0]} (within 1,000)`); }
  info.sig = [groups.length, root.querySelectorAll('[data-t1-blank]').length, (html.match(/data-dk-writerow/g) || []).length, root.querySelectorAll('[data-t1-row]').length, lefts.length, root.querySelectorAll('[data-t1-some]').length, (html.match(/data-dk-prompt/g) || []).length, root.querySelectorAll('[data-t1-source]').length, (html.match(/class="s3-pick"/g) || []).length, (html.match(/class="dk-tile/g) || []).length, (html.match(/<img /g) || []).length];
  return { F, info };
}
function expectOf(mode, item, root, meta, lv) {
  const [id0, sub] = item.split(':');
  if (mode === 't1-cleanup' && item === 'leader') return LEADER[meta.__event || (/litter/i.test(T(root)) ? 'park' : 'books')];
  if (mode === 't1-boat') return item === 'question' ? ['wide', 'heavy'] : ROWS['t1-boat'][item];
  if (mode === 't1-unitsq') return item === 'unit-square' ? 'unit' : item === 'covering' ? 'right' : undefined;
  if (mode === 't1-specialize' && item === 'more') return 'Way 2';
  if (mode === 't1-profit' && item === 'more') return meta.__best ? meta.__best.word.toLowerCase().replace(/^/, 'the ') : null;
  if (mode === 't1-claim' && item === 'claim') return 'The railroad helped Riverton grow.';
  if (LONG[mode]) return LONG[mode][id0];
  const tab = ROWS[sub ? `${mode}:${sub}` : mode];
  if (!tab) return undefined;
  return tab[id0];
}

/* ============================================================== the tell measures */
function surfaceTells(cards) {
  const out = [], kinds = [...new Set(cards.map((c) => c[1]))];
  if (kinds.length < 2) return out;
  const feats = new Map();
  const add = (f, i) => { if (!feats.has(f)) feats.set(f, new Set()); feats.get(f).add(i); };
  cards.forEach(([t, k], i) => { const w = words(t); new Set(w).forEach((x) => add('word "' + x + '"', i)); add('first word "' + w[0] + '"', i); add('last word "' + w[w.length - 1] + '"', i); if (/\?/.test(t)) add('a question mark', i); for (let L = 1; L <= 30; L++) add(w.length <= L ? 'at most ' + L + ' words' : 'more than ' + L + ' words', i); });
  // a feature of ONE card text is that card's own content, not a tell: a feature counts when two or more distinct texts carry it
  const texts = cards.map((c) => c[0]);
  for (const [f, set] of [...feats]) if (new Set([...set].map((i) => texts[i])).size < 2) feats.delete(f);
  for (const k of kinds) {
    const pos = cards.map((c) => c[1] === k), P = pos.filter(Boolean).length, N = pos.length - P;
    if (P < 20 || N < 20) continue;
    for (const [f, set] of feats) {
      let tp = 0, fp = 0; for (const i of set) { if (pos[i]) tp++; else fp++; }
      const ba = (tp / P + (N - fp) / N) / 2;
      if (ba > LIMIT) out.push(`${f} sorts "${k}" at ${(ba * 100).toFixed(0)}%`);
    }
  }
  return out;
}
function matchTell(matches) {
  if (!matches.length) return null;
  let hit = 0;
  for (const m of matches) {
    const lw = new Set(words(m.left).filter((w) => !STOP.has(w)).map((w) => w.replace(/s$/, '')));
    const score = (r) => words(r).filter((w) => !STOP.has(w)).map((w) => w.replace(/s$/, '')).filter((w) => lw.has(w)).length;
    const sc = m.rights.map(score), best = Math.max(...sc);
    if (best > 0 && sc.filter((x) => x === best).length === 1 && m.rights[sc.indexOf(best)] === m.right) hit++;
  }
  return hit / matches.length;
}

/* ============================================================== 1. build */
function checkType(t, mode, seeds, tellSeeds) {
  const F = [], pos = new Map(), cards = [], longs = [], matches = [], sigs = { 1: [], 2: [], 3: [] };
  let salesAgree = 0, salesN = 0;
  const sortType = ROWS[mode] || MATCH[mode] || LONG[mode];
  for (const lv of [1, 2, 3]) {
    const N = sortType ? Math.max(seeds, tellSeeds) : seeds;
    for (let v = 1; v <= N; v++) {
      let b;
      try { b = buildOf(t, lv, v); } catch (e) { F.push(`${t.id} L${lv} copy ${v}: the build throws ${e.message}`); continue; }
      const { F: f, info } = judgePage(t.id, mode, lv, b.bodyHtml, { ...(b.meta || {}) });
      if (v <= seeds) F.push(...f.map((x) => `copy ${v}: ${x}`));
      if (v <= 20) sigs[lv].push(info.sig.join(','));
      for (const g of info.groups) { const k = `L${lv} k${g.k}`; if (!pos.has(k)) pos.set(k, new Array(g.k).fill(0)); pos.get(k)[g.idx]++; }
      // no page puts its answers at one place or takes turns (rows that share a choice list, four or more)
      const bySet = new Map(); info.groups.forEach((g) => { const s0 = g.opts.slice().sort().join('|'); if (!bySet.has(s0)) bySet.set(s0, []); bySet.get(s0).push(g); });
      for (const gs of bySet.values()) if (gs.length >= 4 && gs[0].opts.join('|') === gs[gs.length - 1].opts.join('|')) { const seq = gs.map((g) => g.idx); if (new Set(seq).size === 1 || (gs[0].k === 2 && seq.every((x, i) => i === 0 || x !== seq[i - 1]))) F.push(`copy ${v}: ${t.id} L${lv}: the answers ${new Set(seq).size === 1 ? 'all at one place' : 'take turns'} (${seq.join('')})`); }
      cards.push(...info.cards.map((c) => [c[0], `${c[1]}`])); longs.push(...info.longs); matches.push(...info.matches);
      if (info.salesTell !== null && info.salesTell !== undefined) { salesN++; if (info.salesTell) salesAgree++; }
    }
  }
  // positions within a band of chance
  for (const [k, arr] of pos) { const n = arr.reduce((a, b) => a + b, 0); if (n < 200) continue; arr.forEach((c, i) => { const sh = c / n, ch = 1 / arr.length; if (sh < ch * 0.6 || sh > ch * 1.4) F.push(`${t.id} ${k}: the answer at place ${i + 1} on ${(sh * 100).toFixed(0)}% of groups (chance ${(ch * 100).toFixed(0)}%)`); }); }
  surfaceTells(cards).forEach((x) => F.push(`${t.id}: tell: ${x}`));
  surfaceTells(longs).forEach((x) => F.push(`${t.id}: tell in the long choices: ${x}`));
  const mt = matchTell(matches); if (mt !== null && mt > LIMIT) F.push(`${t.id}: tell: matching by shared words finds ${(mt * 100).toFixed(0)}% of the partners`);
  if (salesN >= 50 && Math.max(salesAgree, salesN - salesAgree) / salesN > LIMIT) F.push(`${t.id}: tell: the stand with more sales has the bigger profit on ${(salesAgree / salesN * 100).toFixed(0)}% of pages`);
  for (const [a, c] of [[1, 2], [2, 3], [1, 3]]) if (sigs[a].length && sigs[a].every((s0, i) => s0 === sigs[c][i])) F.push(`${t.id}: levels ${a} and ${c} build the same page shape`);
  let threw = false; try { buildOf(t, 1, 1, 'de'); } catch (e) { threw = true; } if (!threw) F.push(`${t.id}: a German page builds (English only; the locale must refuse)`);
  if (JSON.stringify(t.onlyLocales) !== '["en"]') F.push(`${t.id}: onlyLocales is not ['en']`);
  return F;
}

(async () => {
  if (!POISON) {
    for (const [id, mode] of TYPES) {
      const t = loadType(id);
      ok(t && t.id === id, `${id} does not load`);
      if (!t) continue;
      const f = checkType(t, mode, SEEDS, TELL_SEEDS);
      ok(!f.length, `${id}: ${f.length} faults: ${[...new Set(f)].slice(0, 6).join(' | ')}`);
      if (typeof t.levelSetWords !== 'function') faults.push(`${id}: no levelSetWords`);
      process.stdout.write(id + ' ');
    }
    console.log(`\nbuild done (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }

  /* ============================================================== 2. render */
  const puppeteer = (!NO_RENDER || POISON) ? require(require.resolve('puppeteer', { paths: [WG] })) : null;
  const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
  const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-t1');
  fs.mkdirSync(OUTD, { recursive: true });
  let browser = null, page = null;
  const render = async (type, lv, v, base) => {
    const strings = withLevelInstruction(resolveStrings(type.id, 'en', type), type.id, lv, 'en');
    const r = await renderInstance({ type, theme: null, difficulty: lv, locale: 'en', strings, variant: v, page, outDir: OUTD, baseName: base });
    for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
    return r;
  };
  let swept = 0;
  if (!NO_RENDER && !POISON) {
    browser = await puppeteer.launch({ headless: 'new' }); page = await browser.newPage();
    const layoutSweep = async (t, lv, n) => {
      const seen = new Set(), F = [];
      for (let v = 1; v <= n; v++) {
        const b = buildOf(t, lv, v);
        const h = crypto.createHash('sha1').update(b.bodyHtml).digest('hex'); if (seen.has(h)) continue; seen.add(h);
        await page.evaluate((html) => { document.querySelector('main.ws-body').innerHTML = html; }, b.bodyHtml);
        await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))));
        for (const x of await t.verify(page)) F.push(`copy ${v}: ${x}`);
      }
      return { n: seen.size, F };
    };
    try {
      for (const [id] of TYPES) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) { const r = await render(t, lv, v, `${id}-L${lv}-v${v}`); const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} L${lv} v${v}: ${bad.slice(0, 3).join(' | ')}`); }
          const sw = await layoutSweep(t, lv, QUICK ? 30 : SEEDS); swept += sw.n;
          ok(!sw.F.length, `${id} L${lv} layout sweep (${sw.n} distinct of ${QUICK ? 30 : SEEDS}): ${[...new Set(sw.F.map((x) => x.replace(/^copy \d+: /, '')))].slice(0, 3).join(' | ')} [${sw.F.length} faults, e.g. ${sw.F[0] ? sw.F[0].slice(0, 12) : ''}]`);
        }
        process.stdout.write(id + ' ');
      }
    } finally { await browser.close(); }
    console.log(`\nrender done: ${TYPES.length * 3 * (QUICK ? 1 : 2)} pages rendered, ${swept} distinct pages swept (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }

  /* ============================================================== 3. poisons */
  if (POISON) {
    let poisons = 0, killed = 0; const plog = [];
    const judge = (name, f, re) => { poisons++; const k = f.some((x) => re.test(x)); plog.push(`  ${name}: ${k ? 'KILLED' : f.length ? 'WRONG REASON — ' + f.slice(0, 2).join(' | ') : 'SILENT'}`); if (k) killed++; };
    const modeOf = Object.fromEntries(TYPES);
    const PS = 120;
    const spoil = (id, fn) => { const t = loadType(id); return { ...t, build(a, c) { const r = t.build(a, c); return { ...r, bodyHtml: fn(r.bodyHtml, a) }; } }; };
    const controls = new Set();
    const control = (id) => { if (controls.has(id)) return; controls.add(id); const f = checkType(loadType(id), modeOf[id], PS, PS); plog.push(`  control ${id}: ${f.length ? 'FAILS — ' + f.slice(0, 2).join(' | ') : 'passes'}`); ok(!f.length, `control ${id}: ${f.slice(0, 3).join(' | ')}`); };
    const pb = (name, id, fn, re) => { control(id); judge(name, checkType(spoil(id, fn), modeOf[id], PS, PS), re); };
    const pbank = (name, id, mutate, re) => { control(id); const undo = mutate(); try { judge(name, checkType(loadType(id), modeOf[id], PS, PS), re); } finally { undo(); } };
    const setRight = (h, pickIdx) => { const r = parse(h); let i = 0; for (const g of r.querySelectorAll('[data-g1-one]')) { const ps = g.childNodes.filter((n) => n.getAttribute && n.getAttribute('data-dk-answer')); if (ps.length < 2) continue; const right = ps.find((p) => p.getAttribute('data-dk-answer') === 'right'); const want0 = pickIdx(i++, ps.length); const others = ps.filter((p) => p !== right); const order = others.slice(); order.splice(want0, 0, right); g.childNodes = order; } return r.toString(); };
    const swapField = (arr, id, k, v) => { const x = arr.find((y) => y.id === id); const o = x[k]; x[k] = v; return () => { x[k] = o; }; };
    // ---- build / bank poisons
    pbank('PB1 an incentive stamped the wrong kind', 'G3-791', () => swapField(B.INCENTIVES, 'sale', 'kind', 'negative'), /the page's answer/);
    pbank('PB2 two reasons swapped in the citizens match', 'G3-787', () => { const a = B.PARTICIPATE.find((x) => x.id === 'jury'), b = B.PARTICIPATE.find((x) => x.id === 'obey'), o = a.why; a.why = b.why; b.why = o; return () => { b.why = a.why; a.why = o; }; }, /match: /);
    pbank('PB3 every positive incentive ends "today"', 'G3-791', () => { const xs = B.INCENTIVES.filter((x) => x.kind === 'positive'), o = xs.map((x) => x.text); xs.forEach((x) => { x.text = x.text.replace(/\.$/, ' today.'); }); return () => xs.forEach((x, i) => { x.text = o[i]; }); }, /tell: word "today"/);
    pbank('PB4 a sentence of 20 words', 'G3-806', () => swapField(B.CARE, 'scrape', 'text', 'you scrape your knee on the playground when you fall down while you run very fast to the big slide'), /a sentence of \d+ words/);
    pbank('PB5 a second value fits a view', 'G3-789', () => { const v = B.VIEWS.find((x) => x.id === 'skate'); return swapField(v.people, 'budget', 'value', 'keeping people from getting hurt'); }, /right cards fit|not the gate's/);
    pbank('PB6 the garden poster made for farm families too', 'G3-799', () => swapField(B.AUDIENCE_SOURCES, 'garden', 'audience', 'farm families in the county'), /the page's answer|printed twice/);
    pbank('PB7 each health effect starts with its thing', 'G3-805', () => { const o = B.SURROUNDINGS.map((x) => x.effect); B.SURROUNDINGS.forEach((x) => { x.effect = x.thing.split(' ').filter((w) => !STOP.has(w))[0] + ' ' + x.effect; }); return () => B.SURROUNDINGS.forEach((x, i) => { x.effect = o[i]; }); }, /matching by shared words/);
    pbank('PB8 a bad way to handle an influence that the gate does not know', 'G3-807', () => swapField(B.STRATEGIES, 'dare', 'bad', 'Go home and ride later.'), /bad ways by the gate|circle-every/);
    pb('PB9 the right answer always first', 'G3-814', (h) => setRight(h, () => 0), /the answer at place 1/);
    pb('PB10 the answers take turns', 'G3-791', (h) => setRight(h, (i) => i % 2), /take turns/);
    pb('PB11 two right in one group', 'G3-810', (h) => h.replace(/(data-g1-one="1"[^>]*>[\s\S]*?)data-dk-answer="no"/, '$1data-dk-answer="right"'), /has 2 right/);
    pb('PB12 a hundreds answer off', 'G2-756', (h) => h.replace(/data-t1-blank="n" data-dk-answer="(\d+)"/, (m, v) => `data-t1-blank="n" data-dk-answer="${+v + 10}"`), /the n blank says/);
    pb('PB13 a figure stamped one square more', 'G3-785', (h) => h.replace(/data-t1-figure="(\d+)"/, (m, v) => `data-t1-figure="${+v + 1}"`), /a figure of \d+ squares stamped/);
    pb('PB14 a split part off', 'G3-786', (h, a) => (a.difficulty < 3 ? h.replace(/data-t1-blank="p1" data-dk-answer="(\d+)"/, (m, v) => `data-t1-blank="p1" data-dk-answer="${+v + 1}"`) : h.replace(/data-t1-blank="sum" data-dk-answer="(\d+)"/, (m, v) => `data-t1-blank="sum" data-dk-answer="${+v + 1}"`)), /blank says/);
    pb('PB15 a profit off', 'G3-794', (h) => h.replace(/(data-t1-blank="[a-z]+:profit" data-dk-answer=")(\d+)/, (m, a, v) => a + (+v + 1)), /profit blank says/);
    pb('PB16 the pizzas counted wrong', 'G3-792', (h) => h.replace(/data-t1-blank="way1" data-dk-answer="(\d+)"/, (m, v) => `data-t1-blank="way1" data-dk-answer="${+v + 3}"`), /way1 blank says/);
    pb('PB17 a trade stamped out of order', 'G3-793', (h) => { const m = [...h.matchAll(/data-t1-trade="(\d)" data-dk-answer="([^"]+)"/g)]; return m.length < 2 ? h : h.replace(`data-t1-trade="1" data-dk-answer="${m[0][2]}"`, `data-t1-trade="1" data-dk-answer="${m[1][2]}"`).replace(`data-t1-trade="2" data-dk-answer="${m[1][2]}"`, `data-t1-trade="2" data-dk-answer="${m[0][2]}"`); }, /the trades stamped/);
    pb('PB18 a climate letter wrong', 'G3-796', (h, a) => (a.difficulty === 1 ? h.replace('Place ', 'Place Z') : h.replace(/(data-t1-blank="letter" data-dk-answer=")([A-D])/, (m, x, L0) => x + (L0 === 'A' ? 'B' : 'A'))), /letter blank says|names letter/);
    pb('PB19 a record page with an answer', 'G3-802', (h) => h.replace('data-t1-record="1"', 'data-t1-record="1" data-dk-answer="right"'), /record page carries an answer/);
    pb('PB20 a number above 1,000', 'G3-794', (h) => h + '<span class="s3-text" data-dk-box>The fair sold 1500 cups.</span>', /the number 1500 \(within 1,000\)/);
    pb('PB21 a good way stamped not right', 'G3-807', (h) => h.replace(/(data-t1-some="1"[\s\S]*?)data-dk-answer="right"/, '$1data-dk-answer="no"'), /circle-every \w+: ".*" stamped no/);
    { const t = loadType('G3-809'); control('G3-809'); judge('PB22 level 2 built as level 1', checkType({ ...t, build(a, c) { return t.build({ ...a, difficulty: a.difficulty === 2 ? 1 : a.difficulty }, c); } }, 't1-barriers', 30, 30), /levels 1 and 2 build the same/); }
    { const t = loadType('G3-813'); control('G3-813'); judge('PB23 a German page builds', checkType({ ...t, build(a, c) { return t.build({ ...a, locale: 'en' }, c); } }, 't1-listen', 30, 30), /a German page builds/); }
    pb('PB24 the right boat picture is the wrong drawing', 'K-752', (h) => h.replace('data-t1-art="pair-float-right"', 'data-t1-art="pair-float-wrong"'), /the right float picture/);
    pb('PB26 a second land-changing card on a level-3 page', 'G3-795', (h) => h.replace(/data-t1-card="(adobe|robe|posts|parka|seal|stilts|leaf)"/, 'data-t1-card="clear"'), /2 cards change the land/);
    pb('PB27 every influence row holds the same number of good ways', 'G3-807', (h) => { const r = parse(h); for (const g of r.querySelectorAll('[data-t1-some]')) { const ps = g.querySelectorAll('[data-dk-answer]'); const goods = ps.filter((p) => p.getAttribute('data-dk-answer') === 'right'); if (goods.length === 2) goods[1].parentNode.removeChild(goods[1]); } return r.toString(); }, /holds 1 good ways \(a count to learn\)/);
    pb('PB28 a number matched to the wrong blocks', 'G2-756', (h) => h.replace(/data-t1-blank="match" data-dk-answer="A"/, 'data-t1-blank="match" data-dk-answer="Q"'), /matches picture Q/);
    pb('PB29 the level-3 match of numbers to blocks left out', 'G2-756', (h) => h.replace(/data-t1-matchnum=/g, 'data-x='), /lacks the match of three numbers/);
    pb('PB25 the flats drawn one fewer', 'G2-756', (h) => h.replace(/data-lcs-block="hundred"/, 'data-lcs-block="x"'), /draws \d+ hundred-flats/);
    // ---- render poisons: each type's control is its clean page (rendered first)
    browser = await puppeteer.launch({ headless: 'new' }); page = await browser.newPage();
    try {
      const rc = new Set();
      const pr = async (name, id, lv, fn, re) => {
        if (!rc.has(id + lv)) { rc.add(id + lv); const c = await render(loadType(id), lv, 1, 'control'); const bad = [].concat(c.qa.verify || [], c.qa.lints || []); plog.push(`  control ${id} L${lv}: ${bad.length ? 'FAILS — ' + bad[0] : 'passes'}`); ok(!bad.length, `render control ${id} L${lv}: ${bad.slice(0, 2).join(' | ')}`); }
        const r = await render(spoil(id, fn), lv, 1, 'poison'); judge(name, [].concat(r.qa.verify || [], r.qa.lints || []), re);
      };
      await pr('PR1 one hundred-flat fewer drawn', 'G2-756', 1, (h) => h.replace(/data-t1-hundreds="(\d+)"/, (m, v) => `data-t1-hundreds="${+v + 1}"`), /a row draws \d+ flats but stamps/);
      await pr('PR2 a figure missing a square', 'G3-785', 2, (h) => h.replace(/<rect [^>]*data-t1-cell="1"\/>/, ''), /a figure draws \d+ squares/);
      await pr('PR3 a covering with a gap stamped right', 'G3-785', 1, (h) => h.replace('data-t1-covering="gap"', 'data-t1-covering="right"'), /the covering stamped right draws a gap/);
      await pr('PR4 the unit tile drawn 1.5 units', 'G3-785', 1, (h) => h.replace(/(data-t1-tilesize="1x1"[^>]*>)<rect x="2" y="2" width="(\d+)"/, (m, a, w) => `${a}<rect x="2" y="2" width="${+w * 1.5}"`), /the tile 1x1/);
      await pr('PR5 the split line moved a column', 'G3-786', 1, (h) => h.replace(/(<line x1=")([0-9.]+)(" y1="1" x2=")([0-9.]+)("[^>]*data-t1-splitline)/, (m, a, x, b, x2, c) => a + (+x + 24) + b + (+x2 + 24) + c), /split line is not after column/);
      await pr('PR6 a climate dot moved into the sea', 'G3-796', 2, (h) => h.replace(/(<circle cx=")([0-9.]+)(" cy="[0-9.]+" r="4" fill="#E4574B" stroke="#3A3530" stroke-width="1.2" data-t1-dot="equator")/, (m, a, x, b) => a + (+x - 70) + b), /dot is not on/);
      await pr('PR7 a pizza fewer drawn', 'G3-792', 1, (h) => h.replace(/(data-t1-pics="way2"[^>]*>)<img [^>]*>/, '$1'), /way2: \d+ pictures drawn/);
      await pr('PR8 a writing line 24 px', 'G3-788', 3, (h) => h.replace(/(data-t1-frame="solve"[\s\S]*?<svg data-dk-writerow="1"[^>]*?)width="[0-9.]+"/, '$1width="24"'), /a writing line \d+ px/);
      await pr('PR9 a choice\'s words past its ring', 'G3-814', 1, (h) => h.replace(/(class="s3-pick" data-dk-box data-s3-pick="[^"]*" data-dk-answer="(right|no)" data-t1-opt="[^"]*" style="[^"]*?)width:330px/, '$1width:60px;height:24px;overflow:hidden'), /run out of their ring|runs out of its card/);
      await pr('PR10 a card\'s words under its choices', 'G3-791', 1, (h) => h.replace(/(data-t1-card="[a-z]+"[^>]*style="[^"]*?)width:\d+px/, '$1flex-shrink:0;width:620px'), /its words run under its choices|collide|runs out|exceeds/);
      await pr('PR11 a page 200 px too tall', 'G3-806', 2, (h) => h.replace('data-t1-tip="1"', 'data-t1-tip="1" data-x="1"').replace(/(<div class="dk-tile dk-tile--white" data-dk-box data-t1-tip="1" data-x="1" style=")/, '$1margin-bottom:200px;'), /the stack is|footer|below the body/);
      await pr('PR12 every choice of a circle-every group right', 'G3-807', 1, (h) => h.replace(/(<div data-t1-some="1" data-dk-item="[a-z]+"[^>]*>)([\s\S]*?)(<\/div>)/, (m, a, b, c) => a + b.replace(/data-dk-answer="no"/g, 'data-dk-answer="right"') + c), /a circle-every group with \d+ right of \d+/);
      await pr('PR13 two tiles on top of each other', 'G3-803', 2, (h) => h.replace(/(<div class="dk-tile dk-tile--white" data-dk-box data-t1-key="1" style=")/, '$1margin-bottom:-60px;'), /two boxes collide/);
      await pr('PR14 an off-palette colour in a drawing', 'G3-800', 1, (h) => h.replace(/#F3E6C4/, '#123456'), /palette/);
      await pr('PR15 map words too small to read', 'G3-800', 1, (h) => h.replace(/font-size="11" fill="#3A3530">under water/, 'font-size="6" fill="#3A3530">under water'), /font too small/);
      await pr('PR16 a hundreds page with no rows', 'G2-756', 1, (h) => h.replace(/data-t1-hundreds="/g, 'data-x="'), /no hundreds rows/);
      await pr('PR17 the map with no places', 'G3-796', 2, (h) => h.replace(/data-t1-place="/g, 'data-x="'), /no places on the map/);
    } finally { await browser.close(); }
    console.log(plog.join('\n'));
    console.log(`poisons: ${killed} of ${poisons} killed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    ok(killed === poisons, `${poisons - killed} poisons not killed`);
  }

  console.log(`\n${checks} checks, ${faults.length} failed`);
  for (const f of faults.slice(0, 60)) console.log('  FAIL ' + f.slice(0, 700));
  process.exit(faults.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
