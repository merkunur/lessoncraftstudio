'use strict';
/**
 * The controlled word list of the English decodable books (Daily Teaching System, Part 8.1), sets 1 to 9.
 * Set 9 (blends, nk) was added with the 60 books (8.2, 2026-11-20). Set 10 (silent e) followed the same day,
 * once the gate read a split spelling: every silent-e word needs its parse in PARSES ("c:k a_e:ey k:k" spells cake).
 * Sets 11 to 25 (grades 1 to 3) were added on 2026-12-13 (E1): the vowel teams, the r-controlled vowels and two-syllable
 * words, each word with its parse where the default parse would read it wrong (y as in my, ow as in cow, oo as in book,
 * a as in ball). The same day, after a US early-reading review, the scope was re-sequenced (scope.en.js: the endings and
 * two-syllable words are sets 11 to 14, the vowel teams 15 to 18 …) and sets 26 to 34 were added with their first
 * words: soft c and g, -dge, -tch; kn, wr, mb; consonant -le; air, are, ear, eer; ea as in bread; -tion (CONTRACTIONS
 * below; the prefixes and suffixes need no words of their own). A word's set is computed from its parse, never written.
 * LATER: words that need only the letters of sets 1 to 10 but entered the list with E1; they are read in
 * the books from set 11 on, and never become warm-up words of the published sets 1 to 10 (their pages stay as printed).
 *
 * A word stands here only when its spelling is REGULAR for the scope (scripts/readers/scope.en.js): every letter or
 * letter group says the sound the scope teaches for it. "was", "of", "put", "son", "all" are not here: they are
 * irregular and can only enter a book as heart words of their set. English spelling cannot be parsed by rule, so
 * the list is the authority: `node scripts/readers/gate.js --write` writes each word's parse into lexicon.en.json,
 * and that file is what the gate reads and what a reviewer checks.
 *
 * PARSES names the words whose parse differs from the default (the default: the longest taught letter group first,
 * each with its first sound in the scope): the two sounds of th, and s that says z.
 * NAMES are written with a capital in a book and are checked like any word.
 * EARLY: a word taught earlier than its letters allow. "and" has two consonant letters side by side, which the
 * series otherwise keeps for the blend set; classrooms teach it with n and d, and it is fully decodable, so it is a
 * word to sound out (never a "heart word") from set 2 on.
 * RARE: regular words many five-year-olds and English learners do not know; CARE: words that must never be said of a
 * person or as violence. Neither kind stands in a book unless the book names it (`allow`) and a reviewer agreed.
 * What the reviewer of 2026-11-13 noted and the list keeps: a before m or n (am, an, Sam) and a, i, o before ng
 * (sang, sing, song) do not sound exactly like the vowel of "at", "it", "on"; the teacher's line of a book says so.
 */
