/**
 * curr-en-tx7b-art.js — the pictures the library does not have, drawn for the English Texas batch TX7b (K-3 science,
 * social studies and health, 2026-12-16; factory curr-en-tx7b.js) in the library's flat colour style (no outlines, two
 * or three tones a shape, a soft shadow; landscapes as the library's floating patches of ground):
 *   magnets      a paper clip, a safety pin, a horseshoe magnet (K-897; the library's bolt is gold, like brass: left out)
 *   light        the same library teddy bear in a sunny room, a dim room and a dark closet (K-898): an HTML scene, the
 *                bear dimmed and grayed by a filter, so it is truly the same bear in three amounts of light
 *   places       a hill, a plain, the ocean, a pond, a stream, a muddy puddle, a pile of soil (K-899, G1-899; the library
 *                has the mountain, the river, the lake, the island and the forest, drawn the same way)
 *   properties   a sewing button, a glass marble (G1-898)
 *   life cycles  fish eggs, a newly hatched fish (fry), a young fish (G1-900; the adult is the library's fish)
 *   symbols      the Alamo, a mockingbird (G1-902; the flags, the Liberty Bell and the bluebonnet come from
 *                curr-en-tx2-art.js, read only)
 *   fossils      an ammonite, a fossil sea urchin, a "devil's toenail" oyster (Gryphaea), petrified palmwood, a
 *                dinosaur track in rock, a mammoth tooth (G3-964)
 *   steps        six icons for the problem-solving steps (K-900)
 *   danger       broken glass (K-902)
 *   weather      a windy day (K-899; the library has no wind)
 *   vaccines     an arm with a bandage strip and a star sticker after a vaccine, no needle (K-901)
 * The pond, the stream and the muddy puddle fill the frame as the library's round islands of land do (review TX7b
 * 2026-12-16): the puddle beside a pair of rain boots, the pond with a duck and trees, so their sizes read at print size.
 * No faces of people: a symbol, never a made-up portrait.
 *
 * A bank names one as 'tx7b:<name>=<what the teacher calls it>'; curr-en-tx7b.js draws it inline (at the size the
 * library picture would have) wherever the TX4 parts would draw a library picture. Pure functions; nothing here reads
 * the picture cache while the module loads.
 */
'use strict';
const TX2A = require('./curr-en-tx2-art.js');

const S = {};
const shadow = (cx, cy, rx, ry = 7) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="0.10"/>`;
/** a floating patch of ground (the library's landscape vignettes): its top, its darker earth edge */
const patch = (top = '#8CC63F', side = '#6A9E2E', earth = '#8A5A3A', y = 150, rx = 92, ry = 30) =>
  shadow(100, y + ry + 8, rx - 6, 6) +
  `<ellipse cx="100" cy="${y + 8}" rx="${rx}" ry="${ry}" fill="${earth}"/>` +
  `<ellipse cx="100" cy="${y + 3}" rx="${rx}" ry="${ry}" fill="${side}"/>` +
  `<ellipse cx="100" cy="${y}" rx="${rx}" ry="${ry - 1}" fill="${top}"/>`;
const tuft = (x, y, c = '#5E9A2B', s = 1) => `<path d="M${x} ${y} q${2 * s} ${-12 * s} ${4 * s} 0 q${2 * s} ${-9 * s} ${4 * s} 0 q${2 * s} ${-11 * s} ${4 * s} 0z" fill="${c}"/>`;
const pine = (x, y, s = 1) => `<rect x="${x - 2.5 * s}" y="${y - 6 * s}" width="${5 * s}" height="${9 * s}" fill="#7A4E2E"/><path d="M${x} ${y - 40 * s} L${x + 13 * s} ${y - 6 * s} L${x - 13 * s} ${y - 6 * s}z" fill="#2F7A3B"/><path d="M${x} ${y - 40 * s} L${x + 13 * s} ${y - 6 * s} L${x} ${y - 6 * s}z" fill="#25652F"/>`;
const roundTree = (x, y, s = 1) => `<rect x="${x - 3 * s}" y="${y - 14 * s}" width="${6 * s}" height="${16 * s}" fill="#7A4E2E"/><circle cx="${x}" cy="${y - 24 * s}" r="${15 * s}" fill="#4E9A3A"/><circle cx="${x + 5 * s}" cy="${y - 28 * s}" r="${9 * s}" fill="#63B04A"/>`;

/* ---------------------------------------------------------------- K-897: magnets */
S['paper-clip'] = () => shadow(100, 186, 40, 6) +
  `<g transform="rotate(-28 100 100)" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M112 72 V150 A17 17 0 0 1 78 150 V48 A27 27 0 0 1 132 48 V162 A37 37 0 0 1 58 162 V72" stroke="#6F767D" stroke-width="10"/>` +
  `<path d="M112 72 V150 A17 17 0 0 1 78 150 V48 A27 27 0 0 1 132 48 V162 A37 37 0 0 1 58 162 V72" stroke="#B4BAC0" stroke-width="5"/>` +
  `<path d="M80 60 V140 M60 90 V150" stroke="#E6E9EC" stroke-width="2"/></g>`;
S['safety-pin'] = () => shadow(100, 156, 84, 6) + '<g transform="translate(100 101) scale(1.25) translate(-96 -100)">' +
  // a closed safety pin: the coil at the right, two long wires, the clasp at the left that hides the point
  `<g stroke-linecap="round" fill="none">` +
  `<path d="M58 84 L150 84" stroke="#7C838A" stroke-width="8"/><path d="M58 84 L150 84" stroke="#C3C8CD" stroke-width="3.4"/>` +
  `<path d="M46 118 L150 118" stroke="#7C838A" stroke-width="8"/><path d="M46 118 L150 118" stroke="#C3C8CD" stroke-width="3.4"/>` +
  `<path d="M150 84 A17 17 0 0 1 150 118" stroke="#7C838A" stroke-width="8"/><path d="M150 84 A17 17 0 0 1 150 118" stroke="#C3C8CD" stroke-width="3.4"/>` +
  `<circle cx="160" cy="101" r="9" stroke="#7C838A" stroke-width="6"/></g>` +
  `<path d="M26 74 H70 Q76 74 76 80 V96 Q76 102 70 102 H40 Q26 102 26 88z" fill="#8E959C"/><path d="M30 78 H68 Q72 78 72 82 V88 H30z" fill="#C3C8CD"/>` + '</g>';
