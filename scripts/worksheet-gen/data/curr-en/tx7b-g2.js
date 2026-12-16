/**
 * tx7b-g2.js — grade 2 of the English Texas batch TX7b (G2-885, G2-886; factory types/_shared/curr-en-tx7b.js):
 * reduce, reuse, recycle, conserve and replenish (SCI.2.11.B with SS.2.5.C) and how people change the land
 * (SS.2.5.A, with SS.3.3.C at level 3). The child reads.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g2-properties-of-materials (a second lesson in g2-maps-and-our-world) */
  'G2-885': {
    lines: 'SCI.2.11.B describe how human impact can be limited by making choices to conserve and properly dispose of materials such as reducing use of, reusing, or recycling paper, plastic, and metal. SS.2.5.C identify ways people can conserve and replenish Earth’s resources (level 3).',
    teach: 'Bring a clean bin of paper, plastic and metal things (a cereal box, a milk jug, a soda can, a glass jar). Read the box aloud and sort a few things together. Level 1: the child sorts actions into reduce, reuse and recycle. Level 2: the child names the material of each thing and checks the better choice. Level 3: the child sorts ways to conserve (use less) from ways to replenish (put back), then writes a family plan.',
    note: 'Recycling rules differ from town to town; check what your town’s recycling bin takes before you talk about a material at home.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort2:6', 'choose:3'], 3: ['learn3', 'sort3:6', 'frame'] },
    learn: { title: 'Reduce, reuse, recycle', lines: ['Reduce: use less, so there is less trash.', 'Reuse: use a thing again, for the same job or a new one.', 'Recycle: put it in the recycling bin, so it is made into something new.'] },
    sort: {
      lead: 'Is it reduce, reuse, or recycle? Circle.', cols: ['reduce', 'reuse', 'recycle'],
      cards: [
        ['Print on both sides of the paper.', 0], ['Take a cloth bag to the store, so you need no plastic bags.', 0], ['Buy one big bottle of juice, not six small ones.', 0], ['Use one paper towel, not three.', 0],
        ['Wash a glass jar and keep your pencils in it.', 1], ['Write a shopping list on the back of an old envelope.', 1], ['Keep buttons in an old metal cookie tin.', 1], ['Turn a plastic bottle into a bird feeder.', 1],
        ['Put empty soda cans in the recycling bin, so they can be melted into new cans.', 2], ['Put old newspapers in the recycling bin, so they can be made into new paper.', 2], ['Put a plastic milk jug in the recycling bin, so it can be made into new things.', 2],
      ],
    },
    sort2: {
      lead: 'What is it made of? Circle “paper,” “plastic,” or “metal.”', cols: ['paper', 'plastic', 'metal'],
      cards: [['a cereal box', 0], ['a newspaper', 0], ['a paper grocery bag', 0], ['a plastic milk jug', 1], ['a yogurt cup', 1], ['a plastic water bottle', 1], ['a soda can', 2], ['a soup can', 2], ['a foil pie pan', 2]],
    },
    choose: {
      lead: 'Read each question. Circle the better choice.',
      items: [
        { s: 'Which choice makes less trash at lunch?', right: 'a lunchbox used every day', wrong: ['a brand-new paper bag every day'], g: 'lunch' },
        { s: 'Which choice saves paper?', right: 'drawing on both sides', wrong: ['drawing on just one side'], g: 'paper' },
        { s: 'What is the better way to get rid of an empty soda can?', right: 'put it in the recycling bin', wrong: ['throw it in the kitchen trash'], g: 'can' },
        { s: 'Which choice uses less plastic at the store?', right: 'bring a cloth bag from home', wrong: ['take a new plastic bag every time'], g: 'bag' },
        { s: 'What can you do with an old glass jar?', right: 'use it again as a vase', wrong: ['throw it in the trash bin'], g: 'jar' },
      ],
    },
    learn3: { title: 'Conserve and replenish', lines: ['Conserve: use less of a resource, so it lasts longer.', 'Replenish: put back what was used, so it can grow again.'] },
    sort3: {
      lead: 'Does it conserve or replenish a resource? Circle.', cols: ['conserve', 'replenish'],
      cards: [
        ['Turn off the water while you brush your teeth.', 0], ['Turn off the lights when you leave a room.', 0], ['Walk or ride a bike for short trips instead of going by car.', 0], ['Take a short shower instead of a full bath.', 0],
        ['Plant young trees where trees were cut down.', 1], ['Put food scraps in a compost pile to make new soil.', 1], ['Plant grass seed on bare ground.', 1], ['Put young fish into a lake where too many fish were caught.', 1],
      ],
    },
    frame: { frames: [
      { title: 'Our family plan for Earth’s resources', fields: ['One way we will conserve:', 'One way we will replenish:', 'One thing we will reduce, reuse, or recycle:'],
        accept: 'a true way to conserve (turn off water or lights, walk or bike, shorter showers); a true way to replenish (plant a tree or seeds, compost); a true reduce, reuse or recycle choice for paper, plastic or metal' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-maps-and-our-world (level 3: g3-maps-world-and-state) */
  'G2-886': {
    lines: 'SS.2.5.A identify ways in which people have modified the physical environment such as clearing land, building roads, using land for agriculture, and drilling for oil. SS.3.3.C describe the effects of human processes such as building new homes, conservation, and pollution in shaping the landscape (level 3).',
    teach: 'Show two photos of the same place, before and after people changed it (a field before and after houses were built, a valley before and after a dam). Read the box aloud. Level 1: the child reads each before and after and circles the change. Level 2: the change again, then why people made it. Level 3 (grade 3): the child sorts effects on the land into building new homes, conservation and pollution, then writes one effect of building new homes.',
    plan: { 1: ['learn', 'match:4'], 2: ['match:3', 'match2:4'], 3: ['sort:6', 'write'] },
    learn: { title: 'People change the land', lines: ['People clear land, build roads, farm the land, drill for oil, build dams and build homes.', 'To find the change, look for what is different after.'] },
    match: {
      lead: 'Read the before and the after. Circle the change people made.',
      items: [
        { a: 'Before: a forest. After: a bare field with tree stumps.', b: 'clearing land' },
        { a: 'Before: tall prairie grass. After: a wide highway with cars.', b: 'building a road' },
        { a: 'Before: grassland. After: long rows of cotton plants.', b: 'farming the land' },
        { a: 'Before: open land. After: an oil pump going up and down.', b: 'drilling for oil' },
        { a: 'Before: a river in a valley. After: a lake behind a tall concrete wall.', b: 'building a dam' },
        { a: 'Before: a field. After: rows of new houses.', b: 'building homes' },
      ],
      // never right: the longest answer, so the right one is never the longest on a card
      extra: ['building a shopping mall'],
    },
    match2: {
      lead: 'Why did people make each change? Circle the reason.',
      items: [
        { a: 'People built a highway across the prairie.', b: 'to travel faster' },
        { a: 'People planted corn and wheat on the grassland.', b: 'to grow food' },
        { a: 'People drilled wells for oil.', b: 'to get fuel' },
        { a: 'People built a dam across the river.', b: 'to store water', also: ['to grow food'] },
        { a: 'People built new houses on the field.', b: 'to have homes' },
      ],
      // never right: the longest answer, so the right one is never the longest on a card
      extra: ['to keep the air clean'],
    },
    sort: {
      lead: 'What shaped the land: building new homes, conservation, or pollution? Circle.', cols: ['building new homes', 'conservation', 'pollution'],
      cards: [
        ['Fields where cows grazed become streets of houses.', 0], ['Trees are cut down to make room for a new neighborhood.', 0], ['Hills are leveled flat for driveways and yards.', 0],
        ['Planted trees hold the soil on a steep hillside.', 1], ['A park keeps a forest wild for deer and birds.', 1], ['Farmers plant strips of grass, so rain does not wash the soil away.', 1],
        ['Trash in a creek blocks the water and harms the fish.', 2], ['Spilled oil covers a beach and the birds that live there.', 2], ['People dump trash in an empty field.', 2],
      ],
    },
    write: { frames: [
      { prompt: 'Write one effect that building new homes has on the land.', rows: 2, accept: 'a true effect: fields, farms or woods are covered with houses, streets and driveways; trees are cut down; hills are leveled; animals lose their homes; less ground soaks up rain' },
    ] },
  },
};
