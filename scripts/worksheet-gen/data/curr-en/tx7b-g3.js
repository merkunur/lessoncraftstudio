/**
 * tx7b-g3.js — grade 3 of the English Texas batch TX7b (G3-963 … G3-969; factory types/_shared/curr-en-tx7b.js):
 * droughts and floods (SCI.3.12.C), Texas fossils (SCI.3.12.D), how communities adapt to or modify deserts, mountains,
 * wetlands and plains (SS.3.3.B), why people formed communities (SS.3.2.A), how people, goods and ideas move (C3
 * D2.Geo.7.3-5), refusal skills for unhealthy eating (HE.3.8.B) and responding to bullying and cyberbullying (HE.3.13.A).
 * The child reads.
 */
'use strict';

const TRI = ['thrived', 'perished', 'moved'];
const q3 = (s, right, ev) => ({ s, right, wrong: TRI.filter((x) => x !== right), ev });

/* the four texts of G3-963 (each answer stands in its text) */
const POND = { title: 'The Pond in the Drought', lines: ['For a whole summer, almost no rain fell on a ranch near San Angelo, Texas.', 'Day by day, the ranch pond shrank into a small, muddy puddle.', 'The fish had nowhere to go, and most of them died.', 'The frogs hopped away to a creek that still had water, and the ducks flew to a bigger lake.', 'But the mesquite trees, with roots that reach deep for water, stayed green and strong.', 'The prickly pear cactus, which stores water in its thick pads, grew new pads and flowers.'] };
const PLAINS = { title: 'A Dry Year on the Plains', lines: ['In a dry year near Lubbock, Texas, the grass turned short and brown.', 'Pronghorn walked many miles to new places to find green plants and water.', 'Grasshoppers love hot, dry weather, and there were more of them than ever.', 'The young trees a farmer had planted that spring dried up and died.', 'Many birds flew away to other places to find seeds.', 'The yucca plants, with roots deep in the ground, kept growing and bloomed.'] };
const RIVER = { title: 'The River Floods', lines: ['After a week of heavy rain, the Guadalupe River rose over its banks.', 'Rabbits and deer ran to higher ground, away from the water.', 'The eggs in some ground nests near the river were washed away, and none hatched.', 'Fire ants hooked their legs together and floated like a raft until they reached dry land.', 'When the water went down, puddles stayed everywhere, and mosquitoes laid many eggs in them.', 'Cattails along the river grew tall in the wet mud.'] };
const BAYOU = { title: 'Flood on the Bayou', lines: ['Heavy rain from a storm flooded a bayou near Houston.', 'Water covered a field of young corn for many days, and the plants died.', 'Crawfish crawled out into the flooded fields and found plenty of food.', 'A family of armadillos left their flooded burrow and dug a new one on a hill.', 'Earthworms came up out of the soaked soil and crawled to drier ground.', 'Frogs had many new pools to lay their eggs in, and the night was loud with their calls.'] };