const WORDS = [
  // set 1: m s a t p
  'am', 'at', 'sat', 'mat', 'pat', 'tap', 'map', 'sap',
  // set 2: i n f d
  'in', 'it', 'if', 'an', 'sit', 'pin', 'tin', 'pit', 'tip', 'nip', 'dip', 'sip', 'did', 'dad', 'sad', 'mad', 'pad', 'man', 'pan', 'fan', 'tan', 'fit', 'fin', 'fat', 'nap', 'dim', 'and',
  // set 3: o c k g h
  'on', 'not', 'hot', 'pot', 'dot', 'cot', 'got', 'hop', 'top', 'mop', 'pop', 'dog', 'hog', 'fog', 'cat', 'cap', 'can', 'kid', 'kit', 'hid', 'him', 'hit', 'hat', 'had', 'ham', 'hip', 'gap', 'gas', 'dig', 'pig', 'fig', 'tag', 'nod', 'mom',
  // set 4: b u r l
  'bug', 'big', 'bag', 'bat', 'bad', 'bib', 'bit', 'bin', 'bun', 'bus', 'but', 'rub', 'rug', 'run', 'rat', 'ran', 'rip', 'rib', 'rod', 'log', 'lot', 'lid', 'lip', 'lap', 'up', 'us', 'sun', 'fun', 'mud', 'mug', 'nut', 'hut', 'cut', 'cup', 'pup', 'hug', 'tub', 'tug',
  'cub', 'gum', 'hum', 'dug', 'bud', 'rag', 'lit',
  // set 5: e, s as in is
  'bed', 'bet', 'beg', 'red', 'leg', 'let', 'led', 'ten', 'pen', 'hen', 'men', 'net', 'pet', 'set', 'get', 'met', 'fed', 'is', 'his', 'has', 'as',
  'den',
  // set 6: j w v y x z qu
  'jet', 'jam', 'jog', 'jug', 'job', 'wet', 'web', 'win', 'wig', 'van', 'vet', 'yes', 'yet', 'yam', 'box', 'fox', 'six', 'mix', 'fix', 'wax', 'zip', 'zap', 'quit', 'quiz',
  'ox', 'wag', 'yum', 'yap',
  // set 7: ck ff ll ss zz
  'quack', 'duck', 'sock', 'rock', 'pack', 'back', 'kick', 'pick', 'lock', 'luck', 'neck', 'sick', 'tick', 'off', 'puff', 'bell', 'hill', 'fell', 'tell', 'sell', 'well', 'will', 'doll', 'miss', 'kiss', 'mess', 'boss', 'buzz', 'fuzz', 'jazz',
  'deck', 'peck', 'sack', 'tuck', 'dock', 'lick', 'hiss', 'pass', 'less', 'fuss', 'yell', 'fill', 'fizz',
  // set 8: sh ch th wh ng
  'ship', 'shop', 'shed', 'shut', 'fish', 'dish', 'wish', 'rush', 'cash', 'chip', 'chop', 'chin', 'chat', 'chick', 'check', 'much', 'such', 'rich', 'thin', 'thick', 'moth', 'bath', 'math', 'path', 'with', 'this', 'that', 'then', 'them', 'when', 'which', 'whip', 'sing', 'song', 'ring', 'king', 'wing', 'long', 'hang', 'bang', 'sang',
  'shell', 'mash', 'dash', 'hush', 'chess', 'chug', 'thud', 'thing', 'rang', 'sung', 'hung',
  // set 9: consonant blends (two consonant letters side by side, each with its own sound) and nk
  'frog', 'jump', 'stop', 'spot', 'clap', 'flag', 'flat', 'plan', 'plum', 'plus', 'drum', 'drip', 'grab', 'grin', 'trip', 'swim', 'swam', 'snap', 'snug', 'sled',
  'nest', 'best', 'rest', 'test', 'vest', 'fast', 'last', 'past', 'mask', 'desk', 'milk', 'help', 'belt', 'melt', 'felt', 'went', 'tent', 'sent', 'kept',
  'pond', 'hand', 'band', 'sand', 'land', 'stand', 'end', 'bend', 'send', 'camp', 'lamp', 'damp', 'stamp', 'bump', 'pump', 'gift', 'lift', 'left', 'raft',
  'crab', 'crib', 'drop', 'flop', 'plop', 'slip', 'slid', 'slug', 'spin', 'skip', 'skin', 'step', 'stem', 'sniff', 'smell', 'spell', 'spill', 'still',
  'stick', 'stuck', 'truck', 'trick', 'track', 'black', 'block', 'clock', 'click', 'snack', 'stack', 'grill', 'dress', 'grass', 'glass', 'class',
  'flash', 'brush', 'fresh', 'chest', 'lunch', 'bunch', 'bench', 'inch',
  'pink', 'sink', 'wink', 'drink', 'blink', 'honk', 'bank', 'tank', 'thank', 'trunk', 'skunk', 'think',
  'wind',
  // set 10: silent e (a_e i_e o_e u_e e_e; every parse is written in PARSES below)
  'cake', 'bake', 'take', 'make', 'lake', 'game', 'came', 'made', 'name', 'gate', 'wave', 'ate',
  'bike', 'ride', 'kite', 'white', 'nine', 'five', 'time', 'side', 'hide', 'slide', 'glide', 'smile',
  'home', 'rope', 'hope', 'bone', 'nose', 'note', 'cute', 'cube', 'these',
  // ── E1 (2026-12-13) ──
  // set 15: ai, ay
  'rain', 'train', 'paint', 'pail', 'tail', 'mail', 'snail', 'rail', 'trail', 'wait', 'sail', 'nail', 'chain', 'brain',
  'day', 'play', 'gray', 'stay', 'way', 'say', 'lay', 'tray', 'clay', 'hay', 'pay', 'spray', 'may',
  // set 16: ee, ea
  'see', 'seed', 'tree', 'three', 'green', 'sweet', 'sleep', 'feed', 'keep', 'need', 'cheek', 'sheep', 'feet', 'teeth', 'week', 'deep', 'beep', 'free', 'peek', 'reed', 'bee', 'street',
  'eat', 'sea', 'seal', 'each', 'peach', 'reach', 'team', 'dream', 'read', 'leaf', 'meat', 'heap', 'clean', 'bean', 'treat', 'teach', 'beach', 'cream', 'leap',
  // set 17: oa, ow, oe
  'boat', 'goat', 'coat', 'toad', 'toast', 'soap', 'oak', 'road', 'float', 'loaf', 'foam',
  'snow', 'show', 'row', 'crow', 'low', 'slow', 'grow', 'blow', 'bow', 'glow', 'throw', 'bowl', 'toe',
  // set 18: igh, ie, y as in my
  'night', 'light', 'right', 'high', 'bright', 'might', 'sight', 'tight', 'flight', 'sigh', 'pie', 'tie',
  'my', 'by', 'fly', 'cry', 'dry', 'try', 'sky', 'shy', 'spy', 'fry', 'why',
  // set 14: two-syllable words (closed syllables, compound words) and y as in happy
  'sunset', 'picnic', 'rabbit', 'kitten', 'napkin', 'basket', 'muffin', 'insect', 'pumpkin', 'chicken', 'tennis', 'magnet', 'cactus',
  'puppy', 'happy', 'sunny', 'funny', 'bunny',
  'cannot', 'cupcake', 'inside', 'bedtime', 'sunshine', 'backpack', 'sandbox',
  // ── 2026-12-13, after the US review: grades 2 and 3 ──
  // set 26: soft c and g, -dge, -tch
  'match', 'catch', 'patch', 'pitch', 'itch', 'kitchen', 'fetch', 'sketch', 'stretch', 'switch', 'scratch',
  'badge', 'edge', 'bridge', 'fudge', 'judge', 'hedge', 'ledge',
  'city', 'cent', 'cell', 'pencil', 'fancy', 'gem', 'germ', 'magic', 'ginger',
  // set 27: kn, wr, mb
  'knot', 'knob', 'knit', 'knock', 'knee', 'kneel', 'knife', 'knight', 'know', 'knew', 'write', 'wrap', 'wrist', 'wrong', 'wreck', 'wren',
  'lamb', 'thumb', 'crumb', 'limb',
  // set 28: consonant -le
  'little', 'apple', 'bubble', 'puddle', 'middle', 'giggle', 'wiggle', 'pebble', 'kettle', 'bottle', 'candle', 'handle', 'simple',
  'tickle', 'pickle', 'puzzle', 'turtle', 'purple', 'circle', 'sparkle', 'twinkle', 'uncle',
  // set 29: air, are, ear, eer
  'hair', 'chair', 'pair', 'fair', 'stair', 'care', 'share', 'scare', 'square', 'bear', 'pear', 'wear',
  'deer', 'cheer', 'steer', 'ear', 'hear', 'near', 'year', 'dear', 'clear', 'gear', 'spear', 'beard',
  // set 30: ea as in bread
  'bread', 'head', 'thread', 'spread', 'ready', 'heavy', 'feather', 'weather', 'breakfast', 'sweater', 'instead',
  // set 34: -tion
  'action', 'fraction', 'addition', 'subtraction', 'attention', 'collection', 'invention', 'section', 'mention', 'friction',
  // ── E2 (2026-12-13): the words of batch 2 (sets 11 to 14, 19 and 20; picture readers D, E and G) ──
  // set 14: two syllables, y as in happy
  'fluffy', 'muddy', 'puffy', 'sandwich', 'upset', 'helmet', 'checkup', 'upside', 'planet',
  // set 19: ar
  'farm', 'barn', 'dark', 'yard', 'star', 'park', 'bark', 'chart', 'hard', 'start', 'car', 'shark', 'harvest',
  // set 20: or, ore
  'storm', 'corn', 'short', 'fort', 'popcorn', 'store', 'horn', 'fork', 'sort', 'born', 'sport', 'north', 'porch', 'shore', 'more', 'snore',
  'sharp', 'dart', 'far', 'until',
  // ── E3 (2026-12-14): the words of batch 3 (sets 21 to 27; picture readers F, G and H) ──
  // set 21: er, ir, ur
  'her', 'bird', 'fir', 'chirp', 'first', 'birthday', 'surprise', 'stir', 'fur', 'turn', 'girl', 'dirt', 'shirt',
  'batter', 'butter', 'winter', 'river', 'teacher', 'summer', 'letter', 'under', 'feeder', 'cracker', 'sister', 'herd',
  // set 22: oo (two sounds), ew, ue
  'moon', 'soon', 'noon', 'room', 'cool', 'too', 'food', 'roof', 'tooth', 'swoop', 'spoon', 'zoo', 'boot', 'moo', 'classroom',
  'root', 'look', 'book', 'nook', 'good', 'wool', 'wood', 'took', 'cook', 'stew', 'blue', 'new',
  // set 23: ou, ow as in cow
  'out', 'sound', 'cloud', 'shout', 'couch', 'counter', 'count', 'mouse', 'house', 'brown', 'down', 'crown', 'cow', 'how', 'now', 'wow',
  // set 24: oi, oy
  'coin', 'soil', 'foil', 'point', 'joy', 'toy', 'boy',
  // set 25: aw, au, a as in all
  'dawn', 'fawn', 'lawn', 'hawk', 'yawn', 'haul', 'ball', 'tall', 'wall', 'fall', 'small',
  // set 26: c and g that say /s/ and /j/, -tch
  'rice', 'ice', 'nice', 'place', 'huge', 'pitcher',
  // ── E4 (2026-12-14): the words of batch 4 (sets 28 to 34; picture readers H and I); words of earlier sets are in LATER ──
  // set 28: consonant -le
  'paddle',
];
/** words of the letters of sets 1 to 10 that entered the list with E1 (2026-12-13): see the header */
const LATER = [
  'plant', 'late', 'flake', 'flap', 'next', 'slope', 'stone', 'scrub', 'mane', 'swing', 'lost', 'bring', 'plink', 'strum', 'trash',
  'spring', 'strong', 'cross', 'crack', 'poke', 'dab', 'hole', 'cave', 'pluck', 'string', 'hunt', 'plane', 'wake', 'ding', 'sale',
  // (the fix round after the US review, 2026-12-13)
  'ask', 'stripe',
  // (E2, 2026-12-13)
  'dime', 'wipe', 'hike', 'line', 'lime', 'shine', 'pal', 'list', 'splash', 'munch', 'shape', 'rake', 'drape', 'shade', 'pale',
  'life', 'whale', 'code', 'bite', 'safe', 'spade', 'ant', 'thump', 'trim', 'gulp', 'club', 'crash', 'lump', 'crunch', 'crop',
  'just', 'till', 'cob',
  // (E2: words of the published sets 1 to 10 and 15 to 18 kept out of their warm-up lists, so those pages stay as printed)
  'sheet', 'feel', 'wheat', 'yeast', 'coach', 'goal', 'moat', 'yellow', 'same', 'mill', 'roast', 'jot', 'add',
  // (E3, 2026-12-14: words of the letters of the published sets 1 to 20, read in batch 3)
  'glad', 'belly', 'fact', 'cart', 'cling', 'arm', 'blast', 'drill', 'blowhole', 'dump', 'die', 'spike', 'contest', 'forgot', 'frost',
  'robin', 'twig', 'egg', 'pillow', 'window', 'creep', 'drift', 'like', 'lie', 'clink', 'drive', 'must', 'pile', 'fine', 'toss',
  'smack', 'plate', 'glint', 'mailbox', 'soft', 'suck', 'own', 'pea', 'penny', 'shake', 'plump', 'hive', 'case', 'quilt', 'tide',
  'sleepy', 'whee', 'visit', 'sway', 'rise', 'sunrise', 'sideways', 'steam', 'salad', 'reel', 'market', 'march', 'jar', 'itself',
  'close', 'card', 'scarf', 'windy', 'sticky', 'beak', 'meet', 'frill', 'arctic', 'or', 'moss', 'heat', 'soak', 'peanut', 'dust', 'tusk', 'branch', 'fence',
  // (E4, 2026-12-14: words of the published sets 1 to 27, read in batch 4; kept out of the warm-up lists of the books already printed)
  'stomp', 'quick', 'wide', 'trot', 'dusk', 'jay', 'tape', 'clip', 'tale', 'page', 'trade', 'dinner', 'number', 'snake', 'fuzzy',
  'dam', 'beaver', 'drag', 'slap', 'dive', 'peel', 'brake', 'sweep', 'mitten', 'seat', 'reef', 'mark', 'thunder', 'nectar', 'pollen',
  'sting', 'ticket', 'speed', 'tunnel', 'travel', 'forget', 'empty', 'teddy', 'garden', 'slime', 'feeler', 'desert', 'camel', 'antler',
  'mile', 'sore', 'slat', 'core', 'slot', 'metal', 'hurt', 'hospital', 'doctor', 'while', 'mend', 'cast', 'twist', 'mammal', 'otter',
  'clam', 'seen', 'cape', 'act', 'model', 'flashlight', 'body', 'sunlight', 'part', 'press', 'rack', 'crust', 'crunchy',
  'pole', 'steel', 'beam', 'foal', 'snowy', 'tractor', 'buddy', 'wagon', 'layer', 'blob', 'jelly', 'tadpole', 'rink', 'skate', 'himself',
  'shelter', 'wheel', 'problem', 'spoke', 'silk', 'pest', 'dentist', 'gritty', 'spit', 'mean', 'form', 'print', 'neat', 'twirl', 'tummy',
  'flip', 'snowflake', 'real', 'cloth', 'stream', 'flow', 'gravel', 'raincoat', 'kelp', 'rocket', 'shelf',
  // (E4: words of sets 22 to 26 — oo, ew, ou, ow as in cow, aw, a as in all, -se, soft c and g, -tch)
  'zoom', 'chew', 'hoot', 'boom', 'hook', 'foot', 'screw', 'dew', 'tool', 'toothbrush', 'flower', 'pouch', 'round', 'town', 'south',
  'proud', 'mouth', 'outside', 'crowd', 'paw', 'draw', 'call', 'law', 'claw', 'join', 'salt', 'else', 'rinse', 'slice', 'latch',
];
const NAMES = ['Sam', 'Pam', 'Pat', 'Dan', 'Nan', 'Tim', 'Sid', 'Tom', 'Kit', 'Ben', 'Bob', 'Meg', 'Jen', 'Jack', 'Jill', 'Beth', 'Chip', 'Chad', 'Mom', 'Dad',
  'Kim', 'Gus', 'Lin', 'Ted', 'Max', 'Liz', 'Viv', 'Nick', 'Tess', 'Bill', 'Josh', 'Brad', 'Gramps',
  'Jake', 'Kate', 'Mike',
  'Ray', 'Mars', 'Ana'];