S.magnet = () => shadow(100, 182, 58, 7) +
  `<path d="M58 34 V104 A42 42 0 0 0 142 104 V34" fill="none" stroke="#B82E2E" stroke-width="36"/>` +
  `<path d="M58 34 V104 A42 42 0 0 0 142 104 V34" fill="none" stroke="#DC4A42" stroke-width="26"/>` +
  `<path d="M50 40 V104 A50 50 0 0 0 64 138" fill="none" stroke="#F07D72" stroke-width="5" stroke-linecap="round"/>` +
  `<rect x="40" y="16" width="36" height="30" fill="#9AA1A8"/><rect x="40" y="16" width="36" height="9" fill="#C9CED3"/>` +
  `<rect x="124" y="16" width="36" height="30" fill="#9AA1A8"/><rect x="124" y="16" width="36" height="9" fill="#C9CED3"/>`;

/* ---------------------------------------------------------------- K-899 / G1-899: places, land and water */
S.hill = () => patch('#8CC63F', '#76AE34') +
  `<path d="M22 152 C44 80 92 62 118 70 C150 80 170 120 178 152z" fill="#7DBA3C"/>` +
  `<path d="M118 70 C150 80 170 120 178 152 L140 152 C138 118 130 92 118 70z" fill="#69A332"/>` +
  `<path d="M60 108 C78 88 98 80 112 80" stroke="#A3D45E" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  roundTree(150, 140, 0.8) + tuft(40, 162) + tuft(86, 168) + tuft(130, 166) +
  `<circle cx="70" cy="138" r="3" fill="#FFF"/><circle cx="100" cy="130" r="3" fill="#F7D046"/><circle cx="58" cy="150" r="3" fill="#F7D046"/>`;
S.plain = () => patch('#C9D86A', '#A9BC4E', '#8A6A3A', 140, 94, 40) +
  // a wide, flat grassland to the edge: tall grass, no hills
  `<path d="M10 140 Q100 128 190 140" stroke="#B3C556" stroke-width="2" fill="none"/>` +
  [24, 44, 64, 84, 104, 124, 144, 164].map((x, i) => tuft(x, 150 + (i % 3) * 8, i % 2 ? '#8FA63A' : '#A4B84A', 1.2)).join('') +
  [38, 76, 118, 156].map((x, i) => tuft(x, 168 + (i % 2) * 4, '#7F9632', 1)).join('') +
  `<circle cx="60" cy="138" r="2.6" fill="#F2C94C"/><circle cx="132" cy="146" r="2.6" fill="#F2C94C"/><circle cx="98" cy="160" r="2.6" fill="#F2C94C"/>`;
S.ocean = () => shadow(100, 186, 84, 6) +
  // the ocean: deep water out to the line of the sky (no land on the far side), waves, the sand of the beach in front
  `<path d="M14 72 Q14 58 28 58 H172 Q186 58 186 72 V150 Q100 186 14 150z" fill="#2F78C4"/>` +
  `<path d="M14 72 Q14 58 28 58 H172 Q186 58 186 72 V84 H14z" fill="#1F5EA8"/>` +
  `<path d="M14 136 Q100 120 186 136 V150 Q100 186 14 150z" fill="#EBD08F"/>` +
  `<path d="M14 136 Q100 120 186 136 V142 Q100 126 14 142z" fill="#F7F2E4"/>` +
  [[28, 100], [88, 94], [146, 104], [56, 116], [118, 118]].map(([x, y]) => `<path d="M${x} ${y} q8 -7 16 0 q8 7 16 0" stroke="#9CC8EE" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('') +
  `<ellipse cx="60" cy="158" rx="6" ry="3" fill="#D9B97A"/><ellipse cx="132" cy="160" rx="5" ry="2.6" fill="#D9B97A"/>`;
/** a round floating island of ground filling the frame (the library's camping/lake, camping/river, spring/puddle) */
const island = (top = '#8CC63F', side = '#76AE34', earth = '#8A5A3A', cy = 102, rx = 94, ry = 70) =>
  shadow(100, cy + ry + 14, rx - 12, 6) +
  `<ellipse cx="100" cy="${cy + 10}" rx="${rx}" ry="${ry}" fill="${earth}"/>` +
  `<ellipse cx="100" cy="${cy + 4}" rx="${rx}" ry="${ry}" fill="${side}"/>` +
  `<ellipse cx="100" cy="${cy}" rx="${rx}" ry="${ry - 1}" fill="${top}"/>`;
/** a small white duck swimming (its size beside the water tells how big the water is) */
const duck = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y + 7 * s}" rx="${15 * s}" ry="${3 * s}" fill="#FFFFFF" opacity="0.35"/>` +
  `<path d="M${x - 11 * s} ${y} Q${x - 12 * s} ${y + 7 * s} ${x} ${y + 7 * s} Q${x + 10 * s} ${y + 7 * s} ${x + 10 * s} ${y} Q${x + 2 * s} ${y + 2 * s} ${x - 11 * s} ${y - 3 * s}z" fill="#FFFFFF"/>` +
  `<path d="M${x - 6 * s} ${y + 1 * s} Q${x} ${y - 1 * s} ${x + 5 * s} ${y + 3 * s}" stroke="#D9DEE3" stroke-width="${1.6 * s}" fill="none"/>` +
  `<circle cx="${x + 8 * s}" cy="${y - 5 * s}" r="${4.4 * s}" fill="#FFFFFF"/><path d="M${x + 12 * s} ${y - 6 * s} L${x + 17 * s} ${y - 4.4 * s} L${x + 12 * s} ${y - 3 * s}z" fill="#F29A2E"/><circle cx="${x + 9 * s}" cy="${y - 6 * s}" r="${0.9 * s}" fill="#2B2B2B"/>`;
const lily = (x, y, r = 8) => `<path d="M${x} ${y} L${x + r} ${y - r * 0.18} A${r} ${r * 0.5} 0 1 1 ${x + r * 0.7} ${y + r * 0.3}z" fill="#3F8A3A"/>`;
/** a rain boot, side view, toe to the right (the size of the puddle beside it) */
const boot = (x, y, c = '#2F7A5A', d = '#25634A') => `<path d="M${x} ${y + 2} Q${x} ${y} ${x + 2} ${y} H${x + 17} Q${x + 19} ${y} ${x + 19} ${y + 2} V${x * 0 + y + 30} Q${x + 21} ${y + 33} ${x + 26} ${y + 33} H${x + 30} Q${x + 37} ${y + 33} ${x + 37} ${y + 40} V${y + 42} H${x}z" fill="${c}"/>` +
  `<path d="M${x + 11} ${y} H${x + 17} Q${x + 19} ${y} ${x + 19} ${y + 2} V${y + 30} Q${x + 21} ${y + 33} ${x + 26} ${y + 33} H${x + 30} Q${x + 37} ${y + 33} ${x + 37} ${y + 40} V${y + 42} H${x + 11}z" fill="${d}"/>` +
  `<rect x="${x - 1}" y="${y + 41}" width="${39}" height="5" rx="2.5" fill="#F2C230"/><rect x="${x - 1}" y="${y - 1}" width="21" height="5" rx="2.5" fill="#F2C230"/>`;

