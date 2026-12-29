/**
 * symmetry-review.js — which library pictures a CHILD sees as mirror-symmetric (sym) or clearly lopsided (asym), read by
 * eye on contact sheets (Geometry Level Set 2026-10-08). Only pictures listed here are used by the mirror-symmetry
 * worksheets (G2-247 Mirror Line?, G2-248 Find the Mirror Picture).
 *
 * Why: the pages used to pick pictures by a 24×24 silhouette score, which disagrees with the eye — a blackberry scored
 * "not symmetric" (0.64) and looks symmetric, while things a child sees as lopsided (contents of a bookshelf, the hands
 * of a clock, a two-coloured sweater, a planet lit from one side) scored "symmetric". A page then had two or three
 * pictures that are "the same on both sides". The score now only pre-filters (sym ≥ 0.95, asym ≤ 0.6); a picture is
 * used only when its verdict is written here. Anything unclear is simply left out.
 *
 * What "symmetric" means here (2026-11-14, after a U.S. teacher-reviewer of the Grade 2 check found pictures where "no"
 * can be defended: "a persimmon with a highlight on one side, a bat with a mouth mark left of the line"): folded on the
 * line the page draws (the middle of the picture), the OUTLINE and every PART a child can name (eyes, nose, mouth, ears,
 * wings, legs, stem, leaves, crown) land on each other. Soft shading and texture do not count; a part that is off the
 * line or on one side only does (the animals bat's nose and mouth, the persimmon's leaves, the pomegranate's leaning
 * crown, the sheep's turned body — all four left the list that day).
 * 2026-12-23 (no-defects): the pair of flip-flops, the cymbals and the keyboard mirror and were keyed "not" (two right answers on a row); the pan
 * with its handle, the glass with the orange slice, the honey dipper, the spoon in the porridge, the carton with its straw, the bookshelf, the
 * hair slide and the present drawn from its corner were keyed "same on both sides" and are not.
 * 2026-12-29 (Danish review of G2-248 fruits: a row without a right answer): keyed "same on both sides" and are not: the blueberry with one leaf,
 * the supermarket blueberry (crown to the left), jam jar (drip), orange (bent stem), the jar with its clasp, the whiteboard with its eraser, the
 * cupcake with its cherry stem, the owl on the leafy branch. Keyed "not" and arguable: the bead bracelet, the starfish. All other pictures seen again.
 * borrow: "folder/noun" — a picture from another colour folder that its own folder keys symmetric and that is the same
 * kind of thing as this theme (a butterfly is an animal). Used when a theme's own folder has too few: the animals folder
 * has none whose parts mirror.
 */