const PARSES = {
  // E4 (2026-12-14): silent e, y as in happy, s as in is, oo as in book, ow as in cow, a as in all, -se, soft c and g, consonant -le
  wide: 'w:w i_e:ay d:d', tape: 't:t a_e:ey p:p', tale: 't:t a_e:ey l:l', page: 'p:p a_e:ey g:j', trade: 't:t r:r a_e:ey d:d',
  snake: 's:s n:n a_e:ey k:k', dive: 'd:d i_e:ay v:v', brake: 'b:b r:r a_e:ey k:k', slime: 's:s l:l i_e:ay m:m', mile: 'm:m i_e:ay l:l',
  while: 'wh:w i_e:ay l:l', cape: 'c:k a_e:ey p:p', pole: 'p:p o_e:ow l:l', tadpole: 't:t a:ae d:d p:p o_e:ow l:l', skate: 's:s k:k a_e:ey t:t',
  spoke: 's:s p:p o_e:ow k:k', snowflake: 's:s n:n ow:ow f:f l:l a_e:ey k:k', slice: 's:s l:l i_e:ay c:s', outside: 'ou:ou t:t s:s i_e:ay d:d',
  fuzzy: 'f:f u:uh zz:z y:iy', empty: 'e:eh m:m p:p t:t y:iy', teddy: 't:t e:eh d:d d:d y:iy', body: 'b:b o:aa d:d y:iy',
  crunchy: 'c:k r:r u:uh n:n ch:ch y:iy', snowy: 's:s n:n ow:ow y:iy', buddy: 'b:b u:uh d:d d:d y:iy', jelly: 'j:j e:eh ll:l y:iy',
  gritty: 'g:g r:r i:ih t:t t:t y:iy', tummy: 't:t u:uh m:m m:m y:iy', desert: 'd:d e:eh s:z er:er t:t',
  hook: 'h:h oo:uu k:k', foot: 'f:f oo:uu t:t', flower: 'f:f l:l ow:ou er:er', town: 't:t ow:ou n:n', crowd: 'c:k r:r ow:ou d:d',
  call: 'c:k a:aw ll:l', salt: 's:s a:aw l:l t:t', else: 'e:eh l:l se:s', rinse: 'r:r i:ih n:n se:s',
  paddle: 'p:p a:ae d:d d:d le:ul',
  // E3 (2026-12-14): oo as in book, ow as in cow, a as in all, -se, c and g that say /s/ and /j/, silent e, y as in happy, s as in is
  look: 'l:l oo:uu k:k', book: 'b:b oo:uu k:k', nook: 'n:n oo:uu k:k', good: 'g:g oo:uu d:d', wool: 'w:w oo:uu l:l', wood: 'w:w oo:uu d:d', took: 't:t oo:uu k:k',
  brown: 'b:b r:r ow:ou n:n', down: 'd:d ow:ou n:n', crown: 'c:k r:r ow:ou n:n', cow: 'c:k ow:ou', how: 'h:h ow:ou', now: 'n:n ow:ou', wow: 'w:w ow:ou',
  mouse: 'm:m ou:ou se:s', house: 'h:h ou:ou se:s',
  ball: 'b:b a:aw ll:l', tall: 't:t a:aw ll:l', wall: 'w:w a:aw ll:l', fall: 'f:f a:aw ll:l', small: 's:s m:m a:aw ll:l',
  rice: 'r:r i_e:ay c:s', ice: 'i_e:ay c:s', nice: 'n:n i_e:ay c:s', place: 'p:p l:l a_e:ey c:s', huge: 'h:h u_e:yuw g:j',
  surprise: 's:s ur:er p:p r:r i_e:ay s:z', fence: 'f:f e:eh n:n ce:s',
  like: 'l:l i_e:ay k:k', drive: 'd:d r:r i_e:ay v:v', pile: 'p:p i_e:ay l:l', fine: 'f:f i_e:ay n:n', plate: 'p:p l:l a_e:ey t:t',
  shake: 'sh:sh a_e:ey k:k', hive: 'h:h i_e:ay v:v', case: 'c:k a_e:ey s:s', tide: 't:t i_e:ay d:d', rise: 'r:r i_e:ay s:z',
  sunrise: 's:s u:uh n:n r:r i_e:ay s:z', sideways: 's:s i_e:ay d:d w:w ay:ey s:z', close: 'c:k l:l o_e:ow s:s',
  cook: 'c:k oo:uu k:k', belly: 'b:b e:eh ll:l y:iy', blowhole: 'b:b l:l ow:ow h:h o_e:ow l:l', spike: 's:s p:p i_e:ay k:k',
  penny: 'p:p e:eh n:n n:n y:iy', windy: 'w:w i:ih n:n d:d y:iy', sticky: 's:s t:t i:ih ck:k y:iy', sleepy: 's:s l:l ee:iy p:p y:iy', visit: 'v:v i:ih s:z i:ih t:t',
  // E2 (2026-12-13): silent e and y as in happy in the words of batch 2
  dime: 'd:d i_e:ay m:m', wipe: 'w:w i_e:ay p:p', hike: 'h:h i_e:ay k:k', line: 'l:l i_e:ay n:n', lime: 'l:l i_e:ay m:m', shine: 'sh:sh i_e:ay n:n',
  same: 's:s a_e:ey m:m', shape: 'sh:sh a_e:ey p:p', rake: 'r:r a_e:ey k:k', drape: 'd:d r:r a_e:ey p:p', shade: 'sh:sh a_e:ey d:d', pale: 'p:p a_e:ey l:l',
  life: 'l:l i_e:ay f:f', whale: 'wh:w a_e:ey l:l', code: 'c:k o_e:ow d:d', bite: 'b:b i_e:ay t:t', safe: 's:s a_e:ey f:f', spade: 's:s p:p a_e:ey d:d',
  upside: 'u:uh p:p s:s i_e:ay d:d',
  fluffy: 'f:f l:l u:uh ff:f y:iy', muddy: 'm:m u:uh d:d d:d y:iy', puffy: 'p:p u:uh ff:f y:iy',
  // E1 (2026-12-13): silent e in the LATER words; y that says the long i of my
  late: 'l:l a_e:ey t:t', flake: 'f:f l:l a_e:ey k:k', slope: 's:s l:l o_e:ow p:p', stone: 's:s t:t o_e:ow n:n', mane: 'm:m a_e:ey n:n',
  poke: 'p:p o_e:ow k:k', hole: 'h:h o_e:ow l:l', cave: 'c:k a_e:ey v:v', plane: 'p:p l:l a_e:ey n:n', wake: 'w:w a_e:ey k:k', sale: 's:s a_e:ey l:l',
  my: 'm:m y:ay', by: 'b:b y:ay', fly: 'f:f l:l y:ay', cry: 'c:k r:r y:ay', dry: 'd:d r:r y:ay', try: 't:t r:r y:ay', sky: 's:s k:k y:ay',
  shy: 'sh:sh y:ay', spy: 's:s p:p y:ay', fry: 'f:f r:r y:ay', why: 'wh:w y:ay',
  stripe: 's:s t:t r:r i_e:ay p:p',
  cupcake: 'c:k u:uh p:p c:k a_e:ey k:k', inside: 'i:ih n:n s:s i_e:ay d:d', bedtime: 'b:b e:eh d:d t:t i_e:ay m:m', sunshine: 's:s u:uh n:n sh:sh i_e:ay n:n',
  // set 26: c and g that say /s/ and /j/ (the default reads the c of cat and the g of go)
  city: 'c:s i:ih t:t y:iy', cent: 'c:s e:eh n:n t:t', cell: 'c:s e:eh ll:l', pencil: 'p:p e:eh n:n c:s i:ih l:l', fancy: 'f:f a:ae n:n c:s y:iy',
  gem: 'g:j e:eh m:m', germ: 'g:j er:er m:m', magic: 'm:m a:ae g:j i:ih c:k', ginger: 'g:j i:ih n:n g:j er:er',
  // set 27: silent e after kn and wr
  knife: 'kn:n i_e:ay f:f', write: 'wr:r i_e:ay t:t',
  // set 28: consonant -le (a spelling read only at the end of a word: every word has its parse)
  little: 'l:l i:ih t:t t:t le:ul', apple: 'a:ae p:p p:p le:ul', bubble: 'b:b u:uh b:b b:b le:ul', puddle: 'p:p u:uh d:d d:d le:ul',
  middle: 'm:m i:ih d:d d:d le:ul', giggle: 'g:g i:ih g:g g:g le:ul', wiggle: 'w:w i:ih g:g g:g le:ul', pebble: 'p:p e:eh b:b b:b le:ul',
  kettle: 'k:k e:eh t:t t:t le:ul', bottle: 'b:b o:aa t:t t:t le:ul', candle: 'c:k a:ae n:n d:d le:ul', handle: 'h:h a:ae n:n d:d le:ul',
  simple: 's:s i:ih m:m p:p le:ul', tickle: 't:t i:ih ck:k le:ul', pickle: 'p:p i:ih ck:k le:ul', puzzle: 'p:p u:uh zz:z le:ul',
  turtle: 't:t ur:er t:t le:ul', purple: 'p:p ur:er p:p le:ul', circle: 'c:s ir:er c:k le:ul', sparkle: 's:s p:p ar:ar k:k le:ul',
  twinkle: 't:t w:w i:ih nk:ngk le:ul', uncle: 'u:uh n:n c:k le:ul',
  // set 29: ear as in bear (the default reads the ear of hear)
  bear: 'b:b ear:air', pear: 'p:p ear:air', wear: 'w:w ear:air',
  // set 30: ea as in bread (the default reads the ea of eat)
  bread: 'b:b r:r ea:eh d:d', head: 'h:h ea:eh d:d', thread: 'th:th r:r ea:eh d:d', spread: 's:s p:p r:r ea:eh d:d', ready: 'r:r ea:eh d:d y:iy',
  heavy: 'h:h ea:eh v:v y:iy', feather: 'f:f ea:eh th:dh er:er', weather: 'w:w ea:eh th:dh er:er', sweater: 's:s w:w ea:eh t:t er:er',
  breakfast: 'b:b r:r ea:eh k:k f:f a:ae s:s t:t', instead: 'i:ih n:n s:s t:t ea:eh d:d',
  puppy: 'p:p u:uh p:p p:p y:iy', happy: 'h:h a:ae p:p p:p y:iy', sunny: 's:s u:uh n:n n:n y:iy', funny: 'f:f u:uh n:n n:n y:iy', bunny: 'b:b u:uh n:n n:n y:iy',
  is: 'i:ih s:z', his: 'h:h i:ih s:z', has: 'h:h a:ae s:z', as: 'a:ae s:z',
  this: 'th:dh i:ih s:s', that: 'th:dh a:ae t:t', then: 'th:dh e:eh n:n', them: 'th:dh e:eh m:m',
  // set 10: the split spellings (the default parser never reads one)
  cake: 'c:k a_e:ey k:k', bake: 'b:b a_e:ey k:k', take: 't:t a_e:ey k:k', make: 'm:m a_e:ey k:k', lake: 'l:l a_e:ey k:k', game: 'g:g a_e:ey m:m',
  came: 'c:k a_e:ey m:m', made: 'm:m a_e:ey d:d', name: 'n:n a_e:ey m:m', gate: 'g:g a_e:ey t:t', wave: 'w:w a_e:ey v:v', ate: 'a_e:ey t:t',
  bike: 'b:b i_e:ay k:k', ride: 'r:r i_e:ay d:d', kite: 'k:k i_e:ay t:t', white: 'wh:w i_e:ay t:t', nine: 'n:n i_e:ay n:n', five: 'f:f i_e:ay v:v',
  time: 't:t i_e:ay m:m', side: 's:s i_e:ay d:d', hide: 'h:h i_e:ay d:d', slide: 's:s l:l i_e:ay d:d', glide: 'g:g l:l i_e:ay d:d', smile: 's:s m:m i_e:ay l:l',
  home: 'h:h o_e:ow m:m', rope: 'r:r o_e:ow p:p', hope: 'h:h o_e:ow p:p', bone: 'b:b o_e:ow n:n', nose: 'n:n o_e:ow s:z', note: 'n:n o_e:ow t:t',
  cute: 'c:k u_e:yuw t:t', cube: 'c:k u_e:yuw b:b', these: 'th:dh e_e:iy s:z',
  jake: 'j:j a_e:ey k:k', kate: 'k:k a_e:ey t:t', mike: 'm:m i_e:ay k:k',
};
const EARLY = { and: 2 };
const RARE = ['sap', 'nip', 'dim', 'cot', 'rod', 'yam', 'jazz', 'tan'];
const CARE = ['fat', 'hit', 'kick', 'whip', 'bang'];
/** set 31 (2026-12-13): the contractions a book may use, each with the two words it is made of (gate.js F8: readable
 *  from the contraction set on, when both words are). "can't" is can + not; "don't" and "won't" change a vowel and are
 *  heart words of the set. A possessive (Meg's) is no contraction and is not read. */
const CONTRACTIONS = {
  "can't": ['can', 'not'], "isn't": ['is', 'not'], "didn't": ['did', 'not'], "hasn't": ['has', 'not'], "wasn't": ['was', 'not'],
  "aren't": ['are', 'not'], "doesn't": ['does', 'not'],
  "it's": ['it', 'is'], "that's": ['that', 'is'], "what's": ['what', 'is'], "he's": ['he', 'is'], "she's": ['she', 'is'],
  "here's": ['here', 'is'], "there's": ['there', 'is'], "let's": ['let', 'us'],
  "i'm": ['I', 'am'], "i'll": ['I', 'will'], "we'll": ['we', 'will'], "you'll": ['you', 'will'], "he'll": ['he', 'will'],
  "she'll": ['she', 'will'], "they'll": ['they', 'will'], "you're": ['you', 'are'], "we're": ['we', 'are'], "they're": ['they', 'are'],
  "i've": ['I', 'have'], "we've": ['we', 'have'],
};
module.exports = { WORDS: WORDS.concat(LATER), LATER, NAMES, PARSES, EARLY, RARE, CARE, CONTRACTIONS };