S.pond = () => island() +
  // a still pond with land all around: green water (the bottom does not show), lily pads, a duck, cattails, trees
  roundTree(42, 68, 0.85) + roundTree(156, 60, 0.7) + roundTree(178, 92, 0.55) +
  `<ellipse cx="100" cy="114" rx="68" ry="40" fill="#4F7F4A"/><ellipse cx="100" cy="112" rx="64" ry="36" fill="#6FA36A"/>` +
  `<ellipse cx="86" cy="102" rx="38" ry="13" fill="#86B880" opacity="0.55"/>` +
  lily(62, 120, 9) + lily(128, 128, 8) + lily(140, 104, 7) + lily(76, 136, 6) +
  `<circle cx="66" cy="117" r="3.6" fill="#F4A7C0"/><circle cx="66" cy="117" r="1.5" fill="#F7D046"/>` +
  duck(104, 112, 0.95) +
  `<path d="M36 128 V96 M44 132 V102 M30 132 V106" stroke="#5E8A2E" stroke-width="2.6"/>` +
  `<rect x="33" y="92" width="6" height="16" rx="3" fill="#7A4A2A"/><rect x="41" y="98" width="6" height="14" rx="3" fill="#7A4A2A"/><rect x="27" y="102" width="6" height="13" rx="3" fill="#7A4A2A"/>` +
  tuft(150, 156) + tuft(60, 160) + tuft(170, 132) + `<ellipse cx="162" cy="146" rx="7" ry="4.4" fill="#9AA0A6"/>`;
S.stream = () => island() +
  // a narrow stream that winds from the back of the land to the front; clear water: the pebbles on its bottom show
  pine(44, 74, 0.9) + pine(58, 64, 0.7) + roundTree(156, 70, 0.8) +
  `<path d="M82 34 C100 56 66 80 90 104 C112 126 84 146 100 168 L120 167 C100 146 132 126 110 102 C88 80 120 56 98 32z" fill="#A9DAF2"/>` +
  `<path d="M90 44 C100 60 80 80 96 98 M100 128 C92 142 98 154 106 164" stroke="#E4F5FC" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
  [[92, 52, '#C9A27A'], [86, 76, '#A8A29A'], [100, 98, '#C9A27A'], [106, 118, '#B8B2AA'], [100, 140, '#A8A29A'], [106, 156, '#C9A27A'], [110, 164, '#B8B2AA'], [94, 86, '#B8B2AA']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.2" fill="${c}"/>`).join('') +
  `<ellipse cx="72" cy="122" rx="8" ry="5" fill="#9AA0A6"/><ellipse cx="134" cy="94" rx="7" ry="4.4" fill="#9AA0A6"/><ellipse cx="136" cy="150" rx="6" ry="3.8" fill="#9AA0A6"/>` +
  tuft(40, 120) + tuft(150, 120) + tuft(60, 150) + tuft(156, 160);
S['puddle-muddy'] = () => island() +
  // a dirt path across the grass with a little muddy puddle on it, a pair of rain boots beside it: brown, cloudy water
  `<path d="M14 128 C60 112 118 108 186 80 L190 102 C130 126 70 136 18 152z" fill="#C9A06A"/>` +
  `<path d="M56 122 C62 110 86 108 102 112 C120 114 126 126 114 134 C98 142 70 140 60 134 C54 130 52 126 56 122z" fill="#6E4C2C"/>` +
  `<path d="M60 121 C66 112 86 111 100 114 C115 116 120 125 111 131 C97 137 72 136 63 131 C58 128 57 124 60 121z" fill="#8C6239"/>` +
  `<path d="M70 119 q9 -3.5 18 0 M90 128 q8 -3 16 0" stroke="#A97E50" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
  boot(128, 66) + boot(146, 72) +
  `<circle cx="40" cy="134" r="2.6" fill="#8C6239"/><circle cx="170" cy="100" r="2.4" fill="#8C6239"/><circle cx="128" cy="122" r="2" fill="#8C6239"/>` +
  roundTree(46, 92, 0.75) + tuft(36, 160) + tuft(110, 160) + tuft(160, 142) + tuft(84, 80);
S.soil = () => shadow(100, 180, 74, 7) +
  `<path d="M28 172 C40 120 70 92 100 92 C132 92 160 120 172 172z" fill="#6B4630"/>` +
  `<path d="M100 92 C132 92 160 120 172 172 L130 172 C130 136 118 108 100 92z" fill="#5A3A27"/>` +
  `<path d="M58 128 C70 112 84 104 98 102" stroke="#8A5E40" stroke-width="6" fill="none" stroke-linecap="round"/>` +
  [[62, 150], [84, 136], [112, 120], [128, 150], [96, 160], [74, 162], [144, 160], [108, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#3F281B"/>`).join('') +
  `<circle cx="40" cy="176" r="4" fill="#6B4630"/><circle cx="162" cy="178" r="3.4" fill="#6B4630"/><ellipse cx="118" cy="132" rx="5" ry="3.4" fill="#9A9187"/>`;

/** K-899 level 3: a desert town (West Texas: sand, prickly pear and a yucca, an adobe house, dry mountains, the sun) */
S['desert-town'] = () => patch('#E9C98A', '#D4AE6C', '#B08850') +
  `<circle cx="160" cy="36" r="16" fill="#FFD43B"/>` +
  `<path d="M20 152 L52 96 L76 124 L100 90 L132 152z" fill="#C99A6A"/><path d="M100 90 L132 152 L110 152z" fill="#B5865A"/>` +
  // an adobe house: thick walls, a flat roof with wooden beams
  `<rect x="108" y="112" width="60" height="42" fill="#D9A877"/><rect x="104" y="106" width="68" height="9" fill="#C48F5E"/>` +
  `<circle cx="112" cy="120" r="2.6" fill="#7A4E2E"/><circle cx="130" cy="120" r="2.6" fill="#7A4E2E"/><circle cx="148" cy="120" r="2.6" fill="#7A4E2E"/>` +
  `<rect x="140" y="130" width="14" height="24" fill="#7A4E2E"/><rect x="116" y="128" width="14" height="12" fill="#5A7FA6"/>` +
  // a prickly pear (flat pads) and a yucca (a ball of spiky leaves)
  `<ellipse cx="64" cy="152" rx="11" ry="15" fill="#5E9A4A"/><ellipse cx="54" cy="134" rx="8" ry="11" fill="#6FAE58" transform="rotate(-20 54 134)"/><ellipse cx="74" cy="134" rx="8" ry="11" fill="#6FAE58" transform="rotate(20 74 134)"/>` +
  `<circle cx="52" cy="124" r="2.6" fill="#E8476A"/><circle cx="76" cy="124" r="2.6" fill="#E8476A"/>` +
  `<path d="M30 160 L24 134 M30 160 L30 130 M30 160 L36 134 M30 160 L18 140 M30 160 L42 140" stroke="#7E9A4A" stroke-width="3" stroke-linecap="round"/>`;