'use strict';
module.exports = {
  animals: {
    sym: [],
    borrow: ['forest creatures/butterfly', 'forest creatures/dragonfly', 'forest creatures/spider', 'Things That Fly/bat'],
    asym: ['antelope', 'camel', 'dog', 'dolphin', 'donkey', 'duck', 'fox', 'giraffe', 'iguana', 'horse', 'jaguar', 'moose', 'rabbit', 'raccoon', 'seagull', 'reindeer', 'swan', 'vulture', 'wolf', 'woodpecker', 'whale', 'zebra'],
  },
  fruits: {
    sym: ['watermelon'],
    borrow: ['At the Supermarket/pineapple'],
    asym: ['apple', 'apricot', 'banana', 'cherry', 'clementine', 'coconut', 'cranberry', 'dragonfruit', 'grapefruit', 'kiwi', 'lime', 'mango', 'nectarine', 'orange', 'papaya', 'plum'],
  },
  'around the house': {
    sym: ['curtains', 'couch', 'fireplace', 'fork', 'gate', 'lamp', 'lock', 'mirror', 'oven', 'plate', 'pot', 'sofa', 'vase', 'window', 'bowl'],
    asym: ['bed', 'broom', 'chair', 'comb', 'desk', 'dustpan', 'faucet', 'hammer', 'grill', 'hose', 'knife', 'mop', 'pan', 'pen', 'pencil', 'spoon', 'toilet', 'toothpaste'],
  },
  'At the Supermarket': {
    sym: ['bagel', 'pineapple', 'milk', 'muffin', 'pasta', 'sauce', 'salt', 'water'],
    asym: ['bacon', 'banana', 'carrot', 'corn', 'cucumber', 'fish', 'grapes', 'melon', 'peas', 'pie', 'sausage', 'toothbrush'],
  },
  'kitchen tools': {
    sym: ['bottle', 'bowl', 'colander', 'plate', 'pot'],
    asym: ['jug', 'knife', 'ladle', 'pitcher', 'saucepan', 'spatula', 'tongs', 'whisk'],
  },
  classroom: {
    sym: ['crayon'],
    borrow: ['around the house/window'],
    asym: ['chair', 'marker', 'pencil', 'ruler', 'tape'],
  },
  christmas: {
    sym: ['angel', 'gingerbread', 'nutcracker', 'bell', 'star'],
    asym: ['lights', 'mistletoe', 'reindeer', 'rudolph', 'santa', 'stocking'],
  },
  clothing: {
    sym: ['beanie', 'blouse', 'dress', 'jeans', 'pants', 'shorts', 'underpants', 'vest', 'coat'],
    asym: ['boots', 'cap', 'scarf', 'mitten', 'shoe'],
  },
  easter: {
    sym: ['butterfly', 'egg', 'ribbon'],
    asym: ['candy', 'carrot', 'chocolate', 'daffodil', 'duckling', 'feather', 'lily', 'lamb'],
  },
  bakery: {
    sym: ['bagel', 'muffin', 'pretzel', 'toast', 'waffle'],
    asym: ['baguette', 'cheesecake', 'croissant', 'eclair'],
  },
  breakfast: {
    sym: ['bagel', 'cereal', 'muffin', 'pancake', 'toast'],
    asym: ['bacon', 'cheese', 'croissant', 'smoothie'],
  },
  summer: {
    sym: ['bucket', 'butterfly', 'rainbow', 'seashell', 'shorts', 'sunglasses', 'surfboard'],
    asym: ['cap', 'dolphin', 'lemonade', 'spade'],
  },
  accessories: {
    sym: ['badge', 'apron', 'headband', 'medal', 'sunglasses', 'suspenders', 'tiara'],
    asym: ['barrette', 'sock', 'whistle'],
  },
  'forest creatures': {
    sym: ['butterfly', 'dragonfly', 'owl', 'spider', 'toad'],
    asym: ['ant', 'bat', 'badger', 'beaver', 'bee', 'cardinal', 'caterpillar', 'deer', 'eagle', 'earthworm', 'finch', 'firefly', 'fox', 'frog', 'grasshopper', 'hawk', 'lizard', 'moose', 'rabbit', 'raccoon', 'slug', 'turkey', 'turtle', 'weasel', 'wolf', 'woodpecker'],
  },
  'Things That Fly': {
    sym: ['bat', 'balloon', 'dragonfly', 'frisbee'],
    borrow: ['forest creatures/owl'],
    asym: ['airplane', 'bee', 'bird', 'dragon', 'eagle', 'firefly', 'flamingo', 'goose', 'grasshopper', 'hawk', 'helicopter', 'hummingbird', 'jet', 'parrot', 'mosquito', 'pegasus', 'pigeon', 'pelican', 'robin', 'swan', 'seagull', 'toucan', 'wasp'],
  },
  music: {
    sym: ['drum', 'stage', 'violin'],
    asym: ['flute', 'guitar', 'harp', 'singer', 'saxophone', 'trumpet', 'trombone', 'xylophone'],
  },
  toys: {
    sym: ['shovel'],
    asym: ['airplane', 'bicycle', 'dinosaur', 'helicopter', 'rocket', 'scooter', 'slide'],
  },
  'insects and bugs': {
    sym: ['butterfly', 'dragonfly'],
    asym: ['bee', 'ant', 'caterpillar', 'cricket', 'millipede', 'mosquito', 'slug', 'spider', 'wasp', 'worm'],
  },
  camping: {
    sym: ['owl'],
    asym: ['deer', 'firefly', 'flashlight', 'grill', 'fox', 'kayak', 'oar'],
  },
};
