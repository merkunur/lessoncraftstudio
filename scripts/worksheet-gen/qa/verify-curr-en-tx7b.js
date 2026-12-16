/**
 * verify-curr-en-tx7b.js — the gate of the English Texas batch TX7b (K-3 science, social studies and health lines the page
 * review of 2026-12-16 found only partly taught: magnets, light, landforms and weather, the six problem-solving steps,
 * germs and vaccines, sharp things, properties, bodies of water, life cycles, choices when buying, symbols, reduce-reuse-
 * recycle, people changing the land, drought and flood, Texas fossils, adapting to and modifying a region, why communities
 * formed, movement of people, goods and ideas, refusing unhealthy food, bullying: K-897 … K-902, G1-898 … G1-902, G2-885,
 * G2-886, G3-963 … G3-969; factory types/_shared/curr-en-tx7b.js on top of curr-en-tx4.js, banks data/curr-en/tx7b-*.js).
 *
 *   node qa/verify-curr-en-tx7b.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx7b.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx7b.js --poison     the poisons alone, each against its clean control
 *   --only=K-897,G3-964   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN answer to every question it can work out from what the page prints or
 * from its own tables — which things a magnet pulls, which ends of two drawn magnets push apart (read from the drawing),
 * how the bear looks in the room drawn (read from the scene), what gives light, land and water, weather and what we use,
 * which habits spread or stop germs and what is true of vaccines, which things can hurt and how, the shape, color,
 * texture, size and weight of every thing on G1-898 (and so the rule of each finished sort, worked out from its pictures),
 * the balance drawn against the key, the bodies of water and the three life cycles, the one pair a budget buys (worked out
 * from the prices printed), goods and services, Texas and U.S. symbols and what they stand for, reduce-reuse-recycle,
 * materials, conserve and replenish, the changes people make and why, what each drought and flood story says happened
 * (from the story's own evidence), the Texas fossils, their places and environments, adapt and modify, why communities
 * formed, people-goods-ideas, helps or makes it harder, what a habit does to the body, helpful or not helpful. Every key
 * of those pages is checked against it, and every other option of a match must not also fit. Everything else is wired
 * against the bank: the key is the right option, and the right option is the bank's.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx7b.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL_IDS = [...range('K', 897, 902), ...range('G1', 898, 902), ...range('G2', 885, 886), ...range('G3', 963, 969)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
/** pages that need a note for the teacher: germs and vaccines, refusing food, bullying */
const SENSITIVE = new Set(['K-901', 'G3-968', 'G3-969']);
/** the pages whose drawn parts the gate checks in its poisons */
const PERFORMANCE = new Set();
/** levels where the child only writes (K-900 level 3: the six steps for a story, in the child's own words) */
const PERFORMANCE_LV = new Set(['K-900:3']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;
const DRUG_NAMES = /\b(fentanyl|opioids?|heroin|cocaine|meth|methamphetamine|marijuana|cannabis|weed|oxy\w*|xanax|vape|vaping|alcohol|beer|wine|cigarettes?)\b/i;
const FRIGHT = /\bneedles?\b|\bshots?\b|\bsyringe|\binject|\bdie of\b|\bkills?\b/i;

/* ================================================================ 1. the gate's own facts and answers */
const picNoun = (p) => String(p).split('=')[0].replace(/^tx7b:/, '').split('/').pop().replace(/_\d+$/, '').replace(/[_-]/g, ' ');
const picLabel = (p) => (String(p).includes('=') ? String(p).split('=').pop() : picNoun(p));
const bare = (s) => norm(s).toLowerCase().replace(/^(a|an|the|some) /, '').replace(/[.?!]$/, '');
const inSet = (sets) => (s) => { const n = bare(s); for (const [k, set] of Object.entries(sets)) if (set.includes(n)) return k; return null; };
const classify = (rules) => (s) => { const t = norm(s).toLowerCase(); for (const [re, c] of rules) if (re.test(t)) return c; return null; };

/** SCI.K.7: what a magnet pulls (iron and steel) */
const MAGNET = inSet({ yes: ['nail', 'paper clip', 'safety pin', 'bobby pin', 'screw'], no: ['crayon', 'eraser', 'ball', 'teddy bear', 'feather', 'leaf', 'blocks', 'wooden block', 'plastic spoon', 'apple', 'book', 'pillow'] });
/** SCI.K.8.A: what gives light */
const LIGHT = inSet({ 'gives light': ['sun', 'lamp', 'flashlight', 'candle', 'lantern'], 'no light': ['ball', 'book', 'apple', 'blocks', 'pillow', 'shoe'] });
/** the scene drawn: how the bear looks in it */
const SCENE_LOOK = { 'light-bright': 'bright colors', 'light-dim': 'gray and dim', 'light-dark': 'I cannot see it' };
const SCENE_ASKED = classify([[/not .*at all|no light/, 'light-dark'], [/gray|little light/, 'light-dim'], [/best|most light/, 'light-bright']]);
/** SS.K.4.A */
const LAND = inSet({ land: ['mountain', 'hill', 'plain'], water: ['lake', 'river', 'ocean', 'pond'] });
const WEATHER = inSet({ weather: ['sunny', 'rain', 'windy', 'snow', 'storm', 'cloudy'], 'we use it': ['trees', 'rocks', 'soil', 'water to drink'] });
const TOWN = classify([[/ocean|waves|palm/, 'beach town'], [/cactus|dry|flat roof/, 'desert town']]);
/** HE.K.2.C */
const GERMS = classify([[/skipping|sharing|leaving|dirty hands/, 'spreads germs'], [/washing|my own|throwing the tissue away|getting my vaccines/, 'stops germs']]);
const VACCINE = classify([[/candy|never need|from a friend|only for grown-ups/, 'not true'], [/helps your body|doctor or a nurse|keep friends|babies/, 'true']]);
const GERM_FIX = classify([[/bathroom/, ['wash your hands']], [/shared cup/, ['use your own cup']], [/cough/, ['cough into your elbow', 'stay home if you’re sick']], [/tissue/, ['throw tissues away', 'wash your hands']], [/toothbrush/, ['use your own toothbrush']]]);
/** HE.K.10.B */
const HURTS = inSet({ 'can hurt': ['knife', 'scissors', 'screwdriver', 'saw', 'broken glass', 'nail'], safe: ['teddy bear', 'book', 'ball', 'pillow', 'crayon', 'feather'] });
const SAFE_DO = classify([[/^run |^play with|^pick up|as a toy|^touch/, 'not safe'], [/closed|^leave|^tell|^stay away/, 'safe']]);
const HOW_HURTS = { knife: ['cut', 'poke'], scissors: ['cut', 'poke'], handsaw: ['cut'], saw: ['cut'], 'broken glass': ['cut', 'poke'], screwdriver: ['poke'], nail: ['poke'], hammer: ['hit'], iron: ['burn'], candle: ['burn'] };
/** SCI.1.6.A: every thing's properties (null: the gate does not hold it) */
const PROP = {
  ball: { shape: 'round', texture: 'smooth', size: 'big' }, marble: { shape: 'round', texture: 'smooth', size: 'small' }, orange: { shape: 'round', texture: null, size: 'big' },
  button: { shape: 'round', texture: 'smooth', size: 'small' }, book: { shape: 'not round', texture: 'smooth', size: 'big' }, block: { shape: 'not round', texture: 'smooth', size: null },
  crayon: { shape: 'not round', texture: 'smooth', size: null }, dice: { shape: 'not round', texture: 'smooth', size: 'small' }, die: { shape: 'not round', texture: 'smooth', size: 'small' },
  feather: { shape: 'not round', texture: 'soft', size: null }, rock: { shape: null, texture: 'rough', size: null }, pinecone: { shape: 'not round', texture: 'rough', size: null },
  pineapple: { shape: 'not round', texture: 'rough', size: 'big' }, pillow: { shape: 'not round', texture: 'soft', size: 'big' }, 'teddy bear': { shape: 'not round', texture: 'soft', size: 'big' },
  'paper clip': { shape: 'not round', texture: 'smooth', size: 'small' }, eraser: { shape: 'not round', texture: 'smooth', size: 'small' },
};
const ROUND = inSet({ round: ['ball', 'marble', 'button', 'orange'], 'not round': ['book', 'block', 'crayon', 'feather', 'pinecone'] });
const COLOR = inSet({ red: ['apple', 'strawberry', 'tomato', 'die'], yellow: ['lemon', 'banana', 'chick'] });
const TEXTURE = inSet({ rough: ['rock', 'pinecone', 'pineapple'], smooth: ['marble', 'apple', 'button'], soft: ['feather', 'pillow', 'teddy bear'] });
const SIZE = inSet({ 'larger than a crayon': ['book', 'pillow', 'teddy bear', 'pineapple'], 'smaller than a crayon': ['button', 'marble', 'paper clip', 'die'] });
const HEAVIER = inSet({ heavier: ['rock', 'book', 'apple', 'pineapple'], lighter: ['feather', 'paper clip', 'button', 'leaf'] });
/** the rule of a finished sort: the one property on which each group agrees and the two groups differ */
function ruleOf(a, b) {
  const fits = ['shape', 'texture', 'size'].filter((k) => {
    const va = a.map((n) => (PROP[n] || {})[k]), vb = b.map((n) => (PROP[n] || {})[k]);
    return va.every((v) => v && v === va[0]) && vb.every((v) => v && v === vb[0]) && va[0] !== vb[0];
  });
  return fits.length === 1 ? fits[0] : `(${fits.length} rules fit: ${fits.join(', ')})`;
}
/** SCI.1.10.C: the bodies of water (size, shape, fresh or salt; color, see the bottom) */
const WATERS = {
  puddle: { size: 'small', shape: 'round', water: 'fresh' }, pond: { size: 'small', shape: 'round', water: 'fresh', color: 'green', bottom: 'no' }, stream: { size: 'small', shape: 'long', water: 'fresh', color: 'blue', bottom: 'yes' },
  river: { size: 'big', shape: 'long', water: 'fresh' }, lake: { size: 'big', shape: 'round', water: 'fresh' }, ocean: { size: 'big', shape: null, water: 'salt', color: 'blue', bottom: 'no' },
  'muddy puddle': { water: 'fresh', color: 'brown', bottom: 'no' },
};
const WATER_COL = classify([[/size/, 'size'], [/shape/, 'shape'], [/^water/, 'water'], [/color/, 'color'], [/bottom/, 'bottom']]);
const BIGGER = ['puddle', 'pond', 'lake', 'ocean'];
/** SCI.1.13.B */
const ANIMALS = { chicken: { start: 'hatches from an egg', baby: 'chick', milk: 'no' }, horse: { start: 'born alive', baby: 'foal', milk: 'yes' }, fish: { start: 'hatches from an egg', baby: 'fry', milk: 'no' } };
const ANIMAL_COL = classify([[/starts|born/, 'start'], [/baby/, 'baby'], [/milk/, 'milk']]);
const STAGES = { fish: [/egg/, /fry hatches/, /young fish/, /adult/], chicken: [/lays an egg/, /hatches/, /grows up/], horse: [/born/, /milk/, /young horse/, /foal of its own/] };
const CYCLE = classify([[/born alive|drinks its mother/, 'a horse'], [/in the water|called a fry/, 'a fish'], [/called a chick|nest|on land/, 'a chicken']]);
/** SS.1.8.C */
const SERVICE = inSet({ 'a good': ['loaf of bread', 'pair of shoes', 'toy car', 'bike', 'bag of apples', 'backpack'], 'a service': ['haircut', 'visit to the doctor', 'fixing the car', 'bus ride', 'car wash', 'checkup for the dog'] });
/** SS.1.13.A */
const SYMBOL_OF = inSet({ Texas: ['texas flag', 'alamo', 'bluebonnet', 'mockingbird'], 'United States': ['flag of the united states', 'liberty bell', 'statue of liberty', 'bald eagle', 'rose', 'uncle sam'] });
const STANDS = { 'liberty bell': ['freedom (liberty)'], 'statue of liberty': ['a welcome to people coming to America', 'freedom (liberty)'], alamo: ['the 1836 fight for Texas independence', 'Texas, the Lone Star State'], 'flag of the united states': ['our 50 states and the first 13 colonies', 'freedom (liberty)'], 'texas flag': ['Texas, the Lone Star State'], 'uncle sam': ['the government of the United States'] };
const BIRD_FLOWER = classify([[/united states government/, 'Uncle Sam'], [/texas independence/, 'the Alamo'], [/state bird/, 'the mockingbird'], [/national bird/, 'the bald eagle'], [/state flower/, 'the bluebonnet'], [/national flower/, 'the rose'], [/uncle sam/, 'the U.S. government'], [/welcome to people/, 'the Statue of Liberty']]);
/** SCI.2.11.B, SS.2.5.C */
const RRR = classify([[/recycling bin/, 'recycle'], [/old |keep |into a |wash a glass jar/, 'reuse'], [/both sides|cloth bag|one big|one paper towel/, 'reduce']]);
const MATERIAL = inSet({ paper: ['cereal box', 'newspaper', 'paper grocery bag'], plastic: ['plastic milk jug', 'yogurt cup', 'plastic water bottle'], metal: ['soda can', 'soup can', 'foil pie pan'] });
const CONSERVE = classify([[/plant|put young|compost/, 'replenish'], [/turn off|walk or ride|short shower/, 'conserve']]);
/** SS.2.5.A */
const LAND_CHANGE = classify([[/trash|oil covers|smoke/, 'pollution'], [/planted trees|park keeps|plant strips/, 'conservation'], [/houses|neighborhood|driveways/, 'building new homes']]);
const CHANGE_FITS = classify([[/stumps/, ['clearing land']], [/highway/, ['building a road']], [/cotton/, ['farming the land']], [/oil pump/, ['drilling for oil']], [/concrete wall/, ['building a dam']], [/new houses/, ['building homes']]]);
const WHY_FITS = classify([[/highway/, ['to travel faster']], [/corn and wheat/, ['to grow food']], [/oil/, ['to get fuel']], [/dam/, ['to store water']], [/houses/, ['to have homes']]]);
/** SCI.3.12.C: what the story's own evidence says happened */
const FATE = classify([[/died|dried up|none hatched/, 'perished'], [/ran |hopped|flew|walked many miles|floated|dug a new|crawled/, 'moved'], [/more of them than ever|laid many|grew tall|grew new|kept growing|bloomed|stayed green|plenty of food|many new pools/, 'thrived']]);
/** SCI.3.12.D: the fossils, what they were, where and what Texas was like */
const FOSSIL_FITS = classify([[/ammonite/, ['a sea animal with a coiled shell']], [/echinoid/, ['a sea urchin']], [/toenail/, ['an oyster']], [/palmwood/, ['a tree of a warm, wet forest']], [/track/, ['a giant reptile that walked on mud']], [/tooth/, ['a giant relative of the elephant']]]);
const FOSSIL_ENV = classify([[/ammonite|sea urchin|oyster|toenail/, 'a shallow sea'], [/track/, 'a muddy shore'], [/mammoth/, 'a grassland'], [/palmwood|palm/, 'a warm, wet forest']]);
const SITES = { 'Glen Rose': { lon: -97.75, lat: 32.23, fossil: /dinosaur tracks/ }, Waco: { lon: -97.15, lat: 31.6, fossil: /mammoth/ }, Austin: { lon: -97.74, lat: 30.27, fossil: /ammonite|sea urchin/ }, Livingston: { lon: -94.93, lat: 30.71, fossil: /palmwood/ } };
const SITE_Q = classify([[/muddy shore/, 'Glen Rose'], [/coiled shells|sea /, 'Austin'], [/mammoth|grassland/, 'Waco'], [/forest|palm/, 'Livingston']]);
/** SS.3.3.B */
const REGION = classify([[/adobe|canal/, 'desert'], [/snow|tunnel/, 'mountains'], [/stilts|boardwalk|marsh/, 'wetland'], [/tornado|wind/, 'plains']]);
const ADAPT = classify([[/dig canals|blast a tunnel|build levees|plow|fill in a marsh/, 'modify'], [/adobe|steep roofs|stilts|storm shelters|wear hats/, 'adapt']]);
/** SS.3.2.A */
const REASON = classify([[/worship|church|faith|religio|pray/, 'religious freedom'], [/fort|presidio|protect|safe|rules|quarrels|laws|army|sheriff/, 'security and laws'], [/oil|jobs?\b|soil|cotton|farming|cattle|railroad|land was cheap|crops/, 'material well-being']]);
/** D2.Geo.7.3-5 */
const MOVES = classify([[/recipe|songs|dances|learns a new game/, 'ideas'], [/ships .*carry|trucks carry|pipelines carry/, 'goods'], [/moves|move to|drive south/, 'people']]);
const HELPS = classify([[/slow|little water|floods|washes out|do not speak/, 'makes it harder'], [/lets|so ships|feel at home|help newcomers/, 'helps']]);
/** HE.3.8.B */
const BODY_FITS = classify([[/soda and sucking on candy/, ['teeth', 'heart']], [/salty chips/, ['heart']], [/skipping breakfast/, ['brain', 'muscles']], [/milk and eating yogurt/, ['bones', 'teeth', 'muscles']], [/beans, eggs, and fish/, ['muscles', 'brain', 'heart']]]);
/** HE.3.13.A */
const BULLY = classify([[/by accident|disagree|forgets/, 'not bullying'], [/every day|every night|again and again/, 'bullying']]);
const HELPFUL = classify([[/hit the bully|share the mean|laugh along|send a mean|keep it a secret|delete/, 'not helpful'], [/stop|tell a trusted|do not answer|block|stand next|report/, 'helpful']]);

/** the gate's own answer to a closed question (undefined: the gate holds none, so the bank's stands; null: it should hold
 * one and cannot tell, which fails) */
function ownAnswer(id, pool, x) {
  const kind = pool.replace(/\d+$/, '');
  const name = x.t || (x.pic && picLabel(x.pic)) || '';
  if (id === 'K-897' && (kind === 'sort' || kind === 'x7bgt')) return MAGNET(name);
  if (id === 'K-898' && kind === 'sort') return LIGHT(name);
  if (id === 'K-898' && kind === 'pick') { const want = SCENE_ASKED(x.q); return want ? [x.right, ...x.wrong].find((p) => picNoun(p) === want.replace('-', ' ')) || `(no ${want})` : null; }
  if (id === 'K-899' && pool === 'sort') return LAND(name);
  if (id === 'K-899' && pool === 'sort2') return WEATHER(name);
  if (id === 'K-899' && kind === 'pick') { const m = /^Circle the (.+)\.$/.exec(x.q); if (!m) return null; const fits = [x.right, ...x.wrong].filter((p) => bare(picLabel(p)) === bare(m[1])); return fits.length === 1 ? fits[0] : `(${fits.length} pictures fit)`; }
  if (id === 'K-899' && kind === 'choose') return TOWN(x.s);
  if (id === 'K-901' && kind === 'sort') return GERMS(name);
  if (id === 'K-901' && kind === 'choose') return VACCINE(x.s);
  if (id === 'K-902' && pool === 'sort') return HURTS(name);
  if (id === 'K-902' && pool === 'sort2') return SAFE_DO(name);
  if (id === 'K-902' && kind === 'choose') { const how = HOW_HURTS[picNoun(x.pic)]; if (!how) return null; const fits = [x.right, ...x.wrong].filter((o) => how.includes(o)); return fits.length === 1 ? fits[0] : `(${fits.length} options fit)`; }
  if (id === 'G1-898') return { sort: ROUND, sort2: COLOR, sort3: TEXTURE, sort4: SIZE }[pool] ? { sort: ROUND, sort2: COLOR, sort3: TEXTURE, sort4: SIZE }[pool](name) : undefined;
  if (id === 'G1-900' && kind === 'choose') return CYCLE(x.s);
  if (id === 'G1-901' && kind === 'sort') return SERVICE(name);
  if (id === 'G1-902' && kind === 'sort') return SYMBOL_OF(name);
  if (id === 'G1-902' && kind === 'choose') return BIRD_FLOWER(x.s);
  if (id === 'G2-885' && pool === 'sort') return RRR(name);
  if (id === 'G2-885' && pool === 'sort2') return MATERIAL(name);
  if (id === 'G2-885' && pool === 'sort3') return CONSERVE(name);
  if (id === 'G2-886' && kind === 'sort') return LAND_CHANGE(name);
  if (id === 'G3-963' && kind === 'text') return ['thrived', 'perished', 'moved'].includes(x.right) ? FATE(x.ev) : undefined;
  if (id === 'G3-964' && pool === 'choose') return FOSSIL_ENV(x.s);
  if (id === 'G3-964' && pool === 'choose2') return SITE_Q(x.s);
  if (id === 'G3-965' && kind === 'sort') return ADAPT(name);
  if (id === 'G3-966' && kind === 'choose') return REASON(x.s);
  if (id === 'G3-966' && kind === 'sort') return REASON(name);
  if (id === 'G3-967' && kind === 'sort') return MOVES(name);
  if (id === 'G3-967' && pool === 'choose') return HELPS(x.s);
  if (id === 'G3-969' && kind === 'sort') return HELPFUL(name);
  if (id === 'G3-969' && pool === 'choose2') return BULLY(x.s);
  return undefined;
}
/** a match: every answer that fits its card (undefined: the gate holds none) */
function matchFits(id, pool, a) {
  if (id === 'K-901') return GERM_FIX(a);
  if (id === 'G1-902') { const k = bare(a).replace(/^the /, ''); return STANDS[k] || null; }
  if (id === 'G2-886') return pool === 'match' ? CHANGE_FITS(a) : WHY_FITS(a);
  if (id === 'G3-964') return FOSSIL_FITS(a);
  if (id === 'G3-965') { const r = REGION(a); return r ? [r] : null; }
  if (id === 'G3-966') { const r = REASON(a); return r ? [r] : null; }
  if (id === 'G3-968') return BODY_FITS(a);
  return undefined;
}
/** a chart cell: the gate's own answer */
function gridAnswer(id, row, head) {
  const r = bare(row);
  if (id === 'G1-899') { const w = WATERS[r]; const c = WATER_COL(head); return w && c && c in w ? w[c] : null; }
  if (id === 'G1-900') { const a = ANIMALS[r]; const c = ANIMAL_COL(head); return a && c ? a[c] : null; }
  return undefined;
}

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    const g = id.split('-')[0];
    const m = /^(?:(?:SCI|SS|HE|ELAR)\.)?(K|1|2|3)\.\d+(?:\.[A-Z])?\s/.exec(B.lines || '');
    const c3 = /^D2\.\w+\.\d+\.3-5\s/.test(B.lines || '') && g === 'G3';
    if (!c3 && (!m || m[1] !== (g === 'K' ? 'K' : g.slice(1)))) f.push(`${id}: no TEKS line of its grade`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (SENSITIVE.has(id) !== !!B.sensitive) f.push(`${id}: ${SENSITIVE.has(id) ? 'a sensitive page not marked sensitive' : 'marked sensitive, the gate does not hold it so'}`);
    if (SENSITIVE.has(id) && !B.note) f.push(`${id}: a sensitive page without its note for the teacher`);
    const all = [];
    const walkS = (o, at) => {
      if (typeof o === 'string') {
        all.push([o, at]);
        if (/"/.test(o) || /(^|[\s(])'|'([\s).,;:!?]|$)|[A-Za-z]'[A-Za-z]/.test(o)) f.push(`${id} ${at}: a straight quote (${o.slice(0, 40)})`);
        if (/[A-Za-z0-9] [.,;:!?](?![.,;:!?] )/.test(o)) f.push(`${id} ${at}: a space before a punctuation mark (${o.slice(0, 40)})`);
        if (BRITISH_TICK.test(o)) f.push(`${id} ${at}: British “tick” (${o.slice(0, 40)})`);
        if (/\bparents?\b/i.test(o) && !/parents? or caregivers?/i.test(o)) f.push(`${id} ${at}: “parent” without “or caregiver” (${o.slice(0, 40)})`);
        if (/\.\.(?!\.)/.test(o)) f.push(`${id} ${at}: a double period`);
        if (DRUG_NAMES.test(o)) f.push(`${id} ${at}: a drug named (${o.match(DRUG_NAMES)[0]})`);
        if (id === 'K-901' && FRIGHT.test(o)) f.push(`${id} ${at}: a frightening word on a vaccine page (${o.match(FRIGHT)[0]})`);
        if (/\b(colour|favourite|neighbour|centre|metre|litre|mum|maths|grey)\b/i.test(o)) f.push(`${id} ${at}: British spelling (${o.slice(0, 40)})`);
        return;
      }
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walkS(v, at ? `${at}.${k}` : k);
    };
    walkS(B, '');
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P) || k === 'plan') continue;
      const kind = k.replace(/\d+$/, '');
      const qs = kind === 'choose' || kind === 'pick' ? P.items.map((x) => [x, x.right, x.wrong])
        : kind === 'match' ? P.items.map((x) => [x, x.b, []])
        : kind === 'sort' && P.cards ? P.cards.map((x) => [x, P.cols[x.c], []])
        : kind === 'text' ? P.texts.flatMap((t) => (t.qs || []).map((x) => [x, x.right, x.wrong]))
        : [];
      for (const [x, right, wrong] of qs) {
        if (wrong.includes(right)) f.push(`${id} ${k}: the right answer among the wrong (“${right}”)`);
        if (new Set(wrong).size !== wrong.length) f.push(`${id} ${k}: a wrong answer twice`);
        if (/keep (it|this|the) ?(a )?secret|keep the secret/i.test(right)) f.push(`${id} ${k}: a right answer that keeps a secret (“${right}”)`);
        if (kind === 'match') {
          const fits = matchFits(id, k, x.a);
          if (fits !== undefined && (!fits || !fits.includes(x.b))) f.push(`${id} ${k}: “${norm(x.a)}” is “${fits && fits.join(' or ')}” for the gate, the bank says “${x.b}”`);
          if (fits) for (const y of P.items) if (y !== x && y.b !== x.b && fits.includes(y.b) && !(x.also || []).includes(y.b)) f.push(`${id} ${k}: “${y.b}” also fits “${norm(x.a)}” and is not in its “also”`);
          if (fits) for (const e of P.extra || []) if (fits.includes(e) && !(x.also || []).includes(e)) f.push(`${id} ${k}: the extra “${e}” fits “${norm(x.a)}” and is not in its “also”`);
          continue;
        }
        const own = ownAnswer(id, k, x);
        if (own !== undefined && own !== right) f.push(`${id} ${k}: “${norm(x.s || x.q || x.t || picLabel(x.pic || ''))}” is “${own}” for the gate, the bank says “${right}”`);
      }
      // the parts the gate reads by itself
      if (kind === 'x7bgt') for (const c of (typeof P.cards === 'string' ? B[P.cards] : P).cards) { const o = MAGNET(c.t); if (o !== (c.c === 0 ? 'yes' : 'no')) f.push(`${id} ${k}: ${c.t} is “${o}” for the gate`); }
      if (kind === 'x7bpicrow') for (const x of P.items) { const o = SCENE_LOOK[picNoun(x.pic).replace(' ', '-')]; if (o !== x.right) f.push(`${id} ${k}: the scene ${x.pic} is “${o}” for the gate, the bank says “${x.right}”`); }
      if (kind === 'x7bgrid') for (const r of P.rows) P.cols.forEach((c, ci) => { const o = gridAnswer(id, r.name, c.h); if (o !== undefined && o !== r.ans[ci] && !(o === null && r.ans[ci] == null)) f.push(`${id} ${k}: ${r.name}, ${c.h}: “${o}” for the gate, the bank says “${r.ans[ci]}”`); });
      if (kind === 'x7bbal') for (const x of P.items) { const o = HEAVIER(x.name); if (o !== (x.heavier ? 'heavier' : 'lighter')) f.push(`${id} ${k}: the ${x.name} is “${o}” than the block for the gate`); }
      if (kind === 'x7brule') for (const s of P.sorts) { const o = ruleOf(s.a.map((p) => bare(picLabel(p))), s.b.map((p) => bare(picLabel(p)))); if (o !== s.rule) f.push(`${id} ${k}: the sort ${s.a.map(picLabel).join(', ')} | ${s.b.map(picLabel).join(', ')} is by “${o}” for the gate, the bank says “${s.rule}”`); }
      if (kind === 'x7bmap') for (const S of P.sites) { const o = SITES[S.name]; if (!o) f.push(`${id} ${k}: the site ${S.name} is not the gate's`); else { if (Math.abs(o.lon - S.lon) > 0.3 || Math.abs(o.lat - S.lat) > 0.3) f.push(`${id} ${k}: ${S.name} is not where the gate has it`); if (!o.fossil.test(S.fossil)) f.push(`${id} ${k}: ${S.name} with “${S.fossil}”, not its fossil`); } }
      if (kind === 'order' || kind === 'x7border') for (const L of P.lists) {
        const which = /fish/i.test(L.head) ? 'fish' : /chicken/i.test(L.head) ? 'chicken' : /horse/i.test(L.head) ? 'horse' : /smallest to biggest/.test(L.head) ? 'water' : null;
        if (which === 'water') { const at = L.steps.map((s) => BIGGER.indexOf(bare(s))); if (at.some((v, i) => v < 0 || (i && v <= at[i - 1]))) f.push(`${id} ${k}: the bodies of water are not smallest to biggest for the gate`); }
        else if (which) { const res = STAGES[which]; if (L.steps.length !== res.length || L.steps.some((s, i) => !res[i].test(s))) f.push(`${id} ${k}: the ${which} stages are not in the gate's order`); }
        else if (id === 'K-900') { const SIX = [/name the problem/i, /find out/i, /list ideas/i, /good and what is bad/i, /choose an idea/i, /check/i]; if (L.steps.length !== 6 || L.steps.some((s, i) => !SIX[i].test(s))) f.push(`${id} ${k}: the six steps are not in the gate's order`); }
      }
    }
  }
  return f;
}