module.exports = {
  /* ---------------------------------------------------------------- g3-surviving-in-a-changing-world */
  'G3-963': {
    lines: 'SCI.3.12.C describe how natural changes to the environment such as floods and droughts cause some organisms to thrive and others to perish or move to new locations.',
    teach: 'Show photos of a dried-up pond and a flooded river. Ask: Which living things would do well here? Which would die? Which would leave? Read the box aloud. Level 1: the child reads a drought story and checks thrived, perished or moved for each living thing. Level 2: a flood story; the child circles what happened and writes where one animal went and why. Level 3: the child explains each result with “because” and writes about one change.',
    note: 'Each answer is stated in the story. A living thing that “moved” went to a new place to live; one that “perished” died; one that “thrived” grew and did well.',
    plan: { 1: ['learn', 'text:4'], 2: ['text2:4', 'tw2'], 3: ['text3:2', 'tw3'] },
    learn: { title: 'Thrive, perish, or move', lines: ['When a place changes, its living things are affected in different ways.', 'Some **thrive**: they grow and do well. Some **perish**: they die. Some **move**: they go to a new place to live.'] },
    text: {
      lead: 'Read the story. What happened to each living thing? Circle.',
      texts: [
        { ...POND, qs: [q3('What happened to the fish?', 'perished', 'most of them died'), q3('What happened to the frogs?', 'moved', 'The frogs hopped away to a creek'), q3('What happened to the ducks?', 'moved', 'the ducks flew to a bigger lake'),
          q3('What happened to the mesquite trees?', 'thrived', 'stayed green and strong'), q3('What happened to the prickly pear cactus?', 'thrived', 'grew new pads and flowers')] },
        { ...PLAINS, qs: [q3('What happened to the pronghorn?', 'moved', 'walked many miles to new places'), q3('What happened to the grasshoppers?', 'thrived', 'there were more of them than ever'), q3('What happened to the young trees?', 'perished', 'dried up and died'),
          q3('What happened to many of the birds?', 'moved', 'Many birds flew away to other places'), q3('What happened to the yucca plants?', 'thrived', 'kept growing and bloomed')] },
      ],
    },
    text2: {
      lead: 'Read the story. What happened to each living thing? Circle.',
      texts: [
        { ...RIVER, w: { prompt: 'Name one living thing that moved in the flood. Write where it went and why.', rows: 2, accept: 'from the story: the rabbits and deer ran to higher ground, away from the water; or the fire ants floated to dry land' },
          qs: [q3('What happened to the rabbits and deer?', 'moved', 'ran to higher ground'), q3('What happened to the eggs in the ground nests?', 'perished', 'none hatched'), q3('What happened to the fire ants?', 'moved', 'floated like a raft until they reached dry land'),
          q3('What happened to the mosquitoes?', 'thrived', 'mosquitoes laid many eggs'), q3('What happened to the cattails?', 'thrived', 'grew tall in the wet mud')] },
        { ...BAYOU, w: { prompt: 'Name one living thing that moved in the flood. Write where it went and why.', rows: 2, accept: 'from the story: the armadillos dug a new burrow on a hill because theirs flooded; or the earthworms crawled to drier ground out of the soaked soil' },
          qs: [q3('What happened to the young corn?', 'perished', 'the plants died'), q3('What happened to the crawfish?', 'thrived', 'found plenty of food'), q3('What happened to the armadillos?', 'moved', 'dug a new one on a hill'),
          q3('What happened to the earthworms?', 'moved', 'crawled to drier ground'), q3('What happened to the frogs?', 'thrived', 'many new pools to lay their eggs in')] },
      ],
    },
    text3: {
      lead: 'Read the story. Check the answer that explains why.',
      texts: [
        { ...POND, w: { prompt: 'Name one living thing that thrived and one that perished in the drought. Explain each one with “because.”', rows: 3, accept: 'from the story: the mesquite trees or the prickly pear thrived because they reach or store water; the fish perished because the pond dried up and they could not leave' },
          qs: [
            { s: 'Why did most of the fish die?', right: 'because they could not leave the drying pond', wrong: ['because the frogs ate all of their food', 'because the cactus pads blocked all of the water'], ev: 'The fish had nowhere to go' },
            { s: 'Why did the frogs and ducks leave?', right: 'because the pond shrank to a muddy puddle', wrong: ['because too much rain filled the pond to the top', 'because the mesquite trees grew too tall'], ev: 'shrank into a small, muddy puddle' },
            { s: 'Why did the mesquite trees stay green?', right: 'because their roots reach deep for water', wrong: ['because the ducks brought them water', 'because a lot of rain fell on them all summer'], ev: 'roots that reach deep for water' },
            { s: 'Why did the prickly pear do well?', right: 'because it stores water in its pads', wrong: ['because the fish left it more space', 'because the pond flooded it every day'], ev: 'stores water in its thick pads' },
          ] },
        { ...RIVER, w: { prompt: 'Name one living thing that thrived and one that moved in the flood. Explain each one with “because.”', rows: 3, accept: 'from the story: the mosquitoes thrived because the puddles gave them places to lay eggs (or the cattails, because of the wet mud); the rabbits, deer or fire ants moved because the water covered their homes' },
          qs: [
            { s: 'Why did the rabbits and deer run to higher ground?', right: 'because the river covered the low land', wrong: ['because the mosquitoes chased them away', 'because the cattails ate all the grass'], ev: 'rose over its banks' },
            { s: 'Why were there so many mosquitoes after the flood?', right: 'because they laid eggs in the puddles', wrong: ['because the fire ants carried them along', 'because the river dried up all summer'], ev: 'mosquitoes laid many eggs in them' },
            { s: 'Why did the eggs in the ground nests never hatch?', right: 'because the flood washed them away', wrong: ['because the deer stepped on every nest', 'because the cattails grew over them'], ev: 'were washed away' },
            { s: 'Why did the cattails grow tall?', right: 'because they grow well in wet mud', wrong: ['because the rabbits planted their seeds', 'because the river stayed dry and warm'], ev: 'grew tall in the wet mud' },
          ] },
      ],
    },
  },

  /* ---------------------------------------------------------------- g3-surviving-in-a-changing-world (beside Fossils Tell About Long Ago) */
  'G3-964': {
    lines: 'SCI.3.12.D identify fossils as evidence of past living organisms and environments, including common Texas fossils.',
    teach: 'Show real fossils or photos: an ammonite, a fossil sea urchin, a “devil’s toenail” oyster, a piece of petrified palmwood (the Texas state stone), a dinosaur track at Dinosaur Valley State Park in Glen Rose, a mammoth tooth from the Waco Mammoth National Monument. Read the box aloud. Level 1: the child matches each fossil to the living thing it was. Level 2: what each fossil tells about Texas long ago. Level 3: the child reads the map of fossil sites, answers what each place was like, and writes about one site and its evidence.',
    note: 'Sea fossils (ammonites, sea urchins, oysters) are found far from the coast today because a shallow sea covered much of Texas long ago. The Glen Rose tracks were made in the mud of an old shoreline; the Waco mammoths lived on grassland near a river; palm trees grew where it was warm and wet.',
    plan: { 1: ['learn', 'match:3'], 2: ['choose:4'], 3: ['x7bmap', 'choose2:2', 'write'] },
    learn: { title: 'Fossils', lines: ['A fossil is what is left of a living thing from long ago, kept in rock.', 'A fossil tells us what lived long ago, and what the land was like then.', 'Texas has many fossils: shells from old seas, dinosaur tracks, mammoth bones and petrified wood.', 'Ammonites were sea animals with coiled shells.'] },
    match: {
      lead: 'Look at each fossil. Check the living thing it came from.',
      items: [
        { a: 'an ammonite', pic: 'tx7b:ammonite=an ammonite', b: 'a sea animal with a coiled shell' },
        { a: 'an echinoid', pic: 'tx7b:echinoid=a fossil sea urchin', b: 'a sea urchin' },
        { a: 'a “devil’s toenail” fossil', pic: 'tx7b:gryphaea=a devil’s toenail fossil', b: 'an oyster' },
        { a: 'petrified palmwood', pic: 'tx7b:palmwood=petrified palmwood', b: 'a tree of a warm, wet forest' },
        { a: 'a track in rock at Glen Rose', pic: 'tx7b:dino-track=a dinosaur track', b: 'a giant reptile that walked on mud' },
        { a: 'a huge tooth found near Waco', pic: 'tx7b:mammoth-tooth=a mammoth tooth', b: 'a giant relative of the elephant' },
      ],
      // never right: the longest answer, so the right one is never the longest on a card
      extra: ['a fern that grew beside a cold mountain lake'],
    },
    choose: {
      lead: 'Read each fact. What was that part of Texas like long ago? Circle.',
      items: [
        { s: 'Ammonite fossils are found in rocks near Austin.', right: 'a shallow sea', wrong: ['a dry, sandy desert', 'an icy land'], g: 'ammonite', pic: 'tx7b:ammonite=an ammonite' },
        { s: 'Fossil sea urchins are found in rocks near Austin.', right: 'a shallow sea', wrong: ['a dry, sandy desert', 'an icy land'], g: 'echinoid', pic: 'tx7b:echinoid=a fossil sea urchin' },
        { s: 'Fossil oysters called devil’s toenails are found near Fort Worth.', right: 'a shallow sea', wrong: ['an icy land', 'a dry, sandy desert'], g: 'gryphaea', pic: 'tx7b:gryphaea=a devil’s toenail fossil' },
        { s: 'Petrified palmwood is found in East Texas.', right: 'a warm, wet forest', wrong: ['an icy land', 'a dry, sandy desert'], g: 'palm', pic: 'tx7b:palmwood=petrified palmwood' },
        { s: 'Dinosaur tracks are found in the rock of the Paluxy River at Glen Rose.', right: 'a muddy shore', wrong: ['a dry, sandy desert', 'an icy land'], g: 'tracks', pic: 'tx7b:dino-track=a dinosaur track' },
        { s: 'Mammoth bones and teeth are found near Waco.', right: 'a grassland', wrong: ['a shallow sea', 'a dry, sandy desert'], g: 'mammoth', pic: 'tx7b:mammoth-tooth=a mammoth tooth' },
      ],
    },
    x7bmap: {
      title: 'Fossil sites in Texas',
      sites: [
        { n: 1, name: 'Glen Rose', fossil: 'dinosaur tracks', lon: -97.75, lat: 32.23 },
        { n: 2, name: 'Waco', fossil: 'mammoth bones and teeth', lon: -97.15, lat: 31.6 },
        { n: 3, name: 'Austin', fossil: 'ammonites and sea urchins', lon: -97.74, lat: 30.27 },
        { n: 4, name: 'Livingston', fossil: 'petrified palmwood', lon: -94.93, lat: 30.71 },
      ],
    },
    choose2: {
      lead: 'Use the map. Circle the place.',
      items: [
        { s: 'Which place shows that a sea once covered that part of Texas?', right: 'Austin', wrong: ['Waco', 'Livingston'], g: 'sea' },
        { s: 'Which place shows that elephant-like animals lived on a grassland?', right: 'Waco', wrong: ['Glen Rose', 'Austin'], g: 'grass' },
        { s: 'Which place shows that a warm, wet forest grew there?', right: 'Livingston', wrong: ['Austin', 'Glen Rose'], g: 'forest' },
        { s: 'Which place shows that dinosaurs walked on a muddy shore?', right: 'Glen Rose', wrong: ['Livingston', 'Waco'], g: 'shore' },
        { s: 'Which place shows that sea animals with coiled shells lived there?', right: 'Austin', wrong: ['Glen Rose', 'Livingston'], g: 'shells' },
      ],
    },
    write: { frames: [
      { prompt: 'Choose one place on the map. Write what it tells about Texas long ago, and the fossil that is the evidence.', rows: 3, accept: 'one site with its fossil and what it shows: Glen Rose, dinosaur tracks, dinosaurs walked on a muddy shore; Waco, mammoth bones, mammoths lived on a grassland; Austin, ammonites or sea urchins, a sea covered the land; Livingston, petrified palmwood, a warm, wet forest grew there' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-maps-world-and-state */
  'G3-965': {
    lines: 'SS.3.3.B identify and compare how people in different communities adapt to or modify the physical environment in which they live such as deserts, mountains, wetlands, and plains.',
    teach: 'Show photos of a desert, mountains, a wetland and plains. Ask: What would be hard about living here? What do people build? Read the box aloud. Level 1: the child matches each way of living to its place. Level 2: the child sorts ways people adapt (change how they live or build) and ways they modify (change the place itself). Level 3: the child compares El Paso and a Gulf Coast town and writes one likeness and one difference.',
    plan: { 1: ['learn', 'match:4'], 2: ['learn2', 'sort:6'], 3: ['learn3', 'choose:4', 'write'] },
    learn: { title: 'Four kinds of places', lines: ['Desert: hot and dry, with little rain.', 'Mountains: high, steep and cold, with snow in winter.', 'Wetland: low, wet land that often floods.', 'Plains: wide, flat land with strong winds and storms.'] },
    match: {
      lead: 'Read how people live. Circle the place.',
      items: [
        { a: 'Thick adobe walls keep homes cool in the hot sun.', b: 'desert' },
        { a: 'Canals bring river water to dry fields.', b: 'desert' },
        { a: 'Steep roofs let heavy snow slide off.', b: 'mountains' },
        { a: 'A tunnel is dug through the rock, so a road can pass.', b: 'mountains' },
        { a: 'Houses stand on stilts above the water.', b: 'wetland' },
        { a: 'Boardwalks let people walk over the marsh.', b: 'wetland' },
        { a: 'Families build storm shelters for tornadoes.', b: 'plains' },
        { a: 'Rows of trees are planted to slow the strong wind.', b: 'plains' },
      ],
    },
    learn2: { title: 'Adapt or modify?', lines: ['Adapt: people change how they live or build to fit the place.', 'Modify: people change the place itself.'] },
    sort: {
      lead: 'Do people adapt to the place or modify it? Circle.', cols: ['adapt', 'modify'],
      cards: [
        ['People in the desert build homes with thick adobe walls.', 0], ['Mountain homes have steep roofs for the snow.', 0], ['Houses in a wetland are built on stilts.', 0], ['People on the windy plains build storm shelters.', 0], ['People in the desert wear hats and loose, light clothes.', 0],
        ['Farmers dig canals to carry river water to the desert.', 1], ['Workers blast a tunnel through a mountain.', 1], ['People build levees to hold back floodwater.', 1], ['Farmers plow the plains to plant wheat.', 1], ['Workers fill in a marsh to build a road.', 1],
      ],
    },
    learn3: { title: 'El Paso and a Gulf Coast town', lines: ['El Paso is in the Chihuahuan Desert. Little rain falls, so farmers bring water from the Rio Grande in canals. Many older homes have thick adobe walls.', 'A Gulf Coast town is near wetlands and the sea. Many homes stand on stilts, and walls of earth and concrete hold back floodwater.', 'Summers are hot in both places, so people use air conditioning and plant shade trees.'] },
    choose: {
      lead: 'Read each question. Circle El Paso, the Gulf Coast town, or both.',
      items: [
        { s: 'Where do farmers bring river water to their fields in canals?', right: 'El Paso', wrong: ['the Gulf Coast town', 'both'], g: 'canal' },
        { s: 'Where do many older homes have thick adobe walls?', right: 'El Paso', wrong: ['the Gulf Coast town', 'both'], g: 'adobe' },
        { s: 'Where does very little rain fall?', right: 'El Paso', wrong: ['the Gulf Coast town', 'both'], g: 'rain' },
        { s: 'Where do many homes stand on stilts?', right: 'the Gulf Coast town', wrong: ['El Paso', 'both'], g: 'stilts' },
        { s: 'Where do walls of earth and concrete hold back floodwater?', right: 'the Gulf Coast town', wrong: ['El Paso', 'both'], g: 'flood' },
        { s: 'Where do people use air conditioning in the hot summer?', right: 'both', wrong: ['El Paso', 'the Gulf Coast town'], g: 'air' },
        { s: 'Where do people plant trees for shade?', right: 'both', wrong: ['El Paso', 'the Gulf Coast town'], g: 'shade' },
      ],
    },
    write: { frames: [
      { prompt: 'Write one way El Paso and the Gulf Coast town are alike and one way they are different.', rows: 3, accept: 'alike: hot summers, air conditioning, shade trees; different: El Paso is a dry desert with canals and adobe walls, the Gulf Coast town is wet with homes on stilts and flood walls' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-community-builders-and-heritage */
  'G3-966': {
    lines: 'SS.3.2.A identify reasons people have formed communities, including a need for security and laws, religious freedom, and material well-being.',
    teach: 'Ask: Why do people choose to live together in a town? List the children’s ideas, then group them under the three reasons in the box. Read the box aloud. Level 1: the child matches three true stories to their reasons. Level 2: the child sorts six short examples. Level 3: four more true stories, then the child writes which reason fits the class’s own community.',
    note: 'Fort Worth began as an army fort in 1849. Stephen F. Austin wrote rules for his colony in 1824. The Pilgrims came to Plymouth in 1620, and Wendish Lutherans founded Serbin, Texas, in 1854, to worship in their own way. Thousands came to Beaumont after oil was found at Spindletop in 1901.',
    plan: { 1: ['learn', 'match:3'], 2: ['learn', 'sort:6'], 3: ['choose:4', 'write'] },
    learn: { title: 'Why people form communities', lines: ['**Security and laws:** to be safe together and live by the same rules.', '**Religious freedom:** to worship in their own way.', '**Material well-being:** to have land, food, jobs and a good living.'] },
    match: {
      lead: 'Read each true story. Circle the reason the community formed.',
      items: [
        { a: 'In 1849 the U.S. Army built a fort on the Trinity River. Settlers built homes nearby to be safe, and Fort Worth grew.', b: 'security and laws' },
        { a: 'Stephen F. Austin wrote rules for his colony and chose people to settle quarrels, so families could live in peace.', b: 'security and laws' },
        { a: 'In 1620 the Pilgrims sailed to Plymouth so they could worship God in their own way.', b: 'religious freedom' },
        { a: 'In 1854 Wendish families came from Germany to Texas to keep their own church, and they built the town of Serbin.', b: 'religious freedom' },
        { a: 'After oil gushed from Spindletop in 1901, thousands of people came to Beaumont to find jobs.', b: 'material well-being' },
        { a: 'Families settled along the Brazos River, where the rich soil grew good cotton and corn.', b: 'material well-being' },
      ],
    },
    sort: {
      lead: 'Why did these people come together? Circle the reason.', cols: ['security and laws', 'religious freedom', 'material well-being'],
      cards: [
        ['Settlers built a fort with high walls to be safe.', 0], ['A town chose a sheriff and wrote its own laws.', 0], ['Neighbors agreed on rules for sharing the town’s water well.', 0],
        ['A group moved to a new land so they could pray in their own way.', 1], ['Families came to a new town where no one would stop them from going to their church.', 1], ['Settlers built a meeting house where they could worship as they believed.', 1],
        ['A family moved to a city to find a better job.', 2], ['Ranchers settled where there was grass and water for cattle.', 2], ['People moved to a town on the railroad to sell their crops.', 2],
      ],
    },
    choose: {
      lead: 'Read each true story. Which reason fits it best? Circle.',
      items: [
        { s: 'In 1718 Spanish soldiers built a presidio, a fort, in San Antonio to protect the mission and the people living near it.', right: 'security and laws', wrong: ['religious freedom', 'material well-being'], g: 'presidio' },
        { s: 'In 1681 William Penn started Pennsylvania as a place where Quakers and others could worship freely.', right: 'religious freedom', wrong: ['security and laws', 'material well-being'], g: 'penn' },
        { s: 'Towns grew up along the new railroad, where farmers could ship cattle and cotton to sell.', right: 'material well-being', wrong: ['security and laws', 'religious freedom'], g: 'rail' },
        { s: 'Families came to the Hill Country because the land was cheap and good for farming.', right: 'material well-being', wrong: ['religious freedom', 'security and laws'], g: 'hill' },
        { s: 'Early settlers built Fort Parker with tall log walls to keep their families safe.', right: 'security and laws', wrong: ['material well-being', 'religious freedom'], g: 'parker' },
        { s: 'In 1847 the Mormon pioneers traveled west to Utah to practice their faith in peace.', right: 'religious freedom', wrong: ['material well-being', 'security and laws'], g: 'utah' },
      ],
    },
    write: { frames: [
      { prompt: 'Which reason do you think helped your own community begin or grow? Write the reason and why you think so.', rows: 3, accept: 'one of the three reasons with a fitting fact about the community (it grew around a fort or a courthouse, a church community settled it, or people came for farmland, a river, a railroad, oil or jobs)' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-maps-world-and-state (C3; its row stands in en/crosswalk-overrides.json) */
  'G3-967': {
    lines: 'D2.Geo.7.3-5 explain how cultural and environmental characteristics affect the distribution and movement of people, goods, and ideas (C3 Framework, grades 3-5).',
    teach: 'Ask: What did your family or your town get from far away: a food, a song, a game, a language? How did it get here? Read the box aloud. Level 1: the child sorts what is moving: people, goods or ideas. Level 2: the child decides whether a place’s land or its people help a movement or make it harder. Level 3: the child explains why some movements happen, then writes how one good and one idea came to the class’s community.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:7'], 3: ['choose2:3', 'frame'] },
    learn: { title: 'People, goods, and ideas on the move', lines: ['Rivers, coasts and flat land make moving easy. Mountains and deserts make it hard.', 'People move for jobs, for family and for a good place to live.', 'When people move, they bring their language, food, music and holidays.'] },
    sort: {
      lead: 'What is moving: people, goods, or ideas? Circle.', cols: ['people', 'goods', 'ideas'],
      cards: [
        ['A family moves from Mexico to San Antonio for new jobs.', 0], ['Every winter, retired people from the North drive south to the warm Rio Grande Valley.', 0], ['Students move to Austin to study at the university.', 0],
        ['Ships at the Port of Houston carry cars and grain to other countries.', 1], ['Trucks carry grapefruit from the Rio Grande Valley to stores in Dallas.', 1], ['Pipelines carry oil from West Texas to the coast.', 1],
        ['Czech settlers brought their recipe for kolaches to Texas.', 2], ['German settlers in Fredericksburg brought their songs and dances.', 2], ['A class in Houston talks with a class in Japan on a video call and learns a new game.', 2],
      ],
    },
    choose: {
      lead: 'Does it help people, goods, or ideas move, or does it make moving harder? Circle.',
      items: [
        { s: 'A flat, wide plain lets a railroad run straight across West Texas.', right: 'helps', wrong: ['makes it harder'], g: 'plain' },
        { s: 'A bridge over the Rio Grande lets trucks cross between Mexico and Texas.', right: 'helps', wrong: ['makes it harder'], g: 'bridge' },
        { s: 'Houston is near the Gulf of Mexico, so ships can carry goods to the world.', right: 'helps', wrong: ['makes it harder'], g: 'port' },
        { s: 'Many people in San Antonio speak Spanish, so families from Mexico feel at home there.', right: 'helps', wrong: ['makes it harder'], g: 'spanish' },
        { s: 'Friends and relatives who already live in a town help newcomers find homes.', right: 'helps', wrong: ['makes it harder'], g: 'family' },
        { s: 'Tall, steep mountains slow down the workers building a road.', right: 'makes it harder', wrong: ['helps'], g: 'mountain' },
        { s: 'A wide desert with little water and few towns lies between two cities.', right: 'makes it harder', wrong: ['helps'], g: 'desert' },
        { s: 'A river floods every spring and washes out the only road.', right: 'makes it harder', wrong: ['helps'], g: 'flood' },
        { s: 'Newcomers who do not speak the language yet find it slow to get a job.', right: 'makes it harder', wrong: ['helps'], g: 'language' },
      ],
    },
    choose2: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Why does Houston send goods all over the world?', right: 'It has a big port near the Gulf of Mexico.', wrong: ['It sits high up in the middle of the mountains.', 'It is in the middle of a dry, sandy desert.'], g: 'houston' },
        { s: 'Why did many Czech families settle in Central Texas?', right: 'Relatives wrote home that the farmland was good.', wrong: ['They wanted to live in the snowy mountains.', 'They were looking for gold in the far West Texas desert.'], g: 'czech' },
        { s: 'Why do more people live in East Texas than in the far West Texas desert?', right: 'East Texas gets more rain, so crops grow well.', wrong: ['The desert has more rivers and lakes than East Texas.', 'East Texas has no roads or railroads.'], g: 'rain' },
        { s: 'Why do trucks from the Rio Grande Valley drive north on flat highways?', right: 'They carry fruit and vegetables to cities.', wrong: ['They carry snow down from the mountains.', 'They bring fish from the middle of the desert.'], g: 'trucks' },
        { s: 'Why did tamales and the Spanish language spread across South Texas?', right: 'Families from Mexico brought them when they moved.', wrong: ['Ships from Japan brought them to the Texas coast.', 'Settlers from Germany brought them to Fredericksburg.'], g: 'tamales' },
      ],
    },
    frame: { frames: [
      { title: 'How things came to our community', fields: [{ label: 'One good that comes to our community, and how it gets here:', rows: 2 }, { label: 'One idea (a food, a song, a holiday, a language or a game) that came to our community, and who brought it:', rows: 2 }],
        accept: 'a real good and the way it travels (by truck on a highway, by train, by ship to a port, by pipeline) with what helps it move (flat land, a road, a river, a coast); a real idea and the people who brought it when they moved (a food, music, a holiday, a language)' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-medicine-drugs-and-saying-no */
  'G3-968': {
    lines: 'HE.3.8.B describe how healthy and unhealthy behaviors affect body systems and demonstrate refusal skills in dealing with unhealthy eating situations.',
    teach: 'Model the three refusal steps with a puppet: say no clearly, give a reason, suggest something else, and stay friendly. Read the box aloud. Level 1: the child checks the best refusal for each situation. Level 2: the child matches each habit to the part of the body it affects most, then checks two refusals. Level 3: the child writes a refusal script with all three steps and practices it with a partner.',
    note: 'Talk about habits and how they help or hurt the body, never about anyone’s weight or size. Every food can fit sometimes; the page is about too much, too often.',
    sensitive: true,
    plan: { 1: ['learn', 'choose:4'], 2: ['match:4', 'choose:2'], 3: ['learn', 'choose:2', 'frame'] },
    learn: { title: 'Three steps to say no', lines: ['1. Say no clearly: “No, thanks.”', '2. Give a reason: “I already had one.”', '3. Suggest something else: “Let’s play tag instead.”'] },
    choose: {
      lead: 'Read each situation. What is the best way to say no? Check the answer with a no, a reason, and something else to do.',
      items: [
        { s: 'At a party, a friend pushes a third cupcake at you: “Have another one!”', right: 'No, thanks, two is plenty. Want to dance?', wrong: ['Fine, I will eat it so you are not mad.', 'Get that away from me! You are so annoying today!'], g: 'cupcake' },
        { s: 'Your cousin dares you to eat a whole bag of candy at once.', right: 'No, my stomach would hurt. Let’s play cards.', wrong: ['Okay, give me the bag.', 'No. You are the worst cousin in the whole world!'], g: 'candy' },
        { s: 'A friend says, “Let’s drink soda instead of milk at every lunch.”', right: 'No, thanks. Milk helps my bones. Want to try it?', wrong: ['Sure, I will drink soda every day from now on, then.', 'Ew, no way!'], g: 'soda' },
        { s: 'Before a big test, a friend says, “Skip breakfast. Let’s go play.”', right: 'No, I need breakfast to think. Let’s play after.', wrong: ['Okay, I do not really need to eat before a test anyway.', 'Stop bossing me around!'], g: 'breakfast' },
        { s: 'Right before dinner, your brother offers you his giant bag of chips.', right: 'No, thanks. Dinner is soon. Let’s shoot hoops.', wrong: ['Sure, give me the whole bag. Dinner can wait a while.', 'Never! Go away!'], g: 'chips' },
        { s: 'A classmate says, “Trade your apple for my candy bar!”', right: 'No, thanks. I like my apple. Want a slice?', wrong: ['Okay, here is my apple. I will eat your candy bar.', 'No way. Keep your candy bar away from me!'], g: 'apple' },
      ],
    },
    match: {
      lead: 'Each habit affects one part of the body the most. Circle it.',
      items: [
        { a: 'Sipping soda and sucking on candy all day', b: 'teeth', also: ['heart'] },
        { a: 'Eating very salty chips every day', b: 'heart', also: [] },
        { a: 'Skipping breakfast before school', b: 'brain', also: ['muscles'] },
        { a: 'Drinking milk and eating yogurt', b: 'bones', also: ['teeth', 'muscles'] },
        { a: 'Eating beans, eggs, and fish', b: 'muscles', also: ['brain', 'heart'] },
      ],
    },
    frame: { frames: [
      { title: 'My refusal script', fields: ['The situation:', 'Say no:', 'Give a reason:', 'Suggest something else:', 'If they keep asking, I will:'],
        accept: 'an unhealthy eating situation; a clear, friendly no; a true reason (my teeth, I already had some, dinner is soon, I need energy); a healthy or fun alternative; walking away, asking a trusted adult, or saying no again' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-safe-kind-and-ready-to-help */
  'G3-969': {
    lines: 'HE.3.13.A describe how to effectively respond to bullying and cyberbullying of oneself or others.',
    teach: 'Talk about the difference between a one-time unkind moment and bullying (unkind on purpose, again and again). Read the box aloud. Level 1: the child sorts responses into helpful and not helpful. Level 2: the child reads four situations, in person and online, and checks the best response. Level 3: the child writes a plan for one online and one in-person situation and names a trusted adult.',
    note: 'Some children in the class may be bullied or may have bullied others. Keep the talk about actions, never about classmates, and tell the children where they can talk to you privately.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:5'], 2: ['choose:4'], 3: ['choose2:4', 'frame'] },
    learn: { title: 'When someone is bullied', lines: ['**To me, in person:** say “Stop!” in a strong, calm voice, walk away and tell a trusted adult.', '**To me, online:** do not answer, save the message, block the sender and tell a trusted adult.', '**To someone else:** do not join in or laugh, stand by the person and get help from an adult.'] },
    sort: {
      lead: 'Is it a helpful way to respond to bullying? Circle.', cols: ['helpful', 'not helpful'],
      cards: [
        ['Say “Stop!” in a strong, calm voice, and walk away.', 0], ['Tell a trusted adult what happened.', 0], ['Do not answer a mean message; save it and show an adult.', 0],
        ['Block the person who sends mean messages.', 0], ['Stand next to the child being bullied and invite them to play.', 0], ['Report it to your teacher.', 0],
        ['Hit the bully back.', 1], ['Share the mean post with your friends.', 1], ['Laugh along so the bully likes you.', 1],
        ['Send a mean message back.', 1], ['Keep it a secret.', 1], ['Delete the mean messages before anyone sees them.', 1],
      ],
    },
    choose: {
      lead: 'Read each situation. What is the best thing to do? Check it.',
      items: [
        { s: 'A boy on the bus calls you mean names every day.', right: 'Tell him “Stop!” calmly, then tell the bus driver.', wrong: ['Call him a meaner name so he knows how it feels.', 'Keep quiet every day and never tell anyone about it.'], g: 'bus' },
        { s: 'Someone sends you a mean message in a game chat.', right: 'Do not answer; save it, block them, tell an adult.', wrong: ['Write back a meaner message right away.', 'Delete it fast so that no grown-up ever gets to see it.'], g: 'chat' },
        { s: 'Kids at recess laugh at a new girl and will not let her play.', right: 'Stand by her, ask her to play, and tell a teacher.', wrong: ['Laugh along so they will not pick on you.', 'Walk away and act as if you never saw what happened.'], g: 'recess' },
        { s: 'A classmate posts an unkind photo of your friend online.', right: 'Do not share it; save it and tell a trusted adult.', wrong: ['Share it with just a few good friends.', 'Post an unkind photo of that classmate back online.'], g: 'photo' },
        { s: 'An older kid says he will take your snack every day.', right: 'Say “No,” walk away, and tell a trusted adult.', wrong: ['Give him your snack so he leaves you alone.', 'Hide your snack and never tell anyone what he said.'], g: 'snack' },
        { s: 'A group chat is making fun of a girl in your class.', right: 'Do not join in; tell an adult and be kind to her.', wrong: ['Add a laughing face so the group thinks you are fun.', 'Leave the chat and forget about it, since it is not you.'], g: 'group' },
      ],
    },
    choose2: {
      lead: 'Bullying is unkind on purpose, again and again. Is it bullying? Circle.',
      items: [
        { s: 'Every day, the same kids hide Mia’s backpack on purpose.', right: 'bullying', wrong: ['not bullying'], g: 'b1' },
        { s: 'A classmate sends Ana mean messages in a game every night.', right: 'bullying', wrong: ['not bullying'], g: 'b2' },
        { s: 'An older student takes Ben’s snack again and again.', right: 'bullying', wrong: ['not bullying'], g: 'b3' },
        { s: 'Leo bumps into Sam by accident in the hall and says sorry.', right: 'not bullying', wrong: ['bullying'], g: 'n1' },
        { s: 'Two friends disagree about a game once, then make up.', right: 'not bullying', wrong: ['bullying'], g: 'n2' },
        { s: 'A friend forgets to save you a seat one day and says sorry.', right: 'not bullying', wrong: ['bullying'], g: 'n3' },
      ],
    },
    frame: { frames: [
      { title: 'My plan for bullying', fields: [{ label: 'Online: someone sends me or a friend mean messages. I will…', rows: 2 }, { label: 'In person: someone bullies me or a friend at school. I will…', rows: 2 }, 'A trusted adult I can tell:'],
        accept: 'online: not answer, save the messages, block the sender and tell a trusted adult; in person: say “Stop!” calmly, walk away, stand by a friend and tell a trusted adult; a real trusted adult (a parent or caregiver, a teacher, the counselor)' },
    ] },
  },
};