/** K-899 level 3: a beach town on the Gulf Coast (the ocean and its waves, sand, a house, a palm tree) */
S['beach-town'] = () => shadow(100, 188, 86, 6) +
  `<path d="M14 72 Q14 58 28 58 H172 Q186 58 186 72 V118 H14z" fill="#2F78C4"/>` +
  [[30, 84], [84, 78], [140, 88], [60, 102], [118, 104]].map(([x, y]) => `<path d="M${x} ${y} q7 -6 14 0 q7 6 14 0" stroke="#9CC8EE" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('') +
  `<path d="M14 112 Q100 102 186 112 V150 Q100 186 14 150z" fill="#EBD08F"/><path d="M14 112 Q100 102 186 112 V118 Q100 108 14 118z" fill="#F7F2E4"/>` +
  // a house on posts (stilts) and a palm tree
  `<path d="M108 106 L140 84 L172 106z" fill="#D9473B"/><rect x="114" y="106" width="52" height="28" fill="#F4E9D6"/><rect x="134" y="116" width="12" height="18" fill="#2F78C4"/>` +
  `<rect x="118" y="134" width="5" height="18" fill="#7A4E2E"/><rect x="157" y="134" width="5" height="18" fill="#7A4E2E"/><rect x="138" y="134" width="5" height="16" fill="#7A4E2E"/>` +
  `<path d="M58 158 C60 140 64 120 70 100" stroke="#8A5A34" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  `<path d="M70 100 C56 90 42 94 34 104 C48 98 58 100 70 100z M70 100 C84 88 98 92 106 102 C92 96 82 98 70 100z M70 100 C66 84 56 76 44 76 C56 82 64 90 70 100z M70 100 C76 84 88 78 98 80 C86 84 78 92 70 100z" fill="#3E9A3A"/>`;

/* ---------------------------------------------------------------- K-897: more things a magnet pulls; G1-898: the block of the balance */
S['bobby-pin'] = () => shadow(100, 170, 60, 6) +
  `<g transform="rotate(-30 100 100)" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M40 86 H150 A14 14 0 0 1 150 114 H54 L64 110 L74 116 L84 110 L94 116 L104 110 L114 116 L124 110 L134 116" stroke="#3A3D42" stroke-width="7"/>` +
  `<path d="M40 86 H150" stroke="#7A7F86" stroke-width="2.4"/></g>`;
S.screw = () => shadow(100, 176, 40, 6) +
  `<g transform="rotate(20 100 100)">` +
  `<path d="M60 36 H140 Q140 58 100 58 Q60 58 60 36z" fill="#8E959C"/><path d="M60 36 H140 V30 Q100 22 60 30z" fill="#B9BEC3"/><path d="M96 26 H104 V40 H96z" fill="#5E646A"/>` +
  `<path d="M88 58 H112 V146 L100 176 L88 146z" fill="#9AA1A8"/><path d="M100 58 H112 V146 L100 176z" fill="#7C838A"/>` +
  Array.from({ length: 8 }, (_, i) => `<path d="M86 ${70 + i * 10} L114 ${64 + i * 10}" stroke="#5E646A" stroke-width="3"/>`).join('') + `</g>`;
S.block = () => shadow(100, 176, 62, 7) +
  // one wooden block (a cube)
  `<path d="M44 74 L100 50 L156 74 L100 98z" fill="#E7B877"/><path d="M44 74 L100 98 V170 L44 146z" fill="#D59A55"/><path d="M156 74 L100 98 V170 L156 146z" fill="#B97E3E"/>` +
  `<path d="M62 92 L82 100 V128 L62 120z" fill="#C88A48" opacity="0.6"/>`;

/* ---------------------------------------------------------------- G1-898: a button, a marble */
S.button = () => shadow(100, 176, 50, 7) +
  `<circle cx="100" cy="100" r="66" fill="#2F6FB8"/><circle cx="100" cy="100" r="58" fill="#3D82CC"/><circle cx="100" cy="100" r="46" fill="#2F6FB8"/>` +
  [[84, 84], [116, 84], [84, 116], [116, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#FFFFFF"/><circle cx="${x}" cy="${y}" r="8" fill="#1E4E86" opacity="0.25"/>`).join('') +
  `<path d="M54 74 A52 52 0 0 1 86 46" stroke="#8DB8E6" stroke-width="6" fill="none" stroke-linecap="round"/>`;
S.marble = () => shadow(100, 176, 50, 7) +
  `<circle cx="100" cy="100" r="64" fill="#2E8FC9"/>` +
  `<path d="M52 118 C70 90 98 120 124 92 C140 74 156 86 162 96 C158 132 128 160 100 164 C78 164 58 148 52 118z" fill="#1F6FA6"/>` +
  `<path d="M58 84 C80 70 96 96 122 74" stroke="#F2C230" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="78" cy="70" rx="16" ry="10" fill="#FFFFFF" opacity="0.75" transform="rotate(-30 78 70)"/>`;

/* ---------------------------------------------------------------- G1-900: a fish's life (the adult is the library's fish) */
const waterDisc = () => `<circle cx="100" cy="104" r="84" fill="#DDF0FA"/>`;
S['fish-eggs'] = () => waterDisc() +
  `<path d="M40 150 C70 140 120 150 160 138" stroke="#5E9A3A" stroke-width="6" fill="none" stroke-linecap="round"/>` +
  [[70, 92], [90, 84], [110, 90], [130, 98], [80, 112], [100, 106], [120, 114], [92, 128], [112, 132], [70, 128], [138, 120], [60, 108]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="10" fill="#F7C86A" opacity="0.92"/><circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#E4A73E" stroke-width="1.6"/><circle cx="${x + 3}" cy="${y - 2}" r="2.6" fill="#2D2A26"/>`).join('');
S['fish-fry'] = () => waterDisc() +
  // a newly hatched fish: a see-through body, a big eye and the round yolk sac under it
  `<path d="M58 100 C80 82 124 84 146 100 C124 112 82 116 58 100z" fill="#F6D9B8" opacity="0.95"/>` +
  `<path d="M146 100 L170 86 L166 100 L170 114z" fill="#F6D9B8"/>` +
  `<circle cx="92" cy="110" r="15" fill="#F5A742"/><circle cx="88" cy="106" r="5" fill="#FBD39A"/>` +
  `<circle cx="72" cy="96" r="8" fill="#2D2A26"/><circle cx="70" cy="94" r="2.6" fill="#FFFFFF"/>` +
  `<path d="M100 96 H140" stroke="#E7B98E" stroke-width="2"/>`;
S['young-fish'] = () => waterDisc() +
  // a young fish that already looks like its parent (the library's fish: red, orange patches, a pale belly, a big white
  // eye), only smaller
  `<g transform="translate(102 104) scale(0.66) translate(-100 -100)">` +
  `<path d="M150 100 L188 66 L182 100 L188 134z" fill="#D93A2E"/>` +
  `<path d="M86 66 C100 40 124 44 132 66z" fill="#D93A2E"/>` +
  `<path d="M36 100 C58 58 130 56 152 100 C130 144 58 142 36 100z" fill="#EE4B3A"/>` +
  `<path d="M54 116 C80 136 124 134 146 108 C126 130 76 132 54 116z" fill="#F7B79A"/>` +
  `<ellipse cx="104" cy="92" rx="14" ry="10" fill="#F58B4C"/><ellipse cx="128" cy="110" rx="10" ry="7" fill="#F58B4C"/>` +
  `<path d="M96 104 C104 112 108 120 104 128 C96 122 92 114 96 104z" fill="#D93A2E"/>` +
  `<circle cx="62" cy="92" r="12" fill="#FFFFFF"/><circle cx="60" cy="92" r="6.4" fill="#2D2A26"/><circle cx="58" cy="89" r="2" fill="#FFFFFF"/></g>`;

/* ---------------------------------------------------------------- G1-902: the Alamo, a mockingbird */
S.alamo = () => shadow(100, 182, 92, 6) +
  // the Alamo church front in San Antonio: limestone, the curved top (the “hump”), the arched door, four columns, two niches
  `<path d="M14 176 V86 H58 C62 64 78 54 92 52 Q100 36 108 52 C122 54 138 64 142 86 H186 V176z" fill="#E2CFA6"/>` +
  `<path d="M14 86 H58 C62 64 78 54 92 52 Q100 36 108 52 C122 54 138 64 142 86 H186 V94 H14z" fill="#CDB688"/>` +
  `<path d="M14 176 V100 H186 V176z" fill="#E8D7B2"/>` +
  `<path d="M82 176 V136 A18 18 0 0 1 118 136 V176z" fill="#6B4A2E"/><path d="M88 176 V138 A12 12 0 0 1 112 138 V176z" fill="#55391F"/>` +
  [40, 66, 134, 160].map((x) => `<rect x="${x - 4}" y="104" width="8" height="72" fill="#D2BC90"/>`).join('') +
  `<path d="M46 142 V128 A7 7 0 0 1 60 128 V142z" fill="#9C8560"/><path d="M140 142 V128 A7 7 0 0 1 154 128 V142z" fill="#9C8560"/>` +
  `<path d="M46 116 V108 A7 7 0 0 1 60 108 V116z" fill="#9C8560"/><path d="M140 116 V108 A7 7 0 0 1 154 108 V116z" fill="#9C8560"/>` +
  `<rect x="94" y="104" width="12" height="14" rx="6" fill="#9C8560"/>` +
  `<path d="M8 176 H192 V182 H8z" fill="#B8A27A"/>`;
S.mockingbird = () => shadow(100, 180, 60, 6) +
  // the branch
  `<path d="M20 150 C70 140 130 150 186 136" stroke="#7A4E2E" stroke-width="9" fill="none" stroke-linecap="round"/>` +
  `<path d="M150 142 C160 128 172 124 182 126" stroke="#7A4E2E" stroke-width="5" fill="none" stroke-linecap="round"/>` +
  // the long tail (dark, white edges), the gray body, the pale belly, the dark wing with its white patch
  `<path d="M118 120 L176 160 L168 168 L110 130z" fill="#4A4D52"/><path d="M168 168 L176 160 L180 166 L172 172z" fill="#FFFFFF"/>` +
  `<path d="M56 96 C56 70 80 58 100 62 C126 66 136 92 128 118 C120 138 84 144 68 132 C58 124 56 110 56 96z" fill="#8E9398"/>` +
  `<path d="M64 108 C70 128 96 138 116 128 C110 140 82 144 68 132 C62 126 62 116 64 108z" fill="#E4E6E8"/>` +
  `<path d="M86 86 C104 80 126 92 132 112 C118 122 96 118 86 104z" fill="#55595E"/>` +
  `<path d="M98 96 L118 100 L116 108 L96 104z" fill="#FFFFFF"/>` +
  `<circle cx="70" cy="70" r="20" fill="#8E9398"/><path d="M52 66 L38 70 L52 74z" fill="#2D2A26"/>` +
  `<circle cx="64" cy="66" r="4.6" fill="#E9C46A"/><circle cx="64" cy="66" r="2.2" fill="#2D2A26"/>` +
  `<path d="M56 62 L76 60" stroke="#55595E" stroke-width="3"/>` +
  `<path d="M90 140 L86 152 M100 140 L104 152" stroke="#2D2A26" stroke-width="3"/>`;

/* ---------------------------------------------------------------- G3-964: Texas fossils (in the colours of the stone) */
const slab = (c1 = '#C9BBA3', c2 = '#B3A389') => shadow(100, 186, 84, 6) + `<path d="M18 60 L60 30 L170 38 L188 120 L150 176 L40 170 L12 120z" fill="${c2}"/><path d="M18 60 L60 30 L170 38 L184 118 L148 168 L42 164 L16 118z" fill="${c1}"/>`;
S.ammonite = () => {
  // a coiled shell: one spiral line from the centre out (each turn wider), ribs across the turns
  const R = (t) => 6 + (62 * t) / (5.6 * Math.PI);
  const P = (t) => [100 + R(t) * Math.cos(t + 0.6), 100 + R(t) * Math.sin(t + 0.6)];
  let d = '';
  for (let t = 0; t <= 5.6 * Math.PI; t += 0.08) { const [x, y] = P(t); d += (d ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  let ribs = '';
  for (let t = 2.4 * Math.PI; t <= 5.6 * Math.PI; t += 0.22) { const [x1, y1] = P(t), [x0, y0] = P(t - 2 * Math.PI); ribs += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#A88A62" stroke-width="2.6"/>`; }
  return shadow(100, 186, 70, 6) + `<circle cx="100" cy="100" r="72" fill="#B79A72"/><circle cx="100" cy="100" r="68" fill="#CDB28A"/>` + ribs +
    `<path d="${d}" fill="none" stroke="#7E6040" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M52 56 A68 68 0 0 1 100 32" stroke="#E2CBA6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
};
S.echinoid = () => shadow(100, 182, 70, 7) +
  // a fossil sea urchin seen from above: a round dome with the five-petal star on top
  `<ellipse cx="100" cy="104" rx="76" ry="70" fill="#A89C86"/><ellipse cx="100" cy="100" rx="72" ry="66" fill="#C4B9A2"/>` +
  Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; const x = 100 + 46 * Math.cos(a), y = 100 + 42 * Math.sin(a); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="10" ry="25" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#ADA18A"/>` +
    Array.from({ length: 5 }, (_, k) => { const t = 0.35 + k * 0.13; return `<circle cx="${(100 + 64 * t * Math.cos(a)).toFixed(1)}" cy="${(100 + 60 * t * Math.sin(a)).toFixed(1)}" r="2.2" fill="#8A7E68"/>`; }).join(''); }).join('') +
  `<circle cx="100" cy="100" r="7" fill="#8A7E68"/><path d="M50 64 A70 64 0 0 1 96 38" stroke="#DDD3BF" stroke-width="5" fill="none" stroke-linecap="round"/>`;
S.gryphaea = () => shadow(100, 182, 62, 7) +
  // a "devil's toenail": a thick, curled oyster shell, its beak hooked over, with growth lines
  `<path d="M58 172 C30 130 40 70 80 40 C104 22 140 24 150 44 C130 40 112 52 106 72 C150 80 168 130 150 168 C130 184 84 186 58 172z" fill="#8D8A84"/>` +
  `<path d="M64 164 C42 128 50 76 84 50 C102 36 128 34 140 46 C122 46 106 58 100 78 C140 88 156 128 142 160 C124 174 86 176 64 164z" fill="#AAA69E"/>` +
  [0, 1, 2, 3, 4].map((k) => `<path d="M${70 + k * 4} ${158 - k * 18} C${96 + k * 2} ${150 - k * 16} ${124 - k * 2} ${150 - k * 14} ${138 - k * 3} ${156 - k * 18}" stroke="#86827A" stroke-width="2.4" fill="none"/>`).join('') +
  `<path d="M80 60 C92 44 114 38 132 42" stroke="#C8C4BC" stroke-width="5" fill="none" stroke-linecap="round"/>`;
S.palmwood = () => shadow(100, 184, 78, 7) +
  // petrified palmwood, the Texas state stone: a polished slice of stone with the dots and streaks of the palm's fibers
  `<ellipse cx="100" cy="102" rx="82" ry="66" fill="#8A5A34"/><ellipse cx="100" cy="98" rx="78" ry="62" fill="#B97A45"/>` +
  `<ellipse cx="100" cy="98" rx="68" ry="52" fill="#C98E56"/>` +
  `<path d="M44 84 C70 76 120 92 156 80 M40 112 C80 104 120 122 160 110" stroke="#B57A44" stroke-width="5" fill="none"/>` +
  Array.from({ length: 70 }, (_, i) => { const u = ((i * 7919) % 997) / 997, v = ((i * 104729) % 991) / 991; const a = u * 2 * Math.PI, r = Math.sqrt(v) * 60; const x = 100 + r * Math.cos(a), y = 98 + r * 0.76 * Math.sin(a); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.8" ry="1.9" fill="#5E3A1E"/>`; }).join('') +
  `<path d="M40 74 A70 54 0 0 1 90 44" stroke="#E8B985" stroke-width="5" fill="none" stroke-linecap="round"/>`;
S['dino-track'] = () => slab('#C9BBA3', '#A99B82') +
  // a three-toed dinosaur footprint pressed into the rock
  `<path d="M92 150 C76 150 72 132 80 120 L58 82 C54 74 64 70 68 78 L88 110 L90 66 C90 58 102 58 102 66 L104 110 L124 80 C128 72 138 76 134 84 L114 122 C122 136 112 150 92 150z" fill="#8F8169"/>` +
  `<path d="M96 146 C84 146 80 132 86 124 L66 88 M96 110 L96 70 M106 116 L128 84" stroke="#7A6D57" stroke-width="3" fill="none" stroke-linecap="round"/>`;
S['mammoth-tooth'] = () => shadow(100, 172, 84, 7) +
  // a mammoth's grinding tooth seen from above: a long, worn block whose top is crossed by many plates of enamel
  `<ellipse cx="100" cy="104" rx="86" ry="54" fill="#6E5236"/>` +
  `<ellipse cx="100" cy="100" rx="82" ry="50" fill="#B79C70"/>` +
  Array.from({ length: 11 }, (_, i) => { const x = 34 + i * 13.2, h = 40 * Math.sqrt(1 - ((x - 100) / 86) ** 2); return `<ellipse cx="${x.toFixed(1)}" cy="100" rx="4.6" ry="${h.toFixed(1)}" fill="#F2E6CC" stroke="#6E5236" stroke-width="2.2"/>`; }).join('') +
  `<path d="M40 74 Q100 50 160 74" stroke="#D9C49C" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- K-900: the six steps of solving a problem */
const disc = (c) => `<circle cx="100" cy="100" r="88" fill="${c}"/>`;
S['step-problem'] = () => disc('#FDE7C7') +
  `<path d="M40 52 H160 Q172 52 172 64 V124 Q172 136 160 136 H90 L60 162 L66 136 H40 Q28 136 28 124 V64 Q28 52 40 52z" fill="#E8833A"/>` +
  `<text x="100" y="124" text-anchor="middle" font-family="Baloo 2, cursive" font-weight="800" font-size="80" fill="#FFFFFF">?</text>`;
S['step-find'] = () => disc('#DCEFF9') +
  `<circle cx="86" cy="86" r="44" fill="#FFFFFF"/><circle cx="86" cy="86" r="44" fill="none" stroke="#2F6FB8" stroke-width="14"/>` +
  `<path d="M70 66 A24 24 0 0 1 96 60" stroke="#BFD9F2" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  `<path d="M118 118 L160 160" stroke="#7A4E2E" stroke-width="20" stroke-linecap="round"/>`;
S['step-ideas'] = () => disc('#FFF4C2') +
  `<path d="M100 30 C68 30 50 54 50 78 C50 100 66 110 72 124 H128 C134 110 150 100 150 78 C150 54 132 30 100 30z" fill="#F7C531"/>` +
  `<path d="M100 30 C132 30 150 54 150 78 C150 100 134 110 128 124 H112 C120 104 132 94 132 76 C132 54 118 36 100 30z" fill="#E8A91E"/>` +
  `<rect x="74" y="128" width="52" height="12" rx="4" fill="#9AA1A8"/><rect x="78" y="144" width="44" height="12" rx="4" fill="#9AA1A8"/><path d="M86 160 H114 L106 170 H94z" fill="#6F767D"/>` +
  `<path d="M100 10 V20 M40 30 L48 38 M160 30 L152 38 M22 78 H32 M168 78 H178" stroke="#E8A91E" stroke-width="6" stroke-linecap="round"/>`;
S['step-weigh'] = () => disc('#E6F2E0') +
  // a balance: a good side (+) and a bad side (−)
  `<rect x="96" y="40" width="8" height="110" fill="#6F767D"/><path d="M70 160 H130 L120 146 H80z" fill="#6F767D"/>` +
  `<path d="M30 58 H170" stroke="#6F767D" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="56" r="8" fill="#9AA1A8"/>` +
  `<path d="M40 58 L22 104 M40 58 L58 104 M160 58 L142 104 M160 58 L178 104" stroke="#9AA1A8" stroke-width="3"/>` +
  `<path d="M18 104 H62 Q60 122 40 122 Q20 122 18 104z" fill="#4E9A3A"/><path d="M138 104 H182 Q180 122 160 122 Q140 122 138 104z" fill="#D9473B"/>` +
  `<path d="M40 74 V96 M29 85 H51" stroke="#4E9A3A" stroke-width="7" stroke-linecap="round"/><path d="M149 85 H171" stroke="#D9473B" stroke-width="7" stroke-linecap="round"/>`;
S['step-try'] = () => disc('#EDE4F7') +
  // three ideas: one is chosen (circled), and an arrow: try it
  `<circle cx="52" cy="70" r="16" fill="#B9A6D6"/><circle cx="100" cy="70" r="16" fill="#7B57B8"/><circle cx="148" cy="70" r="16" fill="#B9A6D6"/>` +
  `<circle cx="100" cy="70" r="27" fill="none" stroke="#E8833A" stroke-width="6"/>` +
  `<path d="M100 104 V146" stroke="#7B57B8" stroke-width="12" stroke-linecap="round"/><path d="M78 136 L100 166 L122 136z" fill="#7B57B8"/>`;
S['step-check'] = () => disc('#E0F2EF') +
  `<rect x="48" y="34" width="104" height="138" rx="10" fill="#B88A5A"/><rect x="58" y="48" width="84" height="116" rx="4" fill="#FFFFFF"/>` +
  `<rect x="78" y="26" width="44" height="18" rx="6" fill="#6F767D"/>` +
  `<path d="M66 82 L76 92 L94 70" stroke="#2E9A6A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M102 82 H132" stroke="#C9C2B6" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M66 124 L76 134 L94 112" stroke="#2E9A6A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M102 124 H132" stroke="#C9C2B6" stroke-width="5" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- K-902: broken glass */
S['broken-glass'] = () => shadow(100, 182, 88, 8) +
  // the bottom of a drinking glass, its top broken off in sharp points, and sharp pieces on the floor
  `<path d="M58 176 L50 70 L66 92 L78 44 L94 82 L108 34 L122 78 L138 52 L150 86 L142 176z" fill="#A9D8EE"/>` +
  `<path d="M58 176 L50 70 L66 92 L78 44 L94 82 L108 34 L122 78 L138 52 L150 86 L142 176z" fill="none" stroke="#2F6F8F" stroke-width="4.5" stroke-linejoin="round"/>` +
  `<path d="M62 160 H138" stroke="#2F6F8F" stroke-width="4"/><path d="M70 100 L74 150" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><path d="M126 96 L124 120" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M8 186 L28 150 L40 188z" fill="#A9D8EE" stroke="#2F6F8F" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<path d="M156 186 L172 140 L194 182z" fill="#A9D8EE" stroke="#2F6F8F" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<path d="M40 194 L54 176 L64 196z" fill="#A9D8EE" stroke="#2F6F8F" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M146 196 L152 180 L166 196z" fill="#A9D8EE" stroke="#2F6F8F" stroke-width="3" stroke-linejoin="round"/>`;

/* ---------------------------------------------------------------- K-899: a windy day (the library has no wind) */
S.windy = () => shadow(100, 186, 78, 6) +
  // a tree bent by the wind, its leaves blowing away, swirls of wind
  `<path d="M14 176 Q100 164 186 176 L186 182 Q100 172 14 182z" fill="#76AE34"/><path d="M14 172 Q100 160 186 172 L186 178 Q100 168 14 178z" fill="#8CC63F"/>` +
  `<path d="M62 174 C64 146 72 120 96 100" stroke="#7A4E2E" stroke-width="11" fill="none" stroke-linecap="round"/>` +
  `<path d="M80 128 C92 122 102 122 112 126" stroke="#7A4E2E" stroke-width="6" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="118" cy="84" rx="44" ry="26" fill="#4E9A3A" transform="rotate(-14 118 84)"/>` +
  `<ellipse cx="130" cy="78" rx="26" ry="15" fill="#63B04A" transform="rotate(-14 130 78)"/>` +
  `<ellipse cx="124" cy="118" rx="18" ry="11" fill="#4E9A3A" transform="rotate(-10 124 118)"/>` +
  [[168, 52, '#63B04A', 30], [182, 96, '#E9A23B', -20], [160, 132, '#63B04A', 40], [178, 150, '#E9A23B', 10]].map(([x, y, c, a]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.6" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('') +
  `<path d="M10 54 H54 q14 0 14 -12 q0 -11 -11 -11 q-9 0 -9 9" stroke="#7FB6DE" stroke-width="5" fill="none" stroke-linecap="round"/>` +
  `<path d="M6 90 H62" stroke="#7FB6DE" stroke-width="5" fill="none" stroke-linecap="round"/>` +
  `<path d="M18 124 H50 q12 0 12 10 q0 9 -9 9 q-8 0 -8 -7" stroke="#7FB6DE" stroke-width="5" fill="none" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- K-901: an arm with a small round bandage after a vaccine (no needle) */
S['vaccine-arm'] = () => shadow(100, 170, 86, 7) +
  // a short T-shirt sleeve, the upper arm with a bandage strip and a star sticker, the forearm and the hand (close up)
  `<path d="M60 100 H120" stroke="#E8B48A" stroke-width="74" stroke-linecap="round"/>` +
  `<path d="M120 104 H160" stroke="#E8B48A" stroke-width="54" stroke-linecap="round"/>` +
  `<path d="M60 124 H120 M120 120 H158" stroke="#D69C72" stroke-width="22" stroke-linecap="round" opacity="0.75"/>` +
  `<ellipse cx="178" cy="106" rx="19" ry="24" fill="#E8B48A"/><ellipse cx="170" cy="80" rx="11" ry="7" fill="#E8B48A" transform="rotate(-40 170 80)"/>` +
  `<path d="M186 98 H196 M186 108 H197 M186 118 H194" stroke="#D69C72" stroke-width="2.6" stroke-linecap="round"/>` +
  `<path d="M8 44 H62 Q72 100 62 156 H8 Q-2 100 8 44z" fill="#3FA7A0"/><path d="M4 138 H66 Q64 148 62 156 H8 Q5 148 4 138z" fill="#2F8A84"/>` +
  `<rect x="54" y="40" width="16" height="120" rx="8" fill="#2F8A84"/>` +
  `<g transform="rotate(-16 98 92)"><rect x="66" y="80" width="64" height="25" rx="12.5" fill="#F3D3A6"/><rect x="86" y="83" width="24" height="19" rx="4" fill="#E2B784"/>` +
  [[73, 88], [73, 97], [79, 92.5], [123, 88], [123, 97], [117, 92.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#D2A473"/>`).join('') + `</g>` +
  `<g transform="translate(142 84) scale(1.5) translate(-134 -90)"><path d="M134 82 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1z" fill="#F7C531"/></g>`;

/* ---------------------------------------------------------------- the TX2 drawings, read only */
const TX2 = { 'tx2-texas-flag': 'art:texas-flag', 'tx2-us-flag': 'art:us-flag', 'tx2-liberty-bell': 'art:liberty-bell', 'tx2-bluebonnet': 'art:bluebonnet' };

/* ---------------------------------------------------------------- K-898: the same bear in three amounts of light (HTML) */
/** the room behind the bear (an svg), and how the bear looks in its light (a CSS filter on the library picture) */
const LIGHT = {
  'light-bright': {
    room: `<rect width="200" height="200" fill="#FFF3C4"/><rect x="0" y="150" width="200" height="50" fill="#E9C98E"/>` +
      `<rect x="18" y="18" width="70" height="62" fill="#9BD3F2"/><circle cx="54" cy="46" r="14" fill="#FFD43B"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = (k * Math.PI) / 4; return `<path d="M${(54 + 18 * Math.cos(a)).toFixed(1)} ${(46 + 18 * Math.sin(a)).toFixed(1)} L${(54 + 24 * Math.cos(a)).toFixed(1)} ${(46 + 24 * Math.sin(a)).toFixed(1)}" stroke="#FFB703" stroke-width="3" stroke-linecap="round"/>`; }).join('') +
      `<rect x="18" y="18" width="70" height="62" fill="none" stroke="#FFFFFF" stroke-width="5"/><path d="M53 18 V80 M18 49 H88" stroke="#FFFFFF" stroke-width="4"/>` +
      `<path d="M88 18 L170 150 L60 150 L18 80z" fill="#FFFBE6" opacity="0.7"/>`,
    filter: 'none',
  },
  'light-dim': {
    room: `<rect width="200" height="200" fill="#7E8794"/><rect x="0" y="150" width="200" height="50" fill="#5E6672"/>` +
      `<rect x="18" y="18" width="70" height="62" fill="#4B5563"/><path d="M18 18 H52 V80 H18z" fill="#6B5B7A"/><path d="M54 18 H88 V80 H54z" fill="#6B5B7A"/>` +
      `<path d="M50 18 L52 80 L56 80 L54 18z" fill="#A9B4C2" opacity="0.6"/>`,
    filter: 'grayscale(0.85) brightness(0.55) contrast(0.85)',
  },
  'light-dark': {
    room: `<rect width="200" height="200" fill="#060607"/><path d="M8 8 H192 V192 H8z" fill="none" stroke="#141519" stroke-width="4"/>`,
    filter: 'brightness(0.02)',
  },
};
const LIGHT_BEAR = 'toys/teddy_bear';
let SRC = null;
const libSrc = (p) => { if (!SRC) SRC = require('./lit-de-3c-kit.js').src; return SRC(p); };
function lightScene(n, size) {
  const L = LIGHT[n];
  const b = Math.round(size * 0.62);
  return `<div data-dk-box data-tx7b-light="${n}" style="position:relative;width:${size}px;height:${size}px;flex-shrink:0;line-height:0;border-radius:10px;overflow:hidden">` +
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" style="position:absolute;left:0;top:0;display:block" data-lcs-prim="sk-art" data-c3-pic="tx7b:${n}">${L.room}</svg>` +
    `<img class="ws-icon" src="${libSrc(LIGHT_BEAR)}" alt="" data-c3-pic="${LIGHT_BEAR}" data-tx7b-bear="${n}" style="position:absolute;left:${Math.round((size - b) / 2 + size * 0.12)}px;top:${Math.round(size - b - size * 0.06)}px;width:${b}px;height:${b}px;object-fit:contain;filter:${L.filter}"></div>`;
}

const NAMES = Object.keys(S).concat(Object.keys(TX2), Object.keys(LIGHT));
/** 'tx7b:<name>=label' or 'tx7b:<name>' → name (null: not a drawn picture) */
const artName = (p) => { const m = /^tx7b:([a-z0-9-]+)/.exec(String(p)); return m ? m[1] : null; };
/** the picture at size px (data-c3-pic keeps the bank's name, as a library picture's does) */
function artSvg(p, size, attrs = '') {
  const n = artName(p);
  if (LIGHT[n]) return lightScene(n, size);
  if (TX2[n]) return TX2A.drawArt(TX2[n], size).replace('<svg ', `<svg class="ws-icon" data-c3-pic="tx7b:${n}" data-tx7b-art="${n}" `);
  if (!n || !S[n]) throw new Error('curr-en-tx7b-art: no drawing ' + p);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ws-icon" viewBox="0 0 200 200" width="${size}" height="${size}" data-c3-pic="tx7b:${n}" data-tx7b-art="${n}" data-lcs-prim="sk-art" style="display:block;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${S[n]()}</svg>`;
}
const artBox = (p, size, attrs = '') => { const n = artName(p); return LIGHT[n] ? artSvg(p, size) : `<div data-dk-box style="line-height:0;flex-shrink:0">${artSvg(p, size, attrs)}</div>`; };
/** a whole svg file of one drawing (for looking at it beside the library) */
const artFile = (n) => (S[n] ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${S[n]()}</svg>` : null);

module.exports = { NAMES, artName, artSvg, artBox, artFile, LIGHT, LIGHT_BEAR };