/* ================================================================ 3. one page */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const isBw = (p) => / bw$/.test(p.split('/')[0]) || / bw /.test(p.split('/')[0]);
const ART = require(path.join(WG, 'types', '_shared', 'curr-en-tx7b-art.js'));

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx7b-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const allPics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().concat($('.t2-pick[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt').split('=')[0]).get()).map((p) => p.replace(/^(many:|one:)/, ''));
  for (const p of new Set(allPics)) {
    if (/^tx7b:/.test(p)) { if (!ART.NAMES.includes(p.slice(5))) f.push(`${P}: the drawing ${p} is not drawn`); }
    else if (p.includes('/') && !picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  }
  const lib = allPics.filter((p) => p.includes('/') && !/^tx7b:/.test(p));
  if (new Set(lib.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  const pageText = $.root().text();
  if (/undefined|NaN|\[object/.test(pageText)) f.push(`${P}: a missing value printed on the page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const Xt = norm(Xp.root().text());
  let keyed = 0;
  const keysOfPart = {};
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      const r = rights.reduce((a, b) => a + b, 0);
      if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const part = $(it).closest('[data-tx-part]');
    const [kind, pool] = String(part.attr('data-tx-part') || '').split(':');
    const row = $(it).closest('.l2-card');
    const text = norm(row.find('[data-tx-line]').first().text());
    const rowPic = row.find('[data-c3-pic]').filter((j, im) => !$(im).closest('[data-c3-item]').length && !$(im).closest('[data-tx7b-light]').length).first().attr('data-c3-pic') || null;
    const Pp = B[pool];
    let bank, own = null;
    const faces = opts.length === 2 && opts[0] === 'good';
    if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic && x.pic.split('=')[0] === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text || rowPic}" is not in the bank`);
      else {
        bank = faces ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c];
        const o = ownAnswer(id, pool, c);
        if (o !== undefined) own = faces && o ? (o === Pp.cols[0] ? 'good' : o === Pp.cols[1] ? 'not' : o) : o;
      }
    } else if (kind === 'choose' && Pp) {
      const x = Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        const o = ownAnswer(id, pool, { ...x, wrong: opts.filter((y) => y !== x.right) }); if (o !== undefined) own = o;
        (keysOfPart[pool] = keysOfPart[pool] || []).push(key);
      }
    } else if (kind === 'tq' && Pp) {
      const x = Pp.texts.flatMap((t) => t.qs || []).find((y) => norm(y.s) === text && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o)));
      if (!x) f.push(`${P} ${iid}: the question "${text}" is not in the bank`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        const T0 = Pp.texts.find((t) => (t.qs || []).includes(x));
        if (x.ev && !norm(T0.lines ? T0.lines.join(' ') : T0.text || '').includes(norm(x.ev)) && !norm(JSON.stringify(T0)).includes(norm(x.ev))) f.push(`${P} ${iid}: the evidence “${x.ev}” is not in the text`);
        const o = ownAnswer(id, pool, x); if (o !== undefined) own = o;
      }
    } else if (kind === 'pick' && Pp) {
      // a question the teacher reads (say): its words are on the teacher's page, by row
      let q = text;
      if (!q && row.is('[data-tx-say]')) { const n = part.find('[data-tx-say]').index(row) + 1; const m = new RegExp(`Row ${n}: “([^”]+)”`).exec(Xt); q = m ? norm(m[1]) : ''; }
      const cand = Pp.items.filter((y) => norm(y.q) === q && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o)));
      if (!cand.length) f.push(`${P} ${iid}: the picture question "${text}" is not in the bank`);
      else { bank = cand[0].right; const o = ownAnswer(id, pool, { ...cand[0], wrong: opts.filter((y) => y !== cand[0].right) }); if (o !== undefined) own = o; }
    } else if (kind === 'match' && Pp) {
      const x = Pp.items.find((y) => norm(y.a) === text);
      if (!x) f.push(`${P} ${iid}: the match "${text}" is not in the bank`);
      else {
        bank = x.b;
        const fits = matchFits(id, pool, x.a);
        if (fits !== undefined) {
          if (!fits || !fits.includes(key)) f.push(`${P} ${iid}: the key "${key}" does not fit “${text}” for the gate`);
          for (const w of opts) if (w !== key && fits && fits.includes(w)) f.push(`${P} ${iid}: the option “${w}” also fits “${text}”`);
        }
      }
    } else if (kind === 'order' && Pp) {
      const onPage = part.find('[data-tx-line]').map((j, e) => norm($(e).text())).get();
      const L = Pp.lists.find((l) => l.steps.length === onPage.length && l.steps.every((s) => onPage.includes(norm(s))));
      if (!L) f.push(`${P} ${iid}: the step "${text}" is not in the bank`);
      else bank = String(L.steps.findIndex((s) => norm(s) === text) + 1);
    } else if (kind === 'x7bgt' && Pp) {
      const cards = (typeof Pp.cards === 'string' ? B[Pp.cards] : Pp).cards;
      const c = cards.find((x) => norm(x.t) === text);
      if (!c) f.push(`${P} ${iid}: the thing "${text}" is not in the bank`);
      else { bank = c.c === 0 ? 'yes' : 'no'; own = MAGNET(c.t); }
      if (opts.join() !== 'yes,no') f.push(`${P} ${iid}: the test answers are not yes, no`);
    } else if (kind === 'x7bpoles') {
      // the facing ends, read from the two magnets drawn
      const m = row.find('[data-x7b-magnet]').map((j, e) => $(e).attr('data-x7b-magnet')).get();
      if (m.length !== 2) f.push(`${P} ${iid}: ${m.length} magnets in a row`);
      else { const a = m[0][1], b = m[1][0]; own = a === b ? 'push apart' : 'pull together'; if (!/^[NS]{2}$/.test(m[0]) || m[0][0] === m[0][1] || m[1][0] === m[1][1]) f.push(`${P} ${iid}: a magnet without one N and one S end`); }
      const fill = row.find('svg rect[fill]').map((j, e) => $(e).attr('fill')).get().filter((c) => c !== 'none');
      const want = m.join('').split('').map((p) => ({ N: '#D9473B', S: '#2F6FB8' })[p]);
      if (fill.join() !== want.join()) f.push(`${P} ${iid}: an end painted in the other pole's color`);
      if (opts.join() !== 'push apart,pull together') f.push(`${P} ${iid}: the answers are not push apart, pull together in their order`);
    } else if (kind === 'x7bpicrow' && Pp) {
      const cell = $(it).closest('[data-x7b-cellpic]').length ? $(it).closest('[data-x7b-cellpic]') : row;
      const scene = cell.find('[data-tx7b-light]').attr('data-tx7b-light');
      const bear = cell.find('[data-tx7b-bear]').attr('data-tx7b-bear');
      if (!scene || bear !== scene) f.push(`${P} ${iid}: the bear is not drawn in its own room`);
      own = SCENE_LOOK[scene] || null;
      const x = Pp.items.find((y) => ppathN(y.pic) === 'tx7b:' + scene);
      if (!x) f.push(`${P} ${iid}: the room ${scene} is not in the bank`); else bank = x.right;
      if (opts.join() !== Pp.opts.join()) f.push(`${P} ${iid}: the answers are not in their fixed order`);
    } else if (kind === 'x7bopt' && Pp) {
      const S = Pp.stories.find((s) => s.title === part.attr('data-x7b-story'));
      const x = S && S.rows.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the card "${text}" is not in the bank`);
      else { bank = S.opts[x.right]; if (opts.join() !== S.opts.join()) f.push(`${P} ${iid}: the ideas are not in the story's order`); }
    } else if (kind === 'x7bgrid' && Pp) {
      const rname = row.attr('data-x7b-row') || $(it).closest('[data-x7b-row]').attr('data-x7b-row');
      const ci = Number($(it).closest('[data-x7b-cell]').attr('data-x7b-cell'));
      const r = Pp.rows.find((y) => y.name === rname);
      if (!r) f.push(`${P} ${iid}: the row "${rname}" is not in the bank`);
      else { bank = r.ans[ci]; const o = gridAnswer(id, r.name, Pp.cols[ci].h); if (o !== undefined) own = o; if (opts.join() !== Pp.cols[ci].opts.join()) f.push(`${P} ${iid}: the answers of a column out of order`); }
    } else if (kind === 'x7bbal' && Pp) {
      const r = $(it).closest('[data-x7b-thing]');
      const name = r.attr('data-x7b-thing');
      const x = Pp.items.find((y) => y.name === name);
      if (!x) f.push(`${P} ${iid}: the thing "${name}" is not in the bank`); else bank = x.heavier ? 'heavier' : 'lighter';
      own = HEAVIER(name);
      const drawn = r.find('[data-x7b-bal]').attr('data-x7b-bal');
      if ((drawn === 'left' ? 'heavier' : 'lighter') !== key) f.push(`${P} ${iid}: the balance drawn hangs ${drawn === 'left' ? 'the thing' : 'the block'} lower, the key says ${key}`);
      if (!/heavier or lighter than the block\?$/.test(text)) f.push(`${P} ${iid}: the question does not name the block (“${text}”)`);
    } else if (kind === 'x7brule' && Pp) {
      const grp = (k) => $(it).closest('.l2-card').find(`[data-x7b-group="${k}"] [data-c3-pic]`).map((j, e) => bare(picLabelFromPic($(e).attr('data-c3-pic'), B))).get();
      own = ruleOf(grp('a'), grp('b'));
      const s = Pp.sorts.find((y) => y.rule === $(it).closest('[data-x7b-rule]').attr('data-x7b-rule') && y.a.map((p) => bare(picLabel(p))).join() === grp('a').join());
      if (!s) f.push(`${P} ${iid}: the sort is not in the bank`); else bank = s.rule;
      if (opts.join() !== Pp.opts.join()) f.push(`${P} ${iid}: the rules are not in their fixed order`);
    } else if (kind === 'x7bbudget') {
      // the one pair the money buys, worked out from the prices printed
      const r = $(it).closest('[data-x7b-budget]');
      const tags = r.find('[data-x7b-tag]').map((j, e) => [[norm($(e).text()).replace(/: \$\d+$/, ''), Number($(e).attr('data-x7b-tag'))]]).get();
      const printed = tags.map(([n, p]) => `${n}: $${p}`);
      if (r.find('[data-x7b-tag]').map((j, e) => norm($(e).text())).get().join('|') !== printed.join('|')) f.push(`${P} ${iid}: a price printed is not the price of its tag`);
      const budget = Number((/The family has \$(\d+)\./.exec(text) || [])[1]);
      const pairs = [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => tags[a][1] + tags[b][1] <= budget);
      own = pairs.length === 1 ? `${tags[pairs[0][0]][0]} and ${tags[pairs[0][1]][0]}` : `(${pairs.length} pairs fit $${budget})`;
      if (tags.length !== 3 || !budget) f.push(`${P} ${iid}: not three prices and a budget`);
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    if (own !== null && own !== undefined && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (own === null && ['x7bgt', 'x7bpoles', 'x7bpicrow', 'x7bbal', 'x7brule', 'x7bbudget'].includes(kind)) f.push(`${P} ${iid}: the gate cannot tell the answer`);
    const fixedKinds = ['sort', 'x7bgt', 'x7bpoles', 'x7bpicrow', 'x7bopt', 'x7bgrid', 'x7bbal', 'x7brule'];
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: fixedKinds.includes(kind) || ((kind === 'choose' || kind === 'tq') && !!Pp && new Set((Pp.items || Pp.texts.flatMap((t) => t.qs || [])).flatMap((y) => [y.right, ...y.wrong])).size <= 4) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text())).get().filter(Boolean);
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  for (const [pool, ks] of Object.entries(keysOfPart)) {
    const all = B[pool].items;
    const d = new Set(all.map((x) => x.right)).size;
    const cnt = {}; ks.forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; });
    const hi = Math.ceil(ks.length / Math.min(d, ks.length));
    for (const [k, c] of Object.entries(cnt)) if (c > hi) f.push(`${P}: “${k}” is the answer ${c} times in one part`);
  }
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^(learn)/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a ${$(p).attr('data-tx-part').split(':')[0]} part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && /\bCheck\b/.test(heads) && !/\bthe answer with\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
  });
  // the map: four numbered sites, each with its key line, the numbers 1-4
  $('[data-x7b-map]').each((i, m) => {
    const n = $(m).find('[data-x7b-site]').map((j, e) => $(e).attr('data-x7b-site')).get();
    const k = $('[data-x7b-key]').map((j, e) => $(e).attr('data-x7b-key')).get();
    if (n.join() !== '1,2,3,4' || k.join() !== '1,2,3,4') f.push(`${P}: the map's sites and key are not 1 to 4`);
    $('[data-x7b-key]').each((j, e) => { const t = norm($(e).text()); const nm = Object.keys(SITES).find((s) => t.includes(s)); if (!nm || !SITES[nm].fossil.test(t)) f.push(`${P}: the key line “${t}” is not a site with its fossil`); });
  });
  if (!keyed && !PERFORMANCE.has(id) && !PERFORMANCE_LV.has(`${id}:${lv}`)) f.push(`${P}: no keyed item`);
  if (/\.\.(?!\.)/.test(Xt)) f.push(`${P}: a double period on the teacher page`);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!Xt.includes(norm(B.lines).slice(0, 20))) f.push(`${P}: the teacher page names no TEKS line`);
  }
  if ($('[data-tx-part][data-t2-record]').length && !/Accept: /.test(Xt)) f.push(`${P}: the child’s own part has no “Accept:” for the teacher`);
  if (B.sensitive && !Xp('[data-c3-teacherlabel]').filter((i, e) => /note for the teacher/i.test(Xp(e).text())).length) f.push(`${P}: a sensitive page without its note for the teacher`);
  if (DRUG_NAMES.test(pageText + ' ' + Xt)) f.push(`${P}: a drug named on the page`);
  if (id === 'K-901' && FRIGHT.test(pageText)) f.push(`${P}: a frightening word on the vaccine page`);
  // HE.K.2.C: every copy of level 1 sorts the vaccine card (review TX7b 2026-12-16)
  if (id === 'K-901' && lv === 1 && !/Getting my vaccines/.test(pageText)) f.push(`${P}: level 1 without the vaccine card`);
  if (BRITISH_TICK.test(pageText + ' ' + Xt)) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm(pageText))) f.push(`${P}: a space before a punctuation mark`);
  if (/"/.test(pageText) || /"/.test(Xt)) f.push(`${P}: straight quotes on the page`);
  if (/\*\*/.test(pageText) || /\*\*/.test(Xt)) f.push(`${P}: markdown stars printed on the page`);
  if (/\bparents?\b/i.test(pageText + Xt) && !/parents? or caregivers?/i.test(pageText + Xt)) f.push(`${P}: “parent” without “or caregiver”`);
  return f;
}
const ppathN = (p) => String(p).split('=')[0];
/** a picture's word as the bank writes it (a drawing's word after its '=', a library picture's noun) */
function picLabelFromPic(p, B) {
  const s = JSON.stringify(B);
  if (/^tx7b:/.test(p)) { const m = new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^"]+)"').exec(s); return m ? m[1] : picNoun(p); }
  return picNoun(p);
}
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3 && !/[\/:]/.test(o)));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && x.opts.length <= 4);
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} fixed rows`);
  }
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    if (first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open', 'kinds'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    if (!M.some((m) => z[m] / z.n > 1.1 * (a[m] / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
    if (a.plan === z.plan) f.push(`${id}: levels ${lv} and ${lv + 1} have the same parts`);
  }
  return f;
}
function verbFaults(id, sig, insOf) {
  const f = [];
  for (const lv of [1, 2, 3]) {
    const ins = insOf(lv), g = sig[lv];
    if (g.boxPages === g.n && !/\bcheck\b/i.test(ins)) f.push(`${id} L${lv}: every copy has check boxes, the instruction does not say check (${ins})`);
    if (g.circlePages === 0 && /\bcircle\b/i.test(ins)) f.push(`${id} L${lv}: the instruction says circle, no copy has anything to circle (${ins})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const TAX = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8'));
  const EXKEYS = new Set(Object.keys((TAX.axes && TAX.axes['exercise-type']) || {}));
  const slugs = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const m = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(d, fn), 'utf8'));
      if (m) { if (!slugs.has(m[1])) slugs.set(m[1], []); slugs.get(m[1]).push(fn); }
    }
  }
  const types = {};
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx7b.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx7b\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx7b.js');
  ok(Object.keys(CHECKS).every((k) => ALL_IDS.includes(k)), 'en-check-items-tx7b.js holds cards of another batch');
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = { K: 'k', G1: 'g1', G2: 'g2', G3: 'g3' }[id.split('-')[0]];
    const fn = fs.readdirSync(path.join(WG, 'types', dir)).find((x) => x.startsWith(id + '-'));
    ok(fn, `${id}: no file in types/${dir}`);
    if (fn) ok(new RegExp(`require\\('\\.\\./_shared/en-checks\\.js'\\)\\.hooks\\(module\\.exports, ["']${id}["']\\)\\);\\s*$`).test(fs.readFileSync(path.join(WG, 'types', dir, fn), 'utf8')), `${id}: the file does not end with its check hook line`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(t.tx7b === true, `${id}: not a TX7b type`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugs.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugs.get(t.slug) || []).join(', ')}`);
    ok(EXKEYS.has(t.exerciseType), `${id}: the exercise type ${t.exerciseType} is not a key of the taxonomy`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    ok(STR[id] && t.i18n && t.i18n.en && STR[id].title === t.i18n.en.title, `${id}: strings.en.json and the type disagree on the title`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x) || /"/.test(x) || /\w [.,;:!?]/.test(x)), `${id}: an instruction says "tick", has a straight quote or a space before a mark`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) {
      const x = { q: x0[0], right: x0[1], wrong: x0.slice(2) };
      ok(x.q && x.right && x.wrong.length >= 2 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length, `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`);
      ok(!/"/.test(x.q + x.right + x.wrong.join('')) && !BRITISH_TICK.test(x.q), `${id}: a check item with a straight quote or “tick” (${String(x.q).slice(0, 40)})`);
      ok(!DRUG_NAMES.test(x.q + x.right + x.wrong.join(' ')), `${id}: a check item names a drug`);
      ok(!(id === 'K-901' && FRIGHT.test(x.q + x.right + x.wrong.join(' '))), `${id}: a check card with a frightening word`);
      ok(!/keep (it|this|the) ?(a )?secret|keep the secret/i.test(x.right), `${id}: a check card whose answer keeps a secret`);
      if (id === 'K-897' && /^Which one will a magnet (NOT )?(pull|pick up)\?$/.test(x.q)) { const want = /NOT/.test(x.q) ? 'no' : 'yes'; ok(MAGNET(x.right) === want && x.wrong.every((w) => MAGNET(w) && MAGNET(w) !== want), `${id}: the check card “${x.q}” (${x.right}) is not keyed as the gate's magnet table says`); }
      if (id === 'K-897' && /^Does a magnet pull (.+)\?$/.test(x.q)) ok(MAGNET(/^Does a magnet pull (.+)\?$/.exec(x.q)[1]) === x.right, `${id}: the check card “${x.q}” is ${MAGNET(/^Does a magnet pull (.+)\?$/.exec(x.q)[1])} for the gate`);
      if (id === 'G1-902' && BIRD_FLOWER(x.q) && /^the /.test(x.right)) ok(BIRD_FLOWER(x.q) === x.right, `${id}: the check card “${x.q}” is ${BIRD_FLOWER(x.q)} for the gate`);
    }
    const qs = its.map((x0) => x0[0]);
    ok(new Set(qs).size === qs.length, `${id}: a check item twice`);
    ok(typeof t.checkPage === 'function', `${id}: no check hook`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(F.typeBank);
  ok(!ob.length, `the bank against the gate's own tables: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? IDS.filter((x) => ['K-897', 'G1-898', 'G1-901', 'G3-963'].includes(x)) : Object.keys(types)) {
    const t = types[id]; if (!t) continue;
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, boxPages: 0, circlePages: 0, n: 0, plan: JSON.stringify(F.typeBank(id).plan[lv]) };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow], .c3-draw, [data-c3-draw]').length; g.open += $('[data-t2-record]').length;
          g.boxPages += $('.c3-opt').length ? 1 : 0; g.circlePages += $('.c3-chip, .t2-pick').length ? 1 : 0;
          g.kinds += new Set($('[data-tx-part]').map((i, e) => $(e).attr('data-tx-part').split(':')[0]).get().filter((k) => k !== 'learn')).size; }
        for (const x of pageFaults(id, lv, b, items, F.typeBank)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: b.html === prev.html || (kv === prev.kv && prev.text === norm(b.html.replace(/<[^>]+>/g, ' '))), keyed: !!kv });
        prev = { kv, html: b.html, text: norm(b.html.replace(/<[^>]+>/g, ' ')) };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const insOf = (lv) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en').instruction; } catch (e) { return ''; } };
    const vf = verbFaults(id, sig, insOf);
    ok(!vf.length, vf.join(' | '));
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const copy = (id) => JSON.parse(JSON.stringify(F.typeBank(id)));
    const with1 = (id, fn) => { const b = copy(id); fn(b); return (x) => (x === id ? b : F.typeBank(x)); };
    const swapBank = (x) => { const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; };
    clean('C0 the bank', bankFaults(F.typeBank));
    judge('B1 a crayon sorted as pulled by a magnet', bankFaults(with1('K-897', (b) => { b.sort.cards.find((x) => x.t === 'a crayon').c = 0; })), /“no” for the gate/);
    judge('B2 a candle sorted under no light', bankFaults(with1('K-898', (b) => { b.sort.cards.find((x) => x.t === 'a candle').c = 1; })), /is “gives light” for the gate/);
    judge('B3 the dim room keyed to “I cannot see it”', bankFaults(with1('K-898', (b) => { b.x7bpicrow.items.find((x) => /dim/.test(x.pic)).right = 'I cannot see it'; })), /is “gray and dim” for the gate/);
    judge('B4 a pond sorted under land', bankFaults(with1('K-899', (b) => { b.sort.cards.find((x) => x.t === 'a pond').c = 0; })), /is “water” for the gate/);
    judge('B5 sharing a cup keyed to stops germs', bankFaults(with1('K-901', (b) => { b.sort.cards.find((x) => /Sharing a cup/.test(x.t)).c = 0; })), /is “spreads germs” for the gate/);
    judge('B6 “a vaccine is a kind of candy” keyed true', bankFaults(with1('K-901', (b) => swapBank(b.choose.items.find((x) => /candy/.test(x.s))))), /is “not true” for the gate/);
    judge('B7 a vaccine card with a frightening word', bankFaults(with1('K-901', (b) => { b.learn.lines[0] += ' It is a shot with a needle.'; })), /frightening word/);
    judge('B8 a knife sorted as safe', bankFaults(with1('K-902', (b) => { b.sort.cards.find((x) => x.t === 'a knife').c = 1; })), /is “can hurt” for the gate/);
    judge('B9 a hammer keyed to cut (two options fit a knife)', bankFaults(with1('K-902', (b) => { b.choose.items.find((x) => /knife/.test(x.pic)).wrong[0] = 'poke'; })), /2 options fit/);
    judge('B10 a feather heavier than the block', bankFaults(with1('G1-898', (b) => { b.x7bbal.items.find((x) => x.name === 'feather').heavier = true; })), /is “lighter” than the block/);
    judge('B11 a sort by size called a sort by shape', bankFaults(with1('G1-898', (b) => { b.x7brule.sorts.find((s) => s.rule === 'size').rule = 'shape'; })), /is by “size” for the gate/);
    judge('B12 a sort that fits two rules', bankFaults(with1('G1-898', (b) => { const s = b.x7brule.sorts.find((y) => y.rule === 'size'); s.a = ['x/feather', 'x/pillow', 'x/teddy_bear']; s.b = ['x/marble', 'x/button', 'x/ball']; })), /rules fit|for the gate/);
    judge('B13 the ocean as fresh water', bankFaults(with1('G1-899', (b) => { b.x7bgrid.rows.find((r) => /ocean/.test(r.name)).ans[2] = 'fresh'; })), /“salt” for the gate/);
    judge('B14 a lake before a pond, smallest to biggest', bankFaults(with1('G1-899', (b) => { const s = b.x7border.lists[0].steps; [s[1], s[2]] = [s[2], s[1]]; })), /not smallest to biggest/);
    judge('B15 a horse that hatches from an egg', bankFaults(with1('G1-900', (b) => { b.x7bgrid.rows.find((r) => /horse/.test(r.name)).ans[0] = 'an egg'; })), /“born alive” for the gate/);
    judge('B16 the fish stages out of order', bankFaults(with1('G1-900', (b) => { const s = b.order.lists[0].steps; [s[0], s[1]] = [s[1], s[0]]; })), /fish stages are not/);
    judge('B17 a haircut sorted as a good', bankFaults(with1('G1-901', (b) => { b.sort.cards.find((x) => x.t === 'a haircut').c = 0; })), /is “a service” for the gate/);
    judge('B18 the rose as a Texas symbol', bankFaults(with1('G1-902', (b) => { b.sort.cards.find((x) => x.t === 'the rose').c = 0; })), /is “United States” for the gate/);
    judge('B19 the Liberty Bell matched to the Lone Star', bankFaults(with1('G1-902', (b) => { b.match.items.find((x) => /Liberty Bell/.test(x.a)).b = 'Texas, the Lone Star State'; })), /for the gate, the bank says/);
    judge('B20 a second answer that fits and is not in “also”', bankFaults(with1('G1-902', (b) => { b.match.items.find((x) => /Statue/.test(x.a)).also = []; })), /also fits/);
    judge('B21 a soda can sorted as plastic', bankFaults(with1('G2-885', (b) => { b.sort2.cards.find((x) => x.t === 'a soda can').c = 1; })), /is “metal” for the gate/);
    judge('B22 planting trees keyed to conserve', bankFaults(with1('G2-885', (b) => { b.sort3.cards.find((x) => /Plant young trees/.test(x.t)).c = 0; })), /is “replenish” for the gate/);
    judge('B23 a dam matched to drilling for oil', bankFaults(with1('G2-886', (b) => { b.match.items.find((x) => /concrete wall/.test(x.a)).b = 'drilling for oil'; })), /for the gate, the bank says/);
    judge('B24 a drowned egg keyed to thrived', bankFaults(with1('G3-963', (b) => { const x = b.text2.texts[0].qs.find((y) => /eggs/.test(y.s)); const r = x.right; x.right = x.wrong.find((w) => w === 'thrived'); x.wrong[x.wrong.indexOf('thrived')] = r; })), /is “perished” for the gate/);
    judge('B25 an ammonite site called a forest', bankFaults(with1('G3-964', (b) => swapBank(b.choose.items[0]))), /is “a shallow sea” for the gate/);
    judge('B26 a site moved out of its place', bankFaults(with1('G3-964', (b) => { b.x7bmap.sites[0].lat = 29.0; })), /is not where the gate has it/);
    judge('B27 a levee called adapting', bankFaults(with1('G3-965', (b) => { b.sort.cards.find((x) => /levees/.test(x.t)).c = 0; })), /is “modify” for the gate/);
    judge('B28 a church town keyed to security', bankFaults(with1('G3-966', (b) => { b.match.items.find((x) => /Wendish/.test(x.a)).b = 'security and laws'; })), /for the gate, the bank says/);
    judge('B29 kolaches sorted as goods', bankFaults(with1('G3-967', (b) => { b.sort.cards.find((x) => /kolaches/.test(x.t)).c = 1; })), /is “ideas” for the gate/);
    judge('B30 salty chips matched to bones', bankFaults(with1('G3-968', (b) => { b.match.items.find((x) => /salty/.test(x.a)).b = 'bones'; })), /for the gate, the bank says/);
    judge('B31 hitting back sorted as helpful', bankFaults(with1('G3-969', (b) => { b.sort.cards.find((x) => /Hit the bully/.test(x.t)).c = 0; })), /is “not helpful” for the gate/);
    judge('B32 a right answer that keeps a secret', bankFaults(with1('G3-969', (b) => { const x = b.choose.items[0]; x.right = 'keep the secret'; })), /keeps a secret/);
    judge('B33 a TEKS line of another grade', bankFaults(with1('G2-885', (b) => { b.lines = 'SCI.3.11.B describe …'; })), /G2-885: no TEKS line of its grade/);
    judge('B34 “parents” alone', bankFaults(with1('G1-901', (b) => { b.teach += ' Send it home to parents.'; })), /“parent” without “or caregiver”/);
    judge('B35 a sensitive page not marked', bankFaults(with1('G3-969', (b) => { delete b.sensitive; })), /a sensitive page not marked sensitive/);
    judge('B36 British spelling', bankFaults(with1('G1-898', (b) => { b.teach += ' Sort by colour.'; })), /British spelling/);
    judge('B37 the six steps out of order', bankFaults(with1('K-900', (b) => { const s = b.order.lists[0].steps; [s[2], s[3]] = [s[3], s[2]]; })), /six steps are not/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx7b.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B38 two levels with the same plan', F.bankFaults(rawWith('G2-886', (b) => { b.plan[2] = b.plan[1]; })), /two levels with the same plan|same plan/);
    judge('B39 a picture that is not in the library', F.bankFaults(rawWith('K-902', (b) => { b.choose.items[0].pic = 'kitchen tools/unicornknife'; })), /no library picture/);
    judge('B40 a drawing that is not drawn', F.bankFaults(rawWith('G3-964', (b) => { b.match.items[0].pic = 'tx7b:trilobite=a trilobite'; })), /no drawing tx7b:trilobite/);
    judge('B41 a budget row two pairs can fill', F.bankFaults(rawWith('G1-901', (b) => { b.x7bbudget.items.forEach((x) => { x.lo = 1; x.hi = 2; }); })), /a row without a budget/);
    judge('B42 a pinned card that is not a card', F.bankFaults(rawWith('K-901', (b) => { b.sort.pin = 'Getting a vaccine from a friend'; })), /pinned card .* is not a card/);
    judge('B43 the vaccine card keyed to spreads germs', bankFaults(with1('K-901', (b) => { b.sort.cards.find((x) => /vaccines/.test(x.t)).c = 1; })), /is “stops germs” for the gate/);
    judge('B44 the bodies of water drawn at 40 px', F.bankFaults(rawWith('G1-899', (b) => { b.x7border.pic = 40; })), /picture size out of/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const c1 = page('K-897', 3); clean('C1 K-897 L3 (two magnets)', PF('K-897', 3, c1));
    judge('P1 a pair of magnets keyed wrong (key and right option moved together)', PF('K-897', 3, spoil(c1, ($) => swapRight($, $('[data-tx-part^="x7bpoles"] [data-c3-item]').first()))), /is not the gate's answer|is not the bank's/);
    judge('P2 a magnet redrawn with its ends turned', PF('K-897', 3, spoil(c1, ($) => { const m = $('[data-x7b-magnet]').first(); const v = m.attr('data-x7b-magnet'); m.attr('data-x7b-magnet', v[1] + v[0]); })), /is not the gate's answer|painted in the other pole/);
    judge('P3 an N end painted blue', PF('K-897', 3, spoil(c1, ($) => { $('[data-x7b-magnet] svg rect[fill="#D9473B"]').first().attr('fill', '#2F6FB8'); })), /painted in the other pole/);
    const c2 = page('K-897', 2); clean('C2 K-897 L2 (guess and test)', PF('K-897', 2, c2));
    judge('P4 a test keyed wrong', PF('K-897', 2, spoil(c2, ($) => swapRight($, $('[data-tx-part^="x7bgt"] [data-c3-item]').first()))), /is not the gate's answer|is not the bank's/);
    judge('P5 the guess with a right answer', PF('K-897', 2, spoil(c2, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    const c3 = page('K-898', 2); clean('C3 K-898 L2 (the bear in three rooms)', PF('K-898', 2, c3));
    judge('P6 the bear of a dark room keyed bright', PF('K-898', 2, spoil(c3, ($) => swapRight($, $('[data-tx-part^="x7bpicrow"] [data-c3-item]').filter((i, e) => $(e).closest('[data-x7b-cellpic]').find('[data-tx7b-light="light-dark"]').length).first()))), /is not the gate's answer|is not the bank's/);
    judge('P7 the bear drawn in another room', PF('K-898', 2, spoil(c3, ($) => { $('[data-tx7b-bear]').first().attr('data-tx7b-bear', 'light-x'); })), /not drawn in its own room/);
    const c4 = page('G1-898', 3); clean('C4 G1-898 L3 (balances and rules)', PF('G1-898', 3, c4));
    judge('P8 a balance drawn the other way', PF('G1-898', 3, spoil(c4, ($) => { const b = $('[data-x7b-bal]').first(); b.attr('data-x7b-bal', b.attr('data-x7b-bal') === 'left' ? 'right' : 'left'); })), /balance drawn hangs/);
    judge('P9 a rule keyed wrong', PF('G1-898', 3, spoil(c4, ($) => swapRight($, $('[data-tx-part^="x7brule"] [data-c3-item]').first()))), /is not the gate's answer|is not the bank's/);
    judge('P10 a picture swapped into the other group', PF('G1-898', 3, spoil(c4, ($) => { const a = $('[data-x7b-group="a"] [data-c3-pic]').first(), b = $('[data-x7b-group="b"] [data-c3-pic]').first(); const x = a.attr('data-c3-pic'); a.attr('data-c3-pic', b.attr('data-c3-pic')); b.attr('data-c3-pic', x); })), /rules fit|not in the bank|gate's answer/);
    const c5 = page('G1-901', 2); clean('C5 G1-901 L2 (budgets)', PF('G1-901', 2, c5));
    judge('P11 a price raised so the right pair no longer fits', PF('G1-901', 2, spoil(c5, ($) => { $('[data-x7b-tag]').each((i, e) => { $(e).attr('data-x7b-tag', '20'); $(e).text($(e).text().replace(/\$\d+$/, '$20')); }); })), /pairs fit/);
    judge('P12 a price printed that is not its tag', PF('G1-901', 2, spoil(c5, ($) => { const e = $('[data-x7b-tag]').first(); e.text(e.text().replace(/\$\d+$/, '$99')); })), /not the price of its tag|pairs fit|gate's answer/);
    const c6 = page('G1-899', 2); clean('C6 G1-899 L2 (the chart)', PF('G1-899', 2, c6));
    judge('P13 a chart cell keyed wrong', PF('G1-899', 2, spoil(c6, ($) => swapRight($, $('[data-x7b-row*="ocean"] [data-x7b-cell="2"] [data-c3-item]').first()))), /is not the gate's answer|is not the bank's/);
    const c7 = page('G3-964', 3); clean('C7 G3-964 L3 (the fossil map)', PF('G3-964', 3, c7));
    judge('P14 a key line with another fossil', PF('G3-964', 3, spoil(c7, ($) => { $('[data-x7b-key="1"]').text('1. Glen Rose: mammoth bones'); })), /is not a site with its fossil/);
    judge('P15 a site number missing', PF('G3-964', 3, spoil(c7, ($) => { $('[data-x7b-site="4"]').remove(); })), /not 1 to 4/);
    const c8 = page('G3-963', 2); clean('C8 G3-963 L2 (a flood story)', PF('G3-963', 2, c8));
    judge('P16 a story question keyed wrong', PF('G3-963', 2, spoil(c8, ($) => swapRight($, $('[data-tx-part^="tq"] [data-c3-item]').first()))), /is not the gate's answer|is not the bank's/);
    judge('P17 British "tick" on the page', PF('G3-963', 2, spoil(c8, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P18 straight quotes', PF('G3-963', 2, spoil(c8, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P19 a space before a period', PF('G3-963', 2, spoil(c8, ($) => { $('.t2-read').first().append(' We read .'); })), /space before a punctuation/);
    judge('P20 two right options', PF('G3-963', 2, spoil(c8, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P21 a key that is not the right option', PF('G3-963', 2, spoil(c8, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P22 an open part without “Accept:”', PF('G3-963', 2, { ...c8, extra: c8.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Accept: /g, 'Take: ') })) }), /has no “Accept:”/);
    judge('P23 a teacher page without its TEKS line', PF('G3-963', 2, { ...c8, extra: c8.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/SCI\.3\.12\.C/g, 'TX') })) }), /names no TEKS line/);
    const c9 = page('G1-902', 2); clean('C9 G1-902 L2 (symbols matched)', PF('G1-902', 2, c9));
    judge('P24 a symbol matched to what it does not stand for', PF('G1-902', 2, spoil(c9, ($) => { const it = $('[data-tx-part^="match"] [data-c3-item]').filter((i, e) => /Uncle Sam/.test($(e).closest('.l2-card').text())).first(); if (it.length) swapRight($, it); else swapRight($, $('[data-tx-part^="match"] [data-c3-item]').first()); })), /does not fit|is not the bank's/);
    const c10 = page('G3-969', 1); clean('C10 G3-969 L1 (bullying, sensitive)', PF('G3-969', 1, c10));
    judge('P25 a sensitive page without its note', PF('G3-969', 1, { ...c10, extra: c10.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/note for the teacher/gi, 'More') })) }), /without its note for the teacher/);
    judge('P26 a picture not in the library', PF('K-902', 1, spoil(page('K-902', 1), ($) => { $('img[data-c3-pic]').first().attr('data-c3-pic', 'tools/unicornsaw'); })), /not in the library/);
    judge('P27 K-901 level 1 without the vaccine card', PF('K-901', 1, spoil(page('K-901', 1), ($) => { $('[data-tx-line]').each((i, e) => { if (/vaccines/.test($(e).text())) $(e).text('Washing my hands at the sink'); }); })), /without the vaccine card/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200) || Object.keys(TELL)[0];
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C11 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['one', 'two', 'three'], right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, (_, i) => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T3 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['yes', 'no'], right: 0, fixed: true })), {}), /"yes" is right in 100 %/);
    judge('T4 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T5 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C12 the levels of a clean type', riseFaults('T', sg));
      judge('T6 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T7 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C13 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T8 every copy has check boxes, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx7b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra);
      await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await page.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`R0 ${id} L${lv} rendered`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('K-897', 3);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx7b-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 two magnets touching', () => { const m = document.querySelectorAll('[data-x7b-faces]')[0].querySelectorAll('[data-x7b-magnet]'); m[1].style.marginLeft = '-60px'; }, /two magnets touch/);
        await set('G1-898', 3);
        await RP('R3 a picture out of its balance', () => { const b = document.querySelector('[data-x7b-bal]'); b.lastElementChild.style.left = '230px'; }, /runs out of its balance|collid|outside/);
        await RP('R4 a balance redrawn hanging the other way', () => { const b = document.querySelector('[data-x7b-bal]'); b.setAttribute('data-x7b-bal', b.getAttribute('data-x7b-bal') === 'left' ? 'right' : 'left'); }, /hangs the wrong way/);
        await set('G1-899', 2);
        await RP('R5 a chart cell wider than its row', () => { const c = document.querySelector('[data-x7b-cell]'); c.style.width = '700px'; c.style.flexShrink = '0'; }, /chart cell runs out|exceeds|outside|collid/);
        await set('G3-964', 3);
        await RP('R6 a site outside the map', () => { const s = document.querySelector('[data-x7b-site] circle'); s.setAttribute('cx', '400'); s.parentNode.querySelector('text').setAttribute('x', '400'); }, /site runs out of the map/);
        await RP('R7 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /below|font|px/);
        await set('G1-901', 2);
        await RP('R8 a price tag out of its row', () => { const t = document.querySelector('[data-x7b-tag]'); t.style.marginLeft = '700px'; }, /price tag runs out|exceeds|outside|collid/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
